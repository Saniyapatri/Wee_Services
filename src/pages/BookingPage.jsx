import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { getServiceDetails } from '../services/apiService'
import { useAuth } from '../contexts/AuthContext'
import BookingForm from '../components/booking/BookingForm'
import LoadingSpinner from '../components/common/LoadingSpinner'
import './BookingPage.css'

function BookingPage() {
  const { serviceId } = useParams()
  const { t } = useTranslation()
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()
  
  const [service, setService] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  
  useEffect(() => {
    // Redirect if not authenticated
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/booking/${serviceId}` } })
      return
    }
    
    const loadServiceData = async () => {
      setLoading(true)
      try {
        const serviceData = await getServiceDetails(serviceId)
        setService(serviceData)
      } catch (err) {
        console.error('Error loading service data', err)
        setError('Failed to load service details. Please try again later.')
      } finally {
        setLoading(false)
      }
    }
    
    loadServiceData()
  }, [serviceId, isAuthenticated, navigate])
  
  if (loading) {
    return (
      <div className="booking-loading">
        <LoadingSpinner size="large" />
      </div>
    )
  }
  
  if (error || !service) {
    return (
      <div className="booking-error container">
        <p>{error || 'Service not found'}</p>
        <Link to="/" className="back-to-home">Back to Home</Link>
      </div>
    )
  }
  
  return (
    <div className="booking-page">
      <div className="booking-page-header">
        <div className="container">
          <h1 className="booking-page-title">{t('booking.bookService')}</h1>
        </div>
      </div>
      
      <div className="booking-page-content container">
        <div className="booking-main">
          <BookingForm service={service} />
        </div>
        
        <div className="booking-sidebar">
          <div className="service-summary">
            <h3 className="service-summary-title">{t('booking.summary')}</h3>
            
            <div className="service-summary-details">
              <div className="service-summary-image">
                <img src={service.image} alt={service.title} />
              </div>
              
              <div className="service-summary-info">
                <h4 className="service-summary-name">{service.title}</h4>
                <div className="service-summary-meta">
                  <span className="service-provider">{service.provider.name}</span>
                  <span className="service-location">{service.location}</span>
                </div>
                <div className="service-summary-price">
                  <span className="price-value">${service.price}</span>
                  {service.pricePer && (
                    <span className="price-unit">/ {service.pricePer}</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookingPage