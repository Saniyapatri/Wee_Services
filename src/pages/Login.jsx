import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../contexts/AuthContext'
import { FaEnvelope, FaLock } from 'react-icons/fa'
import './AuthPages.css'

function Login() {
  const { t } = useTranslation()
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [loginError, setLoginError] = useState(null)
  
  const from = location.state?.from || '/'
  
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
  }
  
  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid'
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (validateForm()) {
      setIsSubmitting(true)
      setLoginError(null)
      
      try {
        const result = await login(formData.email, formData.password)
        
        if (result.success) {
          navigate(from)
        } else {
          setLoginError(result.error || t('auth.loginError'))
        }
      } catch (error) {
        setLoginError(t('auth.loginError'))
      } finally {
        setIsSubmitting(false)
      }
    }
  }
  
  return (
    <div className="auth-page">
      <div className="auth-container">
        <h1 className="auth-title">{t('auth.loginTitle')}</h1>
        
        {loginError && (
          <div className="auth-error">
            {loginError}
          </div>
        )}
        
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">{t('auth.email')}</label>
            <div className="input-with-icon">
              <FaEnvelope className="input-icon" />
              <input
                type="email"
                id="email"
                name="email"
                className="form-control"
                value={formData.email}
                onChange={handleInputChange}
              />
            </div>
            {errors.email && <p className="error-message">{errors.email}</p>}
          </div>
          
          <div className="form-group">
            <label htmlFor="password">{t('auth.password')}</label>
            <div className="input-with-icon">
              <FaLock className="input-icon" />
              <input
                type="password"
                id="password"
                name="password"
                className="form-control"
                value={formData.password}
                onChange={handleInputChange}
              />
            </div>
            {errors.password && <p className="error-message">{errors.password}</p>}
          </div>
          
          <div className="forgot-password">
            <Link to="/forgot-password">{t('auth.forgotPassword')}</Link>
          </div>
          
          <button 
            type="submit" 
            className="auth-button"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <span className="loading-text">
                <span className="spinner"></span>
                Loading...
              </span>
            ) : (
              t('auth.signIn')
            )}
          </button>
        </form>
        
        <div className="auth-footer">
          <p>
            {t('auth.noAccount')} <Link to="/register">{t('auth.signUp')}</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login