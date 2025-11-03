import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useData } from '../contexts/DataContext'


export default function VehicleDetail(){
const { id } = useParams()
const { data } = useData()
const vehicle = data.vehicles.find(v=>v.id===id && !v.deleted)
if(!vehicle) return <div className='container'>Vehículo no encontrado</div>
const driver = data.drivers.find(d=>d.id===vehicle.driverId)
return (
<div className='container card'>
<h3>{vehicle.model}</h3>
<p>Tipo: {vehicle.type}</p>
<p>Conductor: {driver?.name} - {driver?.phone}</p>
<Link to={`/trip/${vehicle.id}`}>Reservar viaje</Link>
</div>
)
}