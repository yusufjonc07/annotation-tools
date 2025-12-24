import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Loader2, Plus, Clock, Users, Search, Filter } from 'lucide-react'
import './Projects.css'

// Mock API - replace with real API call
async function fetchProjects() {
  await new Promise(resolve => setTimeout(resolve, 400))
  
  return [
    { 
      id: 1, 
      name: 'Medical Imaging Dataset', 
      description: 'X-ray and MRI annotation for diagnosis AI',
      progress: 67,
      totalTasks: 1200,
      completedTasks: 804,
      members: 5,
      lastActivity: Date.now() - 1000 * 60 * 30,
      color: '#6366f1',
      status: 'active'
    },
    { 
      id: 2, 
      name: 'E-commerce Products', 
      description: 'Product categorization and tagging',
      progress: 42,
      totalTasks: 3500,
      completedTasks: 1470,
      members: 8,
      lastActivity: Date.now() - 1000 * 60 * 60 * 2,
      color: '#10b981',
      status: 'active'
    },
    { 
      id: 3, 
      name: 'Customer Support NLP', 
      description: 'Intent classification and entity extraction',
      progress: 89,
      totalTasks: 800,
      completedTasks: 712,
      members: 3,
      lastActivity: Date.now() - 1000 * 60 * 10,
      color: '#f59e0b',
      status: 'active'
    },
    { 
      id: 4, 
      name: 'Autonomous Driving v2', 
      description: '3D point cloud and video segmentation',
      progress: 23,
      totalTasks: 5000,
      completedTasks: 1150,
      members: 12,
      lastActivity: Date.now() - 1000 * 60 * 5,
      color: '#ef4444',
      status: 'active'
    },
    { 
      id: 5, 
      name: 'Social Media Sentiment', 
      description: 'Tweet and post sentiment analysis',
      progress: 100,
      totalTasks: 2000,
      completedTasks: 2000,
      members: 4,
      lastActivity: Date.now() - 1000 * 60 * 60 * 24 * 3,
      color: '#8b5cf6',
      status: 'completed'
    },
    { 
      id: 6, 
      name: 'Voice Assistant Training', 
      description: 'Audio transcription and intent labeling',
      progress: 0,
      totalTasks: 1500,
      completedTasks: 0,
      members: 6,
      lastActivity: Date.now() - 1000 * 60 * 60 * 24,
      color: '#ec4899',
      status: 'draft'
    },
  ]
}

function formatTimeAgo(timestamp) {
  const diff = Date.now() - timestamp
  const minutes = Math.floor(diff / 60000)
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  return `${days}d ago`
}

export default function Projects() {
  const navigate = useNavigate()
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  useEffect(() => {
    loadProjects()
  }, [])

  async function loadProjects() {
    setLoading(true)
    try {
      const data = await fetchProjects()
      setProjects(data)
    } catch (err) {
      console.error('Failed to load projects:', err)
    } finally {
      setLoading(false)
    }
  }

  const filteredProjects = projects.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         p.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'all' || p.status === statusFilter
    return matchesSearch && matchesStatus
  })

  function handleProjectClick(project) {
    // Navigate to dashboard with selected project
    navigate('/dashboard', { state: { selectedProjectId: project.id } })
  }

  return (
    <div className="projects-page">
      <div className="projects-header">
        <div>
          <h1>Projects</h1>
          <p>Manage and track your annotation projects</p>
        </div>
        <button className="create-project-btn">
          <Plus size={18} />
          <span>New Project</span>
        </button>
      </div>

      <div className="projects-toolbar">
        <div className="search-box">
          <Search size={18} />
          <input 
            type="text" 
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="filter-group">
          <Filter size={16} />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
            <option value="draft">Draft</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="loading-state">
          <Loader2 className="spinner" size={32} />
          <span>Loading projects...</span>
        </div>
      ) : filteredProjects.length === 0 ? (
        <div className="empty-state">
          <p>No projects found</p>
        </div>
      ) : (
        <div className="projects-grid">
          {filteredProjects.map(project => (
            <div 
              key={project.id} 
              className="project-card"
              onClick={() => handleProjectClick(project)}
            >
              <div className="project-card-header">
                <div className="project-indicator" style={{ background: project.color }} />
                <h3>{project.name}</h3>
                <span className={`status-badge ${project.status}`}>
                  {project.status}
                </span>
              </div>
              <p className="project-description">{project.description}</p>
              
              <div className="project-progress">
                <div className="progress-info">
                  <span>Progress</span>
                  <span>{project.progress}%</span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${project.progress}%`, background: project.color }} 
                  />
                </div>
                <div className="tasks-count">
                  {project.completedTasks.toLocaleString()} / {project.totalTasks.toLocaleString()} tasks
                </div>
              </div>

              <div className="project-meta">
                <div className="meta-item">
                  <Users size={14} />
                  <span>{project.members} members</span>
                </div>
                <div className="meta-item">
                  <Clock size={14} />
                  <span>{formatTimeAgo(project.lastActivity)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
