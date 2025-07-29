import { Navigate,  } from 'react-router'
import LoadingSpinner from '../components/Shared/LoadingSpinner'
import userRole from '../hooks/userRole'


const VolunteerRoute = ({ children }) => {
  
  const [role, isRoleLoading] = userRole()
  
  if (isRoleLoading) return <LoadingSpinner />
  if (role === 'volunteer') return children
  return <Navigate to='/'  />
}

export default VolunteerRoute