import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'


export default function Navbar(){
const { user, logout } = useAuth()
const nav = useNavigate()


return (
<nav>
<div className='container'>
<Link to='/'>Home</Link>
<Link to='/vehicles'>Vehículos</Link>
{user?.role === 'admin' && <Link to='/admin'>Admin</Link>}
{!user ? (
<>
<Link to='/login'>Login</Link>
<Link to='/register'>Register</Link>
</>
) : (
<>
<span style={{marginLeft:10}}>Hola, {user.name}</span>
<button onClick={()=>{ logout(); nav('/') }} style={{ marginLeft:10 }}>Salir</button>
</>
)}
</div>
</nav>
)
}