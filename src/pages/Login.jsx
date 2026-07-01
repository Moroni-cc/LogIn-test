import { useContext } from "react"
import { AuthContext } from "../contexts/AuthContext"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Login() {
    const { user, setUser, login } = useContext(AuthContext)
    const [username, setUsername] = useState("")
    const Navigate = useNavigate()

    function handleSubmit(e) {
        e.preventDefault()
        login(username)
        if (user) {
            Navigate("/profile")
        }
    }

    return (
        <div className="flex flex-col gap-2">LOGIN
            <form className="flex flex-col gap-2" onSubmit={handleSubmit}>
                <input className="border" type="text" placeholder="Ingrese su Usuario" onChange={(e) => setUsername(e.target.value)} />
                <input className="border p-2 bg-red-900 text-white" type="submit" value="iniciar sesion" />
            </form>
        </div>
    )
}

export default Login