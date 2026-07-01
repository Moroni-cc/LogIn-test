import { useContext } from 'react'
import { AuthContext } from '../contexts/AuthContext'
import { Navigate } from 'react-router-dom'

function ProtectedRoute({ children }) {

    const { user } = useContext(AuthContext)

    return user ? children : <Navigate to={"/login"}></Navigate>

}

export default ProtectedRoute