import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useBooking } from '../contexts/BookingContext'
import { FaMapMarkerAlt, FaCalendarAlt, FaClock, FaCheck, FaTimes } from 'react-icons/fa'
import './MyBookings.css'

function MyBookings() {
  const { t } = useTranslation()
  const { bookings, cancelBooking } = useBooking()
  const [activeTab, setActiveTab] = useState('booked')
  const [filteredBookings, setFilteredBookings] = useState([])
  const location = useLocation()
  const [successMessage, setSuccessMessage] = useState(null)
  
  useEffect(() => {
    // Check for success message from navigation state
    if (location.state?.success) {
      setSuccessMessage({
        message: location.state.message,
        details: location.state.details
      })
      
      // Clear success message after 5 seconds
      const timer = setTimeout(() => {
        setSuccessMessage(null)
      }, 5000)
      
      return () => clearTimeout(timer)
    }
  }, [location])
  
  useEffect(() => {
    // Filter bookings based on active tab
    if (bookings && bookings.length > 0) {
      if (activeTab === 'booked') {
        setFilteredBookings(bookings.filter(booking => booking.status === 'booked'))
      } else if (activeTab === 'completed') {
        setFilteredBookings(bookings.filter(booking => booking.status === 'completed'))
      } else if (activeTab === 'cancelled') {
        setFilteredBookings(bookings.filter(booking => booking.status === 'cancelled'))
      }
    } else {
      setFilteredBookings([])
    }
  }, [bookings, activeTab])
  
  const handleCancelBooking = async (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      const result = await cancelBooking(bookingId)
      
      if (result.success) {
        setSuccessMessage({
          message: 'Booking Cancelled',
          details: 'Your booking has been cancelled successfully'
        })
        
        // Clear success message after 5 seconds
        setTimeout(() => {
          setSuccessMessage(null)
        }, 5000)
      }
    }
  }
  
  return (
    <div className="my-bookings-page">
      <div className="container">
        <h1 className="page-title">{t('common.myBookings')}</h1>
        
        {successMessage && (
          <div className="success-message">
            <h3>{successMessage.message}</h3>
            <p>{successMessage.details}</p>
          </div>
        )}
        
        <div className="bookings-tabs">
          <div className="tabs-header">
            <button
              className={`tab-button ${activeTab === 'booked' ? 'active' : ''}`}
              onClick={() => setActiveTab('booked')}
            >
              {t('common.booked')}
            </button>
            <button
              className={`tab-button ${activeTab === 'completed' ? 'active' : ''}`}
              onClick={() => setActiveTab('completed')}
            >
              {t('common.completed')}
            </button>
            <button
              className={`tab-button ${activeTab === 'cancelled' ? 'active' : ''}`}
              onClick={() => setActiveTab('cancelled')}
            >
              {t('common.cancelled')}
            </button>
          </div>
        </div>
        
        <div className="bookings-list">
          {filteredBookings.length === 0 ? (
            <div className="empty-bookings">
              <p>No {activeTab} bookings found</p>
            </div>
          ) : (
            filteredBookings.map((booking) => (
              <div key={booking.id} className="booking-card">
                <div className="booking-image">
                  <img src={booking.service.image} alt={booking.service.title} />
                </div>
                
                <div className="booking-details">
                  <h3 className="booking-title">{booking.service.title}</h3>
                  
                  <div className="booking-provider">
                    <img 
                      src={booking.service.provider.image || 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=50'} 
                      alt={booking.service.provider.name} 
                      className="provider-avatar"
                    />
                    <span className="provider-name">{booking.service.provider.name}</span>
                  </div>
                  
                  <div className="booking-info">
                    <div className="info-item">
                      <FaMapMarkerAlt />
                      <span>{booking.service.location}</span>
                    </div>
                    
                    <div className="info-item">
                      <FaCalendarAlt />
                      <span>{t('service.serviceOn')}: {booking.formattedDate}</span>
                    </div>
                    
                    <div className="info-item">
                      <FaClock />
                      <span>{booking.time}</span>
                    </div>
                  </div>
                  
                  {activeTab === 'booked' && (
                    <div className="booking-actions">
                      <button 
                        className="cancel-button"
                        onClick={() => handleCancelBooking(booking.id)}
                      >
                        <FaTimes /> Cancel
                      </button>
                    </div>
                  )}
                  
                  {activeTab === 'completed' && (
                    <div className="booking-actions">
                      <button className="review-button">
                        <FaCheck /> Write Review
                      </button>
                    </div>
                  )}
                  
                  {activeTab === 'booked' && (
                    <div className="booking-status">
                      <span className="status-indicator booked"></span>
                      <span>Booked</span>
                    </div>
                  )}
                  
                  {activeTab === 'completed' && (
                    <div className="booking-status">
                      <span className="status-indicator completed"></span>
                      <span>Completed</span>
                    </div>
                  )}
                  
                  {activeTab === 'cancelled' && (
                    <div className="booking-status">
                      <span className="status-indicator cancelled"></span>
                      <span>Cancelled</span>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default MyBookings