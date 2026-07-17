import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import Logo from './Logo.jsx'

function Navbar() {
  const { isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="navbar">
      <Link to="/" className="logo"><Logo /></Link>
      <nav className="nav-links">
        <Link to="/">Blog</Link>
        <Link to="/courses">Courses</Link>
        <Link to="/videos">Videos</Link>
        {isAuthenticated ? (
          <>
            <Link to="/manage">Manage Tags/Categories</Link>
            <Link to="/create" className="new-post-btn">+ New Post</Link>
            <button className="logout-btn" onClick={handleLogout}>Log Out</button>
          </>
        ) : (
          <Link to="/login">Admin Login</Link>
        )}
      </nav>
    </header>
  )
}

export default Navbar
