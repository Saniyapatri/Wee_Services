import { FaHome, FaTools, FaPaintRoller, FaTruck, FaSink, FaBolt } from 'react-icons/fa'

export const categories = [
  {
    id: 'cleaning',
    name: 'Cleaning',
    icon: <FaHome />,
    description: 'Professional cleaning services for your home and office. We offer deep cleaning, regular maintenance, specialized cleaning, and more.'
  },
  {
    id: 'repair',
    name: 'Repair',
    icon: <FaTools />,
    description: 'Expert repair services for all your household needs, from furniture repair to appliance fixes and general maintenance.'
  },
  {
    id: 'painting',
    name: 'Painting',
    icon: <FaPaintRoller />,
    description: 'Transform your space with our professional painting services. Interior, exterior, decorative painting, and more.'
  },
  {
    id: 'shifting',
    name: 'Shifting',
    icon: <FaTruck />,
    description: 'Reliable moving and packing services to make your relocation stress-free. Local and long-distance moving services available.'
  },
  {
    id: 'plumbing',
    name: 'Plumbing',
    icon: <FaSink />,
    description: 'Professional plumbing services for installations, repairs, and maintenance. We handle everything from leaky faucets to complete bathroom renovations.'
  },
  {
    id: 'electric',
    name: 'Electric',
    icon: <FaBolt />,
    description: 'Certified electricians for all your electrical needs. Installations, repairs, upgrades, and safety inspections.'
  }
]