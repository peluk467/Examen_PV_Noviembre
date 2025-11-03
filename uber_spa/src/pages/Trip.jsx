import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useData } from '../contexts/DataContext'
import { useAuth } from '../contexts/AuthContext'
import { calculatePrice } from '../utils/pricing'
import { v4 as uuidv4 } from 'uuid'


export default function Trip(){
const { vehicleId } = useParams()
const { data, addTrip } = useData()
const { user } = useAuth()
const nav = useNavigate()
const vehicle = data.vehicles.find(v=>v.id===vehicleId)
const [distance, setDistance] = useState('corta')


if(!vehicle) return <div className='container'>Vehículo no encontrado</div>


const price = calculatePrice(distance, vehicle.type)


const reservar = ()=>{
const trip = { id: uuidv4(), vehicleId, userId: user.id, distance, price, date: new Date().toISOString() }
addTrip(trip)
nav(`/receipt/${trip.id}`)
}


return (
<div className='container card'>
<h3>Reservar: {vehicle.model}</h3>
<label>Tipo de distancia</label>
<select value={distance} onChange={e=>setDistance(e.target.value)}>
<option value='corta'>Corta</option>
<option value='media'>Media</option>
<option value='larga'>Larga</option>
</select>
<p>Precio estimado: ${price}</p>
<button onClick={reservar}>Confirmar Reserva</button>
</div>
)
}