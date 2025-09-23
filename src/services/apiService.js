// Mock API Service
// In a real application, this would make actual API calls to your backend

// Mock data for services
const services = [
  {
    id: 'service1',
    title: 'House Cleaning',
    category: 'Cleaning',
    image: 'https://images.pexels.com/photos/4108715/pexels-photo-4108715.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    description: 'Professional house cleaning service tailored to your needs. Our experienced cleaners will make your home spotless and fresh. Services include dusting, vacuuming, mopping, bathroom cleaning, kitchen cleaning, and more.',
    price: 80,
    pricePer: 'session',
    rating: 4.8,
    reviewCount: 124,
    location: '255 Grand Park Ave, New York',
    provider: {
      id: 'provider1',
      name: 'Jenny Wilson',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100',
      rating: 4.9,
      email: 'jenny@example.com'
    },
    features: [
      'Deep cleaning of all rooms',
      'Kitchen and bathroom sanitization',
      'Dusting and vacuuming',
      'Window cleaning',
      'Eco-friendly cleaning products available',
      '100% satisfaction guarantee'
    ],
    gallery: [
      'https://images.pexels.com/photos/4108726/pexels-photo-4108726.jpeg?auto=compress&cs=tinysrgb&w=600',
      'https://images.pexels.com/photos/4108731/pexels-photo-4108731.jpeg?auto=compress&cs=tinysrgb&w=600',
      'https://images.pexels.com/photos/4108812/pexels-photo-4108812.jpeg?auto=compress&cs=tinysrgb&w=600'
    ],
    reviews: [
      {
        id: 'review1',
        userId: 'user1',
        userName: 'Michael Brown',
        userImage: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=100',
        rating: 5,
        date: '2023-09-15T14:56:29.000Z',
        comment: 'Excellent service! The cleaner was thorough and paid attention to detail. My house has never looked better.'
      },
      {
        id: 'review2',
        userId: 'user2',
        userName: 'Sarah Johnson',
        userImage: 'https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg?auto=compress&cs=tinysrgb&w=100',
        rating: 4,
        date: '2023-08-22T09:15:29.000Z',
        comment: 'Great job overall. They missed a couple of spots behind the furniture, but when I pointed it out, they immediately took care of it.'
      }
    ]
  },
  {
    id: 'service2',
    title: 'Washing Cloths',
    category: 'Cleaning',
    image: 'https://images.pexels.com/photos/5591581/pexels-photo-5591581.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    description: 'Professional laundry service to keep your clothes clean and fresh. We handle all types of fabrics with care and use premium detergents for the best results.',
    price: 40,
    pricePer: 'load',
    rating: 4.6,
    reviewCount: 89,
    location: '525 N Tyron Street, New York',
    provider: {
      id: 'provider2',
      name: 'Emma Potter',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100',
      rating: 4.7
    },
    features: [
      'Washing and drying',
      'Folding and ironing',
      'Stain treatment',
      'Fabric softener',
      'Same-day service available',
      'Eco-friendly options'
    ]
  },
  {
    id: 'service3',
    title: 'Bathroom Cleaning',
    category: 'Cleaning',
    image: 'https://images.pexels.com/photos/5835574/pexels-photo-5835574.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    description: 'Specialized bathroom cleaning service to make your bathroom shine. We tackle tough stains, mold, and mildew to ensure a hygienic bathroom environment.',
    price: 50,
    pricePer: 'session',
    rating: 4.7,
    reviewCount: 76,
    location: '525 N Tyron Street, NC',
    provider: {
      id: 'provider3',
      name: 'Henny Wilson',
      image: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=100',
      rating: 4.8
    },
    features: [
      'Deep cleaning of shower and bathtub',
      'Toilet sanitization',
      'Sink and vanity cleaning',
      'Mirror and glass cleaning',
      'Floor cleaning and sanitization',
      'Air freshening'
    ]
  },
  {
    id: 'service4',
    title: 'Floor Cleaning',
    category: 'Cleaning',
    image: 'https://images.pexels.com/photos/4107284/pexels-photo-4107284.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    description: 'Get spotless, shining floors with our professional floor cleaning service. We specialize in all types of flooring including hardwood, tile, laminate, and carpet.',
    price: 60,
    pricePer: 'session',
    rating: 4.5,
    reviewCount: 62,
    location: 'Kallie Loop, NC',
    provider: {
      id: 'provider4',
      name: 'Harry Will',
      image: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=100',
      rating: 4.6
    },
    features: [
      'Sweeping and mopping',
      'Vacuuming for carpets',
      'Stain treatment',
      'Polishing for hardwood floors',
      'Grout cleaning for tiles',
      'Eco-friendly products'
    ]
  },
  {
    id: 'service5',
    title: 'Furniture Repair',
    category: 'Repair',
    image: 'https://images.pexels.com/photos/6000068/pexels-photo-6000068.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    description: 'Expert furniture repair and restoration services. We can fix broken chairs, tables, cabinets, and more to give your furniture a new life.',
    price: 100,
    pricePer: 'item',
    rating: 4.9,
    reviewCount: 53,
    location: '78 Maple Street, Boston',
    provider: {
      id: 'provider5',
      name: 'Robert Clark',
      image: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=100',
      rating: 5.0
    }
  },
  {
    id: 'service6',
    title: 'Appliance Repair',
    category: 'Repair',
    image: 'https://images.pexels.com/photos/4108807/pexels-photo-4108807.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    description: 'Professional repair services for all your household appliances. We fix refrigerators, washing machines, dryers, dishwashers, ovens, and more.',
    price: 90,
    pricePer: 'hour',
    rating: 4.7,
    reviewCount: 108,
    location: '127 Oak Drive, Chicago',
    provider: {
      id: 'provider6',
      name: 'David Martinez',
      image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100',
      rating: 4.8
    }
  },
  {
    id: 'service7',
    title: 'Interior Painting',
    category: 'Painting',
    image: 'https://images.pexels.com/photos/6444243/pexels-photo-6444243.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    description: 'Transform your home with our professional interior painting services. We offer color consultation, premium paint options, and expert application.',
    price: 250,
    pricePer: 'room',
    rating: 4.8,
    reviewCount: 92,
    location: '44 Pine Avenue, Seattle',
    provider: {
      id: 'provider7',
      name: 'Lisa Wong',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100',
      rating: 4.9
    }
  },
  {
    id: 'service8',
    title: 'House Moving',
    category: 'Shifting',
    image: 'https://images.pexels.com/photos/4246091/pexels-photo-4246091.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    description: 'Full-service moving solutions for a stress-free relocation. We handle packing, loading, transport, unloading, and unpacking with care.',
    price: 500,
    pricePer: 'move',
    rating: 4.6,
    reviewCount: 78,
    location: '235 Elm Street, Dallas',
    provider: {
      id: 'provider8',
      name: 'Carlos Rodriguez',
      image: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=100',
      rating: 4.7
    }
  }
]

// Get all services
export const getAllServices = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(services)
    }, 1000)
  })
}

// Get service by ID
export const getServiceDetails = (serviceId) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const service = services.find(s => s.id === serviceId)
      if (service) {
        resolve(service)
      } else {
        reject(new Error('Service not found'))
      }
    }, 1000)
  })
}

// Get popular services
export const getPopularServices = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Sort by rating and limit to 4
      const popularServices = [...services]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 4)
      resolve(popularServices)
    }, 1000)
  })
}

// Get services by category
export const getCategoryServices = (categoryId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const categoryServices = services.filter(
        s => s.category.toLowerCase() === categoryId.toLowerCase()
      )
      resolve(categoryServices)
    }, 1000)
  })
}

// Get category details
export const getCategoryDetails = (categoryId) => {
  return new Promise((resolve, reject) => {
    // Import dynamically to avoid circular dependency
    import('../data/categories').then(({ categories }) => {
      const category = categories.find(
        c => c.id.toLowerCase() === categoryId.toLowerCase()
      )
      
      if (category) {
        resolve(category)
      } else {
        reject(new Error('Category not found'))
      }
    })
  })
}

// Get similar services
export const getSimilarServices = (serviceId, category) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const similarServices = services
        .filter(s => s.id !== serviceId && s.category === category)
        .slice(0, 3)
      resolve(similarServices)
    }, 1000)
  })
}