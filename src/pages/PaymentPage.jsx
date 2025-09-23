import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useBooking } from '../contexts/BookingContext'
import { useAuth } from '../contexts/AuthContext'
import PaymentForm from '../components/payment/PaymentForm'
import './PaymentPage.css'

function PaymentPage() {
  const { currentBooking } = useBooking()
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()
  
  useEffect(() => {
    // Redirect if not authenticated
    if (!isAuthenticated) {
      navigate('/login')
      return
    }
    
    // Redirect if no current booking
    if (!currentBooking || !currentBooking.service) {
      navigate('/')
    }
  }, [currentBooking, isAuthenticated, navigate])
  
  if (!currentBooking || !currentBooking.service) {
    return null // Will redirect via the useEffect
  }
  
  return (
    <div className="payment-page">
      <PaymentForm />
    </div>
  )
}

export default PaymentPage