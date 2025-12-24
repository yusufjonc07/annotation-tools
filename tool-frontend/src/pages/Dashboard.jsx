import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Loader2, ChevronDown, FolderOpen, Clock, CheckCircle2, Circle, Plus, FolderPlus } from 'lucide-react'
import './Dashboard.css'

// Mock API - replace with real API calls
async function fetchTools() {
  await new Promise(resolve => setTimeout(resolve, 500))
  
  return [
    { id: 1, name: 'Bounding Box Tool', category: 'image', url: '/tools/bbox', lastUsed: Date.now() - 1000 * 60 * 5 },
    { id: 2, name: 'Polygon Annotation', category: 'image', url: '/tools/polygon', lastUsed: Date.now() - 1000 * 60 * 30 },
    { id: 3, name: 'Segmentation Mask', category: 'image', url: '/tools/segmentation', lastUsed: null },
    { id: 4, name: 'Image Classification', category: 'image', url: '/tools/image-classify', lastUsed: Date.now() - 1000 * 60 * 60 * 2 },
    { id: 5, name: 'NER Tagging', category: 'text', url: '/tools/ner', lastUsed: Date.now() - 1000 * 60 * 10 },
    { id: 6, name: 'Sentiment Labeling', category: 'text', url: '/tools/sentiment', lastUsed: null },
    { id: 7, name: 'Text Classification', category: 'text', url: '/tools/text-classify', lastUsed: Date.now() - 1000 * 60 * 60 },
    { id: 8, name: 'Audio Transcription', category: 'audio', url: '/tools/transcription', lastUsed: null },
    { id: 9, name: 'Speaker Diarization', category: 'audio', url: '/tools/diarization', lastUsed: null },
    { id: 10, name: 'Video Labeling', category: 'video', url: '/tools/video-label', lastUsed: null },
    { id: 11, name: 'Object Tracking', category: 'video', url: '/tools/tracking', lastUsed: null },
    { id: 12, name: 'Conversation Rating', category: 'other', url: '/tools/conversation', lastUsed: Date.now() - 1000 * 60 * 15 },
  ]
}

async function fetchProjects() {
  await new Promise(resolve => setTimeout(resolve, 300))
  
  return [
    { id: 1, name: 'Medical Imaging Dataset', color: '#6366f1' },
    { id: 2, name: 'E-commerce Products', color: '#10b981' },
    { id: 3, name: 'Customer Support NLP', color: '#f59e0b' },
    { id: 4, name: 'Autonomous Driving v2', color: '#ef4444' },
  ]
}

async function fetchTasks(projectId) {
  await new Promise(resolve => setTimeout(resolve, 400))
  
  // Mock tasks for different projects
  const allTasks = {
    1: [
      { id: 101, name: 'Annotate chest X-rays batch 15', status: 'in-progress', priority: 'high', dueDate: Date.now() + 1000 * 60 * 60 * 24 },
      { id: 102, name: 'Review MRI scans quality', status: 'pending', priority: 'medium', dueDate: Date.now() + 1000 * 60 * 60 * 48 },
      { id: 103, name: 'Label tumor boundaries', status: 'completed', priority: 'high', dueDate: Date.now() - 1000 * 60 * 60 * 24 },
      { id: 104, name: 'Verify CT scan annotations', status: 'in-progress', priority: 'low', dueDate: Date.now() + 1000 * 60 * 60 * 72 },
      { id: 105, name: 'Export annotated dataset', status: 'pending', priority: 'medium', dueDate: Date.now() + 1000 * 60 * 60 * 96 },
    ],
    2: [
      { id: 201, name: 'Categorize electronics products', status: 'in-progress', priority: 'high', dueDate: Date.now() + 1000 * 60 * 60 * 12 },
      { id: 202, name: 'Tag clothing attributes', status: 'pending', priority: 'medium', dueDate: Date.now() + 1000 * 60 * 60 * 36 },
      { id: 203, name: 'Review furniture labels', status: 'completed', priority: 'low', dueDate: Date.now() - 1000 * 60 * 60 * 12 },
    ],
    3: [
      { id: 301, name: 'Label intent for support tickets', status: 'in-progress', priority: 'high', dueDate: Date.now() + 1000 * 60 * 60 * 8 },
      { id: 302, name: 'Extract entities from chats', status: 'pending', priority: 'high', dueDate: Date.now() + 1000 * 60 * 60 * 24 },
      { id: 303, name: 'Validate sentiment labels', status: 'completed', priority: 'medium', dueDate: Date.now() - 1000 * 60 * 60 * 48 },
      { id: 304, name: 'Review escalation predictions', status: 'pending', priority: 'low', dueDate: Date.now() + 1000 * 60 * 60 * 72 },
    ],
    4: [
      { id: 401, name: 'Annotate pedestrian detection', status: 'in-progress', priority: 'high', dueDate: Date.now() + 1000 * 60 * 60 * 6 },
      { id: 402, name: 'Label traffic signs batch 8', status: 'pending', priority: 'high', dueDate: Date.now() + 1000 * 60 * 60 * 18 },
      { id: 403, name: 'Review lane markings', status: 'in-progress', priority: 'medium', dueDate: Date.now() + 1000 * 60 * 60 * 30 },
      { id: 404, name: '3D point cloud segmentation', status: 'pending', priority: 'high', dueDate: Date.now() + 1000 * 60 * 60 * 12 },
      { id: 405, name: 'Validate vehicle bounding boxes', status: 'completed', priority: 'medium', dueDate: Date.now() - 1000 * 60 * 60 * 6 },
      { id: 406, name: 'Export training dataset v2.1', status: 'pending', priority: 'low', dueDate: Date.now() + 1000 * 60 * 60 * 120 },
    ],
  }
  
  return allTasks[projectId] || []
}

function formatDueDate(timestamp) {
  const diff = timestamp - Date.now()
  const hours = Math.floor(diff / (1000 * 60 * 60))
  if (hours < 0) return 'Overdue'
  if (hours < 24) return `${hours}h left`
  const days = Math.floor(hours / 24)
  return `${days}d left`
}

export default function Dashboard() {
  const { user } = useAuth()
  const location = useLocation()
  const [tools, setTools] = useState([])
  const [projects, setProjects] = useState([])
  const [tasks, setTasks] = useState([])
  const [selectedProject, setSelectedProject] = useState(null)
  const [projectDropdownOpen, setProjectDropdownOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [tasksLoading, setTasksLoading] = useState(false)

  useEffect(() => {
    loadData()
  }, [])

  // Handle project selection from navigation state
  useEffect(() => {
    if (location.state?.selectedProjectId && projects.length > 0) {
      const project = projects.find(p => p.id === location.state.selectedProjectId)
      if (project) {
        setSelectedProject(project)
      }
    }
  }, [location.state, projects])

  // Load tasks when project changes
  useEffect(() => {
    if (selectedProject) {
      loadTasks(selectedProject.id)
    }
  }, [selectedProject])

  async function loadData() {
    setLoading(true)
    try {
      const [toolsData, projectsData] = await Promise.all([
        fetchTools(),
        fetchProjects()
      ])
      setTools(toolsData)
      setProjects(projectsData)
      // Select first project by default
      if (projectsData.length > 0) {
        setSelectedProject(projectsData[0])
      }
    } catch (err) {
      console.error('Failed to load data:', err)
    } finally {
      setLoading(false)
    }
  }

  async function loadTasks(projectId) {
    setTasksLoading(true)
    try {
      const data = await fetchTasks(projectId)
      setTasks(data)
    } catch (err) {
      console.error('Failed to load tasks:', err)
    } finally {
      setTasksLoading(false)
    }
  }

  const pendingTasks = tasks.filter(t => t.status === 'pending')
  const inProgressTasks = tasks.filter(t => t.status === 'in-progress')
  const completedTasks = tasks.filter(t => t.status === 'completed')

  function getStatusIcon(status) {
    switch (status) {
      case 'completed': return <CheckCircle2 size={16} className="status-icon completed" />
      case 'in-progress': return <Clock size={16} className="status-icon in-progress" />
      default: return <Circle size={16} className="status-icon pending" />
    }
  }

  function getPriorityClass(priority) {
    return `priority-${priority}`
  }

  // Drag and Drop handlers
  const [draggedTask, setDraggedTask] = useState(null)
  const [dragOverColumn, setDragOverColumn] = useState(null)

  function handleDragStart(e, task) {
    setDraggedTask(task)
    e.dataTransfer.effectAllowed = 'move'
    e.target.classList.add('dragging')
  }

  function handleDragEnd(e) {
    e.target.classList.remove('dragging')
    setDraggedTask(null)
    setDragOverColumn(null)
  }

  function handleDragOver(e, status) {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    setDragOverColumn(status)
  }

  function handleDragLeave() {
    setDragOverColumn(null)
  }

  function handleDrop(e, newStatus) {
    e.preventDefault()
    setDragOverColumn(null)
    
    if (draggedTask && draggedTask.status !== newStatus) {
      // Update task status
      setTasks(prevTasks => 
        prevTasks.map(task => 
          task.id === draggedTask.id 
            ? { ...task, status: newStatus }
            : task
        )
      )
    }
    setDraggedTask(null)
  }

  return (
    <div className="dashboard">
      {/* Project Selector & Action Buttons */}
      <div className="dashboard-header">
        <div className="project-selector-wrapper">
          <div className="project-selector" onClick={() => setProjectDropdownOpen(!projectDropdownOpen)}>
            <FolderOpen size={18} />
            <span className="project-name">{selectedProject?.name || 'Select Project'}</span>
            <ChevronDown size={18} className={`chevron ${projectDropdownOpen ? 'open' : ''}`} />
          </div>
          {projectDropdownOpen && (
            <>
              <div className="dropdown-overlay" onClick={() => setProjectDropdownOpen(false)} />
              <div className="project-dropdown">
                {projects.map(project => (
                  <div 
                    key={project.id}
                    className={`project-option ${selectedProject?.id === project.id ? 'selected' : ''}`}
                    onClick={() => {
                      setSelectedProject(project)
                      setProjectDropdownOpen(false)
                    }}
                  >
                    <div className="project-color-dot" style={{ background: project.color }} />
                    {project.name}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
        <div className="dashboard-actions">
          <button className="action-btn add-task-btn">
            <Plus size={18} />
            <span>Add Task</span>
          </button>
          <button className="action-btn add-project-btn">
            <FolderPlus size={18} />
            <span>Add Project</span>
          </button>
        </div>
      </div>

      {/* Tasks Section */}
      <div className="tasks-section">
        {tasksLoading ? (
          <div className="loading-state">
            <Loader2 className="spinner" size={24} />
            <span>Loading tasks...</span>
          </div>
        ) : tasks.length === 0 ? (
          <div className="empty-state">
            <p>No tasks in this project</p>
          </div>
        ) : (
          <div className="tasks-columns">
            {/* In Progress */}
            <div 
              className={`task-column ${dragOverColumn === 'in-progress' ? 'drag-over' : ''}`}
              onDragOver={(e) => handleDragOver(e, 'in-progress')}
              onDragLeave={handleDragLeave}
              onDrop={(e) => handleDrop(e, 'in-progress')}
            >
              <div className="column-header">
                <span className="column-title">In Progress</span>
                <span className="column-count">{inProgressTasks.length}</span>
              </div>
              <div className="task-list">
                {inProgressTasks.map(task => (
                  <div 
                    key={task.id} 
                    className={`task-card ${getPriorityClass(task.priority)}`}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task)}
                    onDragEnd={handleDragEnd}
                  >
                    <div className="task-header">
                      {getStatusIcon(task.status)}
                      <span className="task-name">{task.name}</span>
                    </div>
                    <div className="task-meta">
                      <span className={`priority-badge ${task.priority}`}>{task.priority}</span>
                      <span className="due-date">{formatDueDate(task.dueDate)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pending */}
            <div 
              className={`task-column ${dragOverColumn === 'pending' ? 'drag-over' : ''}`}
              onDragOver={(e) => handleDragOver(e, 'pending')}
              onDragLeave={handleDragLeave}
              onDrop={(e) => handleDrop(e, 'pending')}
            >
              <div className="column-header">
                <span className="column-title">Pending</span>
                <span className="column-count">{pendingTasks.length}</span>
              </div>
              <div className="task-list">
                {pendingTasks.map(task => (
                  <div 
                    key={task.id} 
                    className={`task-card ${getPriorityClass(task.priority)}`}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task)}
                    onDragEnd={handleDragEnd}
                  >
                    <div className="task-header">
                      {getStatusIcon(task.status)}
                      <span className="task-name">{task.name}</span>
                    </div>
                    <div className="task-meta">
                      <span className={`priority-badge ${task.priority}`}>{task.priority}</span>
                      <span className="due-date">{formatDueDate(task.dueDate)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Completed */}
            <div 
              className={`task-column ${dragOverColumn === 'completed' ? 'drag-over' : ''}`}
              onDragOver={(e) => handleDragOver(e, 'completed')}
              onDragLeave={handleDragLeave}
              onDrop={(e) => handleDrop(e, 'completed')}
            >
              <div className="column-header">
                <span className="column-title">Completed</span>
                <span className="column-count">{completedTasks.length}</span>
              </div>
              <div className="task-list">
                {completedTasks.map(task => (
                  <div 
                    key={task.id} 
                    className="task-card completed"
                    draggable
                    onDragStart={(e) => handleDragStart(e, task)}
                    onDragEnd={handleDragEnd}
                  >
                    <div className="task-header">
                      {getStatusIcon(task.status)}
                      <span className="task-name">{task.name}</span>
                    </div>
                    <div className="task-meta">
                      <span className={`priority-badge ${task.priority}`}>{task.priority}</span>
                      <span className="due-date">Done</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Tools Footer */}
      <div className="tools-footer">
        <div className="footer-category">
          <span className="footer-label">Image</span>
          <div className="footer-links">
            {tools.filter(t => t.category === 'image').slice(0, 5).map(tool => (
              <a key={tool.id} href={tool.url} className="footer-link">{tool.name}</a>
            ))}
          </div>
        </div>
        <div className="footer-category">
          <span className="footer-label">Text</span>
          <div className="footer-links">
            {tools.filter(t => t.category === 'text').slice(0, 5).map(tool => (
              <a key={tool.id} href={tool.url} className="footer-link">{tool.name}</a>
            ))}
          </div>
        </div>
        <div className="footer-category">
          <span className="footer-label">Audio</span>
          <div className="footer-links">
            {tools.filter(t => t.category === 'audio').slice(0, 5).map(tool => (
              <a key={tool.id} href={tool.url} className="footer-link">{tool.name}</a>
            ))}
          </div>
        </div>
        <div className="footer-category">
          <span className="footer-label">Video</span>
          <div className="footer-links">
            {tools.filter(t => t.category === 'video').slice(0, 5).map(tool => (
              <a key={tool.id} href={tool.url} className="footer-link">{tool.name}</a>
            ))}
          </div>
        </div>
        <div className="footer-category">
          <span className="footer-label">Other</span>
          <div className="footer-links">
            {tools.filter(t => t.category === 'other').slice(0, 5).map(tool => (
              <a key={tool.id} href={tool.url} className="footer-link">{tool.name}</a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}