import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { FaMapMarkerAlt, FaSearch, FaCheck } from 'react-icons/fa'
import CategoryList from '../components/services/CategoryList'
import ServicesList from '../components/services/ServicesList'
import { getPopularServices } from '../services/apiService'
import './Home.css'

function Home() {
  const { t } = useTranslation()
  const [searchQuery, setSearchQuery] = useState('')
  const [popularServices, setPopularServices] = useState([])
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    const loadPopularServices = async () => {
      try {
        const services = await getPopularServices()
        setPopularServices(services)
      } catch (error) {
        console.error('Error loading popular services:', error)
      } finally {
        setLoading(false)
      }
    }
    
    loadPopularServices()
  }, [])
  
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">{t('home.heroTitle')}</h1>
          <p className="hero-subtitle">{t('home.heroSubtitle')}</p>
          
          {/* Search Form */}
          <div className="search-form">
            <div className="search-input-group">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder={t('common.search')}
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="location-input-group">
              <FaMapMarkerAlt className="location-icon" />
              <input
                type="text"
                placeholder="New York, NY"
                className="location-input"
                defaultValue="New York, NY"
              />
            </div>
            <button className="search-button">
              {t('common.search')}
            </button>
          </div>
        </div>
      </section>
      
      {/* Categories Section */}
      <section className="categories-section container">
        <CategoryList />
      </section>
      
      {/* Popular Services Section */}
      <section className="popular-services-section container">
        <ServicesList
          title={t('home.popularServices')}
          services={popularServices}
          loading={loading}
        />
      </section>
      
      {/* How It Works Section */}
      <section className="how-it-works-section">
        <div className="container">
          <h2 className="section-title">{t('home.howItWorks')}</h2>
          
          <div className="steps-container">
            <div className="step">
              <div className="step-icon">
                <span>1</span>
              </div>
              <h3 className="step-title">{t('home.step1')}</h3>
              <p className="step-description">
                Browse through our wide range of professional services.
              </p>
            </div>
            
            <div className="step">
              <div className="step-icon">
                <span>2</span>
              </div>
              <h3 className="step-title">{t('home.step2')}</h3>
              <p className="step-description">
                Choose your preferred date and time for the service.
              </p>
            </div>
            
            <div className="step">
              <div className="step-icon">
                <span>3</span>
              </div>
              <h3 className="step-title">{t('home.step3')}</h3>
              <p className="step-description">
                Securely pay online and confirm your booking.
              </p>
            </div>
            
            <div className="step">
              <div className="step-icon">
                <span>4</span>
              </div>
              <h3 className="step-title">{t('home.step4')}</h3>
              <p className="step-description">
                Sit back and relax while our professionals handle everything.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section className="testimonials-section container">
        <h2 className="section-title">What Our Customers Say</h2>
        
        <div className="testimonials-container">
          <div className="testimonial">
            <div className="testimonial-content">
              <p>
                "I've been using HomeServe for all my home cleaning needs, and they've 
                consistently delivered excellent service. The professionals are punctual, 
                thorough, and always go the extra mile."
              </p>
            </div>
            <div className="testimonial-author">
              <div className="author-avatar">
                <img src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100" alt="Sarah Johnson" />
              </div>
              <div className="author-info">
                <h4>Sarah Johnson</h4>
                <p>New York, NY</p>
              </div>
            </div>
          </div>
          
          <div className="testimonial">
            <div className="testimonial-content">
              <p>
                "The plumbing service I received was outstanding. The technician was 
                knowledgeable, efficient, and fixed my issue in no time. I'll definitely 
                be using HomeServe for all my home service needs in the future."
              </p>
            </div>
            <div className="testimonial-author">
              <div className="author-avatar">
                <img src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100" alt="Michael Brown" />
              </div>
              <div className="author-info">
                <h4>Michael Brown</h4>
                <p>Los Angeles, CA</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Why Choose Us</h2>
          
          <div className="features-container">
            <div className="feature">
              <div className="feature-icon">
                <FaCheck />
              </div>
              <h3 className="feature-title">Verified Professionals</h3>
              <p className="feature-description">
                All our service providers are thoroughly vetted and background checked.
              </p>
            </div>
            
            <div className="feature">
              <div className="feature-icon">
                <FaCheck />
              </div>
              <h3 className="feature-title">Guaranteed Quality</h3>
              <p className="feature-description">
                Not satisfied? We'll send the professional back to make it right.
              </p>
            </div>
            
            <div className="feature">
              <div className="feature-icon">
                <FaCheck />
              </div>
              <h3 className="feature-title">Transparent Pricing</h3>
              <p className="feature-description">
                No hidden fees or charges. See the exact price before booking.
              </p>
            </div>
            
            <div className="feature">
              <div className="feature-icon">
                <FaCheck />
              </div>
              <h3 className="feature-title">Easy Scheduling</h3>
              <p className="feature-description">
                Book services at your convenience, even for same-day appointments.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home