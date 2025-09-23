import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import ServicesList from '../components/services/ServicesList'
import { getCategoryDetails, getCategoryServices } from '../services/apiService'
import LoadingSpinner from '../components/common/LoadingSpinner'
import './CategoryPage.css'

function CategoryPage() {
  const { categoryId } = useParams()
  const { t } = useTranslation()
  const [category, setCategory] = useState(null)
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  
  useEffect(() => {
    const loadCategoryData = async () => {
      setLoading(true)
      try {
        const categoryData = await getCategoryDetails(categoryId)
        const servicesData = await getCategoryServices(categoryId)
        
        setCategory(categoryData)
        setServices(servicesData)
      } catch (err) {
        console.error('Error loading category data', err)
        setError('Failed to load category data. Please try again later.')
      } finally {
        setLoading(false)
      }
    }
    
    loadCategoryData()
  }, [categoryId])
  
  if (loading) {
    return (
      <div className="category-loading">
        <LoadingSpinner size="large" />
      </div>
    )
  }
  
  if (error || !category) {
    return (
      <div className="category-error container">
        <p>{error || 'Category not found'}</p>
      </div>
    )
  }
  
  return (
    <div className="category-page">
      <div className="category-header">
        <div className="container">
          <div className="category-info">
            <div className="category-icon">{category.icon}</div>
            <h1 className="category-title">{category.name}</h1>
          </div>
          <p className="category-description">{category.description}</p>
        </div>
      </div>
      
      <div className="category-services container">
        <ServicesList 
          title={`${category.name} Services`}
          services={services}
          loading={false} 
          emptyMessage={`No ${category.name.toLowerCase()} services available in your area at the moment.`}
        />
      </div>
    </div>
  )
}

export default CategoryPage