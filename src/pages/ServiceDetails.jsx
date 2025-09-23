import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FaMapMarkerAlt, FaEnvelope, FaClock, FaStar, FaShare } from 'react-icons/fa'
import { useBooking } from '../contexts/BookingContext'
import { useAuth } from '../contexts/AuthContext'
import { getServiceDetails, getSimilarServices } from '../services/apiService'
import ReviewForm from '../components/reviews/ReviewForm'
import ReviewsList from '../components/reviews/ReviewsList'
import ServicesList from '../components/services/ServicesList'
import LoadingSpinner from '../components/common/LoadingSpinner'
import './ServiceDetails.css'

function ServiceDetails() {
  const { serviceId } = useParams()
  const { t } = useTranslation()
  const { startBooking } = useBooking()
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()
  
  const [service, setService] = useState(null)
  const [similarServices, setSimilarServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [activeTab, setActiveTab] = useState('description')
  
  useEffect(() => {
    const loadServiceData = async () => {
      setLoading(true)
      try {
        const serviceData = await getServiceDetails(serviceId)
        
        setService(serviceData)
        
        // Load similar services
        const similar = await getSimilarServices(serviceId, serviceData.category)
        setSimilarServices(similar)
      } catch (err) {
        console.error('Error loading service data', err)
        setError('Failed to load service details. Please try again later.')
      } finally {
        setLoading(false)
      }
    }
    
    loadServiceData()
  }, [serviceId])
  
  const handleBookNow = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/service/${serviceId}` } })
      return
    }
    
    startBooking(service)
  }
  
  const handleReviewSubmit = (reviewData) => {
    // In a real app, this would send the review to an API
    // For now, we'll just update the UI
    setService(prev => ({
      ...prev,
      reviews: [reviewData, ...(prev.reviews || [])],
      reviewCount: (prev.reviewCount || 0) + 1
    }))
  }
  
  const handleTabChange = (tab) => {
    setActiveTab(tab)
  }
  
  if (loading) {
    return (
      <div className="service-loading">
        <LoadingSpinner size="large" />
      </div>
    )
  }
  
  if (error || !service) {
    return (
      <div className="service-error container">
        <p>{error || 'Service not found'}</p>
      </div>
    )
  }
  
  return (
    <div className="service-details-page">
      <div className="service-header">
        <div className="container">
          <div className="service-category">
            <span>{service.category}</span>
          </div>
          <h1 className="service-title">{service.title}</h1>
          
          <div className="service-meta">
            <div className="provider-info">
              <img 
                src={service.provider.image || 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=50'} 
                alt={service.provider.name} 
                className="provider-image"
              />
              <span className="provider-name">{service.provider.name}</span>
            </div>
            
            <div className="service-rating">
              <div className="rating-stars">
                {[...Array(5)].map((_, i) => (
                  <FaStar 
                    key={i} 
                    className={`star ${i < Math.floor(service.rating || 0) ? 'filled' : ''}`} 
                  />
                ))}
              </div>
              <span className="rating-value">{service.rating}</span>
              <span className="rating-count">({service.reviewCount} reviews)</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="service-content container">
        <div className="service-main">
          <div className="service-image">
            <img src={service.image} alt={service.title} />
            <button className="share-button">
              <FaShare />
            </button>
          </div>
          
          <div className="service-tabs">
            <div className="tabs-header">
              <button 
                className={`tab-button ${activeTab === 'description' ? 'active' : ''}`}
                onClick={() => handleTabChange('description')}
              >
                {t('service.description')}
              </button>
              <button 
                className={`tab-button ${activeTab === 'reviews' ? 'active' : ''}`}
                onClick={() => handleTabChange('reviews')}
              >
                {t('service.reviews')} ({service.reviewCount})
              </button>
              {service.gallery && service.gallery.length > 0 && (
                <button 
                  className={`tab-button ${activeTab === 'gallery' ? 'active' : ''}`}
                  onClick={() => handleTabChange('gallery')}
                >
                  {t('service.gallery')}
                </button>
              )}
            </div>
            
            <div className="tabs-content">
              {activeTab === 'description' && (
                <div className="tab-pane description">
                  <p>{service.description}</p>
                  
                  {service.features && service.features.length > 0 && (
                    <div className="service-features">
                      <h3>Features & Inclusions</h3>
                      <ul>
                        {service.features.map((feature, index) => (
                          <li key={index}>{feature}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
              
              {activeTab === 'reviews' && (
                <div className="tab-pane reviews">
                  {isAuthenticated && (
                    <ReviewForm 
                      serviceId={service.id}
                      onSubmitReview={handleReviewSubmit}
                    />
                  )}
                  
                  <ReviewsList reviews={service.reviews} />
                </div>
              )}
              
              {activeTab === 'gallery' && (
                <div className="tab-pane gallery">
                  <div className="gallery-grid">
                    {service.gallery && service.gallery.map((image, index) => (
                      <div key={index} className="gallery-item">
                        <img src={image} alt={`${service.title} gallery ${index + 1}`} />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
          
          {similarServices && similarServices.length > 0 && (
            <div className="similar-services">
              <h2>{t('service.similarServices')}</h2>
              <ServicesList services={similarServices} />
            </div>
          )}
        </div>
        
        <div className="service-sidebar">
          <div className="booking-card">
            <h3 className="booking-card-title">Book This Service</h3>
            
            <div className="service-price">
              <span className="price-value">${service.price}</span>
              {service.pricePer && (
                <span className="price-unit">/ {service.pricePer}</span>
              )}
            </div>
            
            <button 
              className="book-now-button"
              onClick={handleBookNow}
            >
              {t('common.bookNow')}
            </button>
            
            <div className="service-availability">
              <div className="availability-icon">
                <FaClock />
              </div>
              <div className="availability-info">
                <h4>{t('service.availability')}</h4>
                <p>Available 8:00 AM to 10:00 PM</p>
              </div>
            </div>
          </div>
          
          <div className="provider-card">
            <h3 className="provider-card-title">{t('service.providerInfo')}</h3>
            
            <div className="provider-profile">
              <img 
                src={service.provider.image || 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=100'} 
                alt={service.provider.name} 
                className="provider-profile-image"
              />
              <div className="provider-profile-info">
                <h4 className="provider-profile-name">{service.provider.name}</h4>
                <div className="provider-rating">
                  <div className="rating-stars">
                    {[...Array(5)].map((_, i) => (
                      <FaStar 
                        key={i} 
                        className={`star ${i < Math.floor(service.provider.rating || 0) ? 'filled' : ''}`} 
                      />
                    ))}
                  </div>
                  <span>{service.provider.rating}</span>
                </div>
              </div>
            </div>
            
            <div className="provider-contact">
              <div className="contact-item">
                <FaMapMarkerAlt />
                <span>{service.location}</span>
              </div>
              
              <div className="contact-item">
                <FaEnvelope />
                <span>{service.provider.email || 'contact@example.com'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ServiceDetails