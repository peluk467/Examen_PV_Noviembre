import React from 'react'
import { Link } from 'react-router-dom'
import { useData } from '../contexts/DataContext'


export default function Vehicles(){
const { data } = useData()
const vehicles = data.vehicles.filter(v=>!v.deleted)


return (
<div className='container'>
<h3>Vehículos</h3>
{vehicles.map(v => (
<div className='card' key={v.id}>
<strong>{v.model}</strong> - Tipo: {v.type}
<div><Link to={`/vehicles/${v.id}`}>Ver detalle</Link></div>
</div>
))}
</div>
)
}