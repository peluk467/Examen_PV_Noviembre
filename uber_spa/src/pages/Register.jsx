import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useData } from '../contexts/DataContext'
import { useAuth } from '../contexts/AuthContext'
import { v4 as uuidv4 } from 'uuid'


export default function Register(){
const { addUser, data } = useData()
const { login } = useAuth()
const nav = useNavigate()
const [form, setForm] = useState({name:'', email:'', password:''})
const onSubmit = (e)=>{
e.preventDefault()
if(!form.name || !form.email || !form.password) return alert('Completa todos los campos')
if(data.users.find(u=>u.email===form.email && !u.deleted)) return alert('Email en uso')
const user = { id: uuidv4(), name: form.name, email: form.email, password: form.password, role:'client', deleted:false }
addUser(user)
login(user)
nav('/')
}
return (
<div className='container card'>
<h3>Registro</h3>
<form onSubmit={onSubmit}>
<input placeholder='Nombre' value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
<input placeholder='Email' value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
<input type='password' placeholder='Password' value={form.password} onChange={e=>setForm({...form, password:e.target.value})} />
<button type='submit'>Registrar</button>
</form>
</div>
)
}