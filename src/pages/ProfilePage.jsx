import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../contexts/AuthContext'
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaLock } from 'react-icons/fa'
import './ProfilePage.css'

function ProfilePage() {
  const { t } = useTranslation()
  const { currentUser, updateProfile } = useAuth()
  
  const [personalInfo, setPersonalInfo] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || '',
    address: currentUser?.address || ''
  })
  
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })
  
  const [activeTab, setActiveTab] = useState('personal')
  const [errors, setErrors] = useState({})
  const [isUpdating, setIsUpdating] = useState(false)
  const [updateSuccess, setUpdateSuccess] = useState(false)
  
  const handlePersonalInfoChange = (e) => {
    const { name, value } = e.target
    setPersonalInfo({
      ...personalInfo,
      [name]: value
    })
  }
  
  const handlePasswordChange = (e) => {
    const { name, value } = e.target
    setPasswordData({
      ...passwordData,
      [name]: value
    })
  }
  
  const validatePersonalInfo = () => {
    const newErrors = {}
    
    if (!personalInfo.name.trim()) {
      newErrors.name = 'Name is required'
    }
    
    if (!personalInfo.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(personalInfo.email)) {
      newErrors.email = 'Email is invalid'
    }
    
    if (!personalInfo.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }
  
  const validatePasswordChange = () => {
    const newErrors = {}
    
    if (!passwordData.currentPassword) {
      newErrors.currentPassword = 'Current password is required'
    }
    
    if (!passwordData.newPassword) {
      newErrors.newPassword = 'New password is required'
    } else if (passwordData.newPassword.length < 6) {
      newErrors.newPassword = 'Password must be at least 6 characters'
    }
    
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }
  
  const handleUpdatePersonalInfo = async (e) => {
    e.preventDefault()
    
    if (validatePersonalInfo()) {
      setIsUpdating(true)
      
      try {
        const result = await updateProfile(personalInfo)
        
        if (result.success) {
          setUpdateSuccess(true)
          
          // Clear success message after 3 seconds
          setTimeout(() => {
            setUpdateSuccess(false)
          }, 3000)
        } else {
          setErrors({ form: result.error || 'Failed to update profile' })
        }
      } catch (error) {
        setErrors({ form: error.message || 'Failed to update profile' })
      } finally {
        setIsUpdating(false)
      }
    }
  }
  
  const handleChangePassword = async (e) => {
    e.preventDefault()
    
    if (validatePasswordChange()) {
      setIsUpdating(true)
      
      try {
        // Mock password change
        // In a real app, this would call an API
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        setUpdateSuccess(true)
        setPasswordData({
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        })
        
        // Clear success message after 3 seconds
        setTimeout(() => {
          setUpdateSuccess(false)
        }, 3000)
      } catch (error) {
        setErrors({ form: error.message || 'Failed to change password' })
      } finally {
        setIsUpdating(false)
      }
    }
  }
  
  const handleTabChange = (tab) => {
    setActiveTab(tab)
    setErrors({})
    setUpdateSuccess(false)
  }
  
  return (
    <div className="profile-page">
      <div className="container">
        <h1 className="page-title">Profile</h1>
        
        <div className="profile-container">
          <div className="profile-sidebar">
            <div className="profile-picture">
              <div className="profile-avatar">
                <FaUser />
              </div>
              <h3 className="profile-name">{currentUser?.name}</h3>
            </div>
            
            <div className="profile-tabs">
              <button
                className={`tab-button ${activeTab === 'personal' ? 'active' : ''}`}
                onClick={() => handleTabChange('personal')}
              >
                {t('profile.personalInfo')}
              </button>
              <button
                className={`tab-button ${activeTab === 'password' ? 'active' : ''}`}
                onClick={() => handleTabChange('password')}
              >
                {t('profile.changePassword')}
              </button>
            </div>
          </div>
          
          <div className="profile-content">
            {updateSuccess && (
              <div className="success-message">
                <p>Profile updated successfully!</p>
              </div>
            )}
            
            {errors.form && (
              <div className="error-message">
                <p>{errors.form}</p>
              </div>
            )}
            
            {activeTab === 'personal' && (
              <form className="profile-form" onSubmit={handleUpdatePersonalInfo}>
                <h2 className="form-title">{t('profile.personalInfo')}</h2>
                
                <div className="form-group">
                  <label htmlFor="name">{t('profile.name')}</label>
                  <div className="input-with-icon">
                    <FaUser className="input-icon" />
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="form-control"
                      value={personalInfo.name}
                      onChange={handlePersonalInfoChange}
                    />
                  </div>
                  {errors.name && <p className="error-message">{errors.name}</p>}
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">{t('profile.email')}</label>
                  <div className="input-with-icon">
                    <FaEnvelope className="input-icon" />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="form-control"
                      value={personalInfo.email}
                      onChange={handlePersonalInfoChange}
                    />
                  </div>
                  {errors.email && <p className="error-message">{errors.email}</p>}
                </div>
                
                <div className="form-group">
                  <label htmlFor="phone">{t('profile.phone')}</label>
                  <div className="input-with-icon">
                    <FaPhone className="input-icon" />
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className="form-control"
                      value={personalInfo.phone}
                      onChange={handlePersonalInfoChange}
                    />
                  </div>
                  {errors.phone && <p className="error-message">{errors.phone}</p>}
                </div>
                
                <div className="form-group">
                  <label htmlFor="address">{t('profile.address')}</label>
                  <div className="input-with-icon">
                    <FaMapMarkerAlt className="input-icon" />
                    <input
                      type="text"
                      id="address"
                      name="address"
                      className="form-control"
                      value={personalInfo.address}
                      onChange={handlePersonalInfoChange}
                    />
                  </div>
                  {errors.address && <p className="error-message">{errors.address}</p>}
                </div>
                
                <button
                  type="submit"
                  className="save-button"
                  disabled={isUpdating}
                >
                  {isUpdating ? (
                    <span className="loading-text">
                      <span className="spinner"></span>
                      Updating...
                    </span>
                  ) : (
                    t('profile.save')
                  )}
                </button>
              </form>
            )}
            
            {activeTab === 'password' && (
              <form className="profile-form" onSubmit={handleChangePassword}>
                <h2 className="form-title">{t('profile.changePassword')}</h2>
                
                <div className="form-group">
                  <label htmlFor="currentPassword">{t('profile.currentPassword')}</label>
                  <div className="input-with-icon">
                    <FaLock className="input-icon" />
                    <input
                      type="password"
                      id="currentPassword"
                      name="currentPassword"
                      className="form-control"
                      value={passwordData.currentPassword}
                      onChange={handlePasswordChange}
                    />
                  </div>
                  {errors.currentPassword && <p className="error-message">{errors.currentPassword}</p>}
                </div>
                
                <div className="form-group">
                  <label htmlFor="newPassword">{t('profile.newPassword')}</label>
                  <div className="input-with-icon">
                    <FaLock className="input-icon" />
                    <input
                      type="password"
                      id="newPassword"
                      name="newPassword"
                      className="form-control"
                      value={passwordData.newPassword}
                      onChange={handlePasswordChange}
                    />
                  </div>
                  {errors.newPassword && <p className="error-message">{errors.newPassword}</p>}
                </div>
                
                <div className="form-group">
                  <label htmlFor="confirmPassword">{t('profile.confirmPassword')}</label>
                  <div className="input-with-icon">
                    <FaLock className="input-icon" />
                    <input
                      type="password"
                      id="confirmPassword"
                      name="confirmPassword"
                      className="form-control"
                      value={passwordData.confirmPassword}
                      onChange={handlePasswordChange}
                    />
                  </div>
                  {errors.confirmPassword && <p className="error-message">{errors.confirmPassword}</p>}
                </div>
                
                <button
                  type="submit"
                  className="save-button"
                  disabled={isUpdating}
                >
                  {isUpdating ? (
                    <span className="loading-text">
                      <span className="spinner"></span>
                      Updating...
                    </span>
                  ) : (
                    t('profile.save')
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage