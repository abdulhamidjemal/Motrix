
import { useNavigate } from 'react-router-dom'
import { LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { Button } from './ui'

function LogoutButton() {
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <Button
      variant="danger"
      onClick={handleLogout}
      leftIcon={<LogOut size={18} />}
    >
      Logout
    </Button>
  )
}

export default LogoutButton
