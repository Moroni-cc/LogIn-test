import { useState } from "react";
import { createContext } from "react";

const AuthContext = createContext()

function AuthProvider({ children }) {
    const [user, setUser] = useState(null)

    function login(username) {

        const users = [
            { username: "Moroni" },
            { username: "Diego" },
            { username: "Daniel" },
            { username: "Pedro" },
        ]
        for (const usr of users) {
            if (usr.username === username) {
                /* alert("Usuario autenticado") */
                setUser(username)
                break;
            }
        }

        /* alert("Usuario no autenticado") */

    }
    const value = { user, setUser, login }
    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}

export { AuthContext, AuthProvider }
