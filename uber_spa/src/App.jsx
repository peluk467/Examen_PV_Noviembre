import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Register from './pages/Register'
import Login from './pages/Login'
import Vehicles from './pages/Vehicles'
import VehicleDetail from './pages/VehicleDetail'
import Trip from './pages/Trip'
import Receipt from './pages/Receipt'
import AdminDashboard from './pages/AdminDashboard'
import PrivateRoute from './components/PrivateRoute'


export default function App(){
return (
<div>
<Navbar />
<main style={{ padding: 20 }}>
<Routes>
<Route path='/' element={<Home />} />
<Route path='/register' element={<Register />} />
<Route path='/login' element={<Login />} />
<Route path='/vehicles' element={<Vehicles />} />
<Route path='/vehicles/:id' element={<VehicleDetail />} />
<Route path='/trip/:vehicleId' element={<PrivateRoute><Trip /></PrivateRoute>} />
<Route path='/receipt/:tripId' element={<PrivateRoute><Receipt /></PrivateRoute>} />
<Route path='/admin/*' element={<PrivateRoute adminOnly><AdminDashboard /></PrivateRoute>} />
<Route path='*' element={<Navigate to='/' />} />
</Routes>
</main>
</div>
)
}