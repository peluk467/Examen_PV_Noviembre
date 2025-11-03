import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useData } from '../contexts/DataContext'


export default function Login(){
const { login } = useAuth()
const { data } = useData()
const nav = useNavigate()
const [form, setForm] = useState({ email:'', password:'' })
const submit = (e)=>{
e.preventDefault()
const user = data.users.find(u => u.email===form.email && u.password===form.password && !u.deleted)
if(!user) return alert('Credenciales inválidas')
login(user)
nav('/')
}
return (
<div className='container card'>
<h3>Login</h3>
<form onSubmit={submit}>
<input placeholder='Email' value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
<input type='password' placeholder='Password' value={form.password} onChange={e=>setForm({...form, password:e.target.value})} />
<button>Ingresar</button>
</form>
</div>
)
}