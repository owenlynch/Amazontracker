import { useState } from 'react'
import './AlertSettings.css'

function AlertSettings({ onSave }) {
  const [email, setEmail] = useState(localStorage.getItem('alertEmail') || '')
  const [alertThreshold, setAlertThreshold] = useState(
    localStorage.getItem('alertThreshold') || '5'
  )
  const [isSaving, setIsSaving] = useState(false)
  const [message, setMessage] = useState(null)

  const handleSave = () => {
    if (!email) {
      setMessage({ type: 'error', text: 'Please enter your email address' })
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setMessage({ type: 'error', text: 'Please enter a valid email address' })
      return
    }

    setIsSaving(true)
    localStorage.setItem('alertEmail', email)
    localStorage.setItem('alertThreshold', alertThreshold)

    setTimeout(() => {
      setIsSaving(false)
      setMessage({ type: 'success', text: 'Alert settings saved!' })
      onSave({ email, alertThreshold: parseFloat(alertThreshold) })
      setTimeout(() => setMessage(null), 3000)
    }, 500)
  }

  return (
    <div className="alert-settings">
      <h3>Alert Settings</h3>

      {message && (
        <div className={`${message.type}-message`}>
          {message.text}
        </div>
      )}

      <div className="form-group">
        <label htmlFor="email">Email for Price Alerts</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          disabled={isSaving}
        />
        <p className="help-text">You'll receive email alerts when prices change</p>
      </div>

      <div className="form-group">
        <label htmlFor="threshold">Alert Me When Price Changes By (%):</label>
        <div className="threshold-input">
          <input
            type="number"
            id="threshold"
            value={alertThreshold}
            onChange={(e) => setAlertThreshold(e.target.value)}
            min="0"
            max="100"
            step="1"
            disabled={isSaving}
          />
          <span className="threshold-label">%</span>
        </div>
        <p className="help-text">For example, set to 5 to get alerts when price changes by 5% or more</p>
      </div>

      <button
        className="btn-save"
        onClick={handleSave}
        disabled={isSaving}
      >
        {isSaving ? 'Saving...' : '💾 Save Settings'}
      </button>
    </div>
  )
}

export default AlertSettings
