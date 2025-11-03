import React, { createContext, useState, useEffect, useContext } from 'react'
import { v4 as uuidv4 } from 'uuid'


const AuthContext = createContext()


export function useAuth(){ return useContext(AuthContext) }


export function AuthProvider({ children }){
const [user, setUser] = useState(null)


useEffect(()=>{
const s = localStorage.getItem('authUser')
if(s) setUser(JSON.parse(s))
},[])


const login = (userObj) => {
setUser(userObj)
localStorage.setItem('authUser', JSON.stringify(userObj))
}
const logout = () => {
setUser(null)
localStorage.removeItem('authUser')
}


return (
<AuthContext.Provider value={{ user, login, logout }}>
{children}
</AuthContext.Provider>
)
}