import './Settings.css'
import { useAuth } from '../context/AuthContext'
import { User, Bell, Shield, Palette } from 'lucide-react'

export default function Settings() {
  const { user } = useAuth()

  return (
    <div className="settings-page">
      <div className="settings-header">
        <h1>Settings</h1>
        <p>Manage your account and preferences</p>
      </div>

      <div className="settings-grid">
        <div className="settings-card">
          <div className="card-header">
            <User size={20} />
            <h3>Profile</h3>
          </div>
          <div className="card-content">
            <div className="form-group">
              <label>Display Name</label>
              <input type="text" defaultValue={user?.name} />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" defaultValue={user?.email} disabled />
            </div>
            <div className="form-group">
              <label>Role</label>
              <input type="text" defaultValue={user?.role} disabled />
            </div>
            <button className="save-btn">Save Changes</button>
          </div>
        </div>

        <div className="settings-card">
          <div className="card-header">
            <Bell size={20} />
            <h3>Notifications</h3>
          </div>
          <div className="card-content">
            <div className="toggle-item">
              <div>
                <span className="toggle-label">Email Notifications</span>
                <span className="toggle-desc">Receive updates about your annotations</span>
              </div>
              <input type="checkbox" defaultChecked className="toggle" />
            </div>
            <div className="toggle-item">
              <div>
                <span className="toggle-label">Task Reminders</span>
                <span className="toggle-desc">Get reminded about pending tasks</span>
              </div>
              <input type="checkbox" defaultChecked className="toggle" />
            </div>
          </div>
        </div>

        <div className="settings-card">
          <div className="card-header">
            <Palette size={20} />
            <h3>Appearance</h3>
          </div>
          <div className="card-content">
            <div className="form-group">
              <label>Theme</label>
              <select defaultValue="light">
                <option value="light">Light</option>
                <option value="dark">Dark</option>
                <option value="system">System</option>
              </select>
            </div>
          </div>
        </div>

        <div className="settings-card">
          <div className="card-header">
            <Shield size={20} />
            <h3>Security</h3>
          </div>
          <div className="card-content">
            <button className="secondary-btn">Change Password</button>
            <button className="danger-btn">Delete Account</button>
          </div>
        </div>
      </div>
    </div>
  )
}
