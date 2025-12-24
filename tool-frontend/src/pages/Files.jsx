import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { 
  Folder, 
  FileText, 
  Image, 
  Upload, 
  FolderPlus,
  MoreVertical,
  Download,
  Trash2,
  ChevronRight,
  Home,
  Search,
  Grid,
  List
} from 'lucide-react'
import './Files.css'

// Demo file structure
const initialFiles = {
  '/': [
    { name: 'Projects', type: 'folder', modified: '2024-12-20' },
    { name: 'Datasets', type: 'folder', modified: '2024-12-22' },
    { name: 'Exports', type: 'folder', modified: '2024-12-24' },
    { name: 'readme.txt', type: 'file', size: '2.4 KB', modified: '2024-12-18' },
  ],
  '/Projects': [
    { name: 'Image Classification', type: 'folder', modified: '2024-12-19' },
    { name: 'NER Tagging', type: 'folder', modified: '2024-12-21' },
    { name: 'project-notes.md', type: 'file', size: '1.2 KB', modified: '2024-12-20' },
  ],
  '/Datasets': [
    { name: 'images', type: 'folder', modified: '2024-12-22' },
    { name: 'text-samples', type: 'folder', modified: '2024-12-23' },
    { name: 'labels.json', type: 'file', size: '45 KB', modified: '2024-12-24' },
  ],
  '/Exports': [
    { name: 'annotations-v1.json', type: 'file', size: '128 KB', modified: '2024-12-23' },
    { name: 'annotations-v2.json', type: 'file', size: '156 KB', modified: '2024-12-24' },
    { name: 'report.pdf', type: 'file', size: '2.1 MB', modified: '2024-12-24' },
  ],
}

export default function Files() {
  const { user } = useAuth()
  const [currentPath, setCurrentPath] = useState('/')
  const [viewMode, setViewMode] = useState('grid')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedFile, setSelectedFile] = useState(null)

  const files = initialFiles[currentPath] || []
  const filteredFiles = files.filter(f => 
    f.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const pathParts = currentPath.split('/').filter(Boolean)

  const navigateTo = (path) => {
    setCurrentPath(path)
    setSelectedFile(null)
  }

  const openFolder = (folderName) => {
    const newPath = currentPath === '/' ? `/${folderName}` : `${currentPath}/${folderName}`
    if (initialFiles[newPath]) {
      navigateTo(newPath)
    }
  }

  const getIcon = (file) => {
    if (file.type === 'folder') return <Folder size={20} />
    if (file.name.match(/\.(jpg|png|gif|svg)$/i)) return <Image size={20} />
    return <FileText size={20} />
  }

  return (
    <div className="files-page">
      <div className="files-header">
        <div className="header-left">
          <h1>My Files</h1>
          <p>User folder: {user?.folder}</p>
        </div>
        <div className="header-actions">
          <button className="action-btn">
            <Upload size={18} />
            Upload
          </button>
          <button className="action-btn secondary">
            <FolderPlus size={18} />
            New Folder
          </button>
        </div>
      </div>

      <div className="files-toolbar">
        <div className="breadcrumb">
          <button onClick={() => navigateTo('/')} className="breadcrumb-item">
            <Home size={16} />
          </button>
          {pathParts.map((part, index) => (
            <span key={index} className="breadcrumb-segment">
              <ChevronRight size={16} />
              <button 
                onClick={() => navigateTo('/' + pathParts.slice(0, index + 1).join('/'))}
                className="breadcrumb-item"
              >
                {part}
              </button>
            </span>
          ))}
        </div>

        <div className="toolbar-right">
          <div className="search-box">
            <Search size={18} />
            <input 
              type="text" 
              placeholder="Search files..." 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="view-toggle">
            <button 
              className={viewMode === 'grid' ? 'active' : ''} 
              onClick={() => setViewMode('grid')}
            >
              <Grid size={18} />
            </button>
            <button 
              className={viewMode === 'list' ? 'active' : ''} 
              onClick={() => setViewMode('list')}
            >
              <List size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className={`files-container ${viewMode}`}>
        {filteredFiles.length === 0 ? (
          <div className="empty-state">
            <Folder size={48} />
            <p>No files found</p>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="files-grid">
            {filteredFiles.map((file, index) => (
              <div 
                key={index} 
                className={`file-card ${selectedFile === index ? 'selected' : ''}`}
                onClick={() => setSelectedFile(index)}
                onDoubleClick={() => file.type === 'folder' && openFolder(file.name)}
              >
                <div className={`file-icon ${file.type}`}>
                  {getIcon(file)}
                </div>
                <span className="file-name">{file.name}</span>
                <span className="file-meta">{file.size || 'Folder'}</span>
                <button className="file-menu" onClick={e => e.stopPropagation()}>
                  <MoreVertical size={16} />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <table className="files-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Size</th>
                <th>Modified</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filteredFiles.map((file, index) => (
                <tr 
                  key={index}
                  className={selectedFile === index ? 'selected' : ''}
                  onClick={() => setSelectedFile(index)}
                  onDoubleClick={() => file.type === 'folder' && openFolder(file.name)}
                >
                  <td className="name-cell">
                    <span className={`icon ${file.type}`}>{getIcon(file)}</span>
                    {file.name}
                  </td>
                  <td>{file.size || '—'}</td>
                  <td>{file.modified}</td>
                  <td className="actions-cell">
                    <button className="icon-btn"><Download size={16} /></button>
                    <button className="icon-btn danger"><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
