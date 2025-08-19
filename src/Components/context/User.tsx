import { useContext } from "react"
import { UserCOntext } from "./UserContext"


export const User = () => {
    const userContext = useContext(UserCOntext)
    const handleLogin = () => {
        if(userContext){
            userContext.setUser({
                name: 'Vishwas',
                email : 'vishwas@gmail.com'
            })
        }
    }
    const handleLogout = () => {
        if(userContext){
            userContext.setUser(null)
        }
    }
    return (
        <div>
            <button onClick= {handleLogin}>Login</button>
            <button onClick= {handleLogout}>Logout</button>
            <div>User name is {userContext.user?.name}</div>
            <div>User email is{userContext.user?.email}</div>
        </div>
    )
}