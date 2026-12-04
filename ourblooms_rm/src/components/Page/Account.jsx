
import { Navigate, useNavigate } from 'react-router-dom'

import { useAuth } from '../../context/useAuth'
import { logOut } from '../../services/auth'
import '../../styles/Account.css'

function Account() {
  const { user, loading } = useAuth()
  const navigate = useNavigate()

  async function handleLogOut() {
    const { error } = await logOut()

    if (!error) {
      navigate('/login')
    }
  }

  if (loading) {
    return <p>Loading...</p>
  }

  if (!user) {
    return <Navigate to="/login" />
  }

  return (
    <div className="account-page">
      <h1>Welcome, {user.user_metadata?.full_name || 'User'}!</h1>

      <p>{user.email}</p>

      <button onClick={handleLogOut}>
        LOG OUT
      </button>
    </div>
  )
}

export default Account
