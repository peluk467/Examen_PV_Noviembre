import React from 'react'
import { useParams } from 'react-router-dom'
import { useData } from '../contexts/DataContext'


export default function Receipt(){
const { tripId } = useParams()
const { data } = useData()
const trip = data.trips.find(t=>t.id===tripId)
if(!trip) return <div className='container'>Recibo no encontrado</div>
const vehicle = data.vehicles.find(v=>v.id===trip.vehicleId)
const driver = data.drivers.find(d=>d.id===vehicle.driverId)
return (
<div className='container card'>
<h3>Recibo</h3>
<p>Usuario ID: {trip.userId}</p>
<p>Vehículo: {vehicle.model} ({vehicle.type})</p>
<p>Conductor: {driver?.name} - {driver?.phone}</p>
<p>Distancia: {trip.distance}</p>
<p>Total: ${trip.price}</p>
<small className='small'>Fecha: {new Date(trip.date).toLocaleString()}</small>
</div>
)
}