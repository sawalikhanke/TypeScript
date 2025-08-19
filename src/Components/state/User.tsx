import { useState } from "react"

type AuthUser = {
    name : String
    email : string
}

export const user = () => {
      const [user, setUser] = useState<AuthUser>({} as AuthUser)
      
          const handleLogin = () => {
            setUser({
                name : 'Vishwas',
                email : 'vishwas@gmail.com',
            })

              
          }
          
      return (
          <div>
              <button onClick={handleLogin}>Login</button>
             
              <div>User Name is {user.name}</div>
              <div>User Email is {user.email}</div>
          </div>
    )
}
       