import { createContext, useState } from "react"

type AuthUser = {
    name : String
    email : string
}

type UserContextType = {
    user : AuthUser | null
    setUser: React.Dispatch<React.SetStateAction<AuthUser | null>>
}

type UserCOntextProviderProps = {
    children : React.ReactNode
}
export const UserCOntext = createContext({} as UserContextType)
export const UserContextProvider = ({children}: UserCOntextProviderProps) => {
    const [user,setUser] = useState<AuthUser | null>(null)
    return <UserCOntext.Provider value={{user, setUser}}>{children} </UserCOntext.Provider>
} 
