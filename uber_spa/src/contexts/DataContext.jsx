import React, { createContext, useContext, useEffect, useState } from 'react'
import { initialData } from '../data/sampleData'


const DataContext = createContext()
export function useData(){ return useContext(DataContext) }


export function DataProvider({ children }){
const [data, setData] = useState(() => {
const raw = localStorage.getItem('uber_data')
return raw ? JSON.parse(raw) : initialData
})


useEffect(()=>{
localStorage.setItem('uber_data', JSON.stringify(data))
},[data])


// Usuarios
const addUser = (user) => setData(d => ({...d, users: [...d.users, user]}))
const updateUser = (id, updates) => setData(d => ({...d, users: d.users.map(u => u.id===id ? {...u, ...updates} : u)}))
const softDeleteUser = (id) => updateUser(id, { deleted:true })


// Drivers
const addDriver = (driver) => setData(d => ({...d, drivers: [...d.drivers, driver]}))
const updateDriver = (id, updates) => setData(d => ({...d, drivers: d.drivers.map(x => x.id===id ? {...x, ...updates} : x)}))
const softDeleteDriver = (id) => updateDriver(id, { deleted:true })


// Vehicles
const addVehicle = (vehicle) => setData(d => ({...d, vehicles: [...d.vehicles, vehicle]}))
const updateVehicle = (id, updates) => setData(d => ({...d, vehicles: d.vehicles.map(x => x.id===id ? {...x, ...updates} : x)}))
const softDeleteVehicle = (id) => updateVehicle(id, { deleted:true })


// Trips
const addTrip = (trip) => setData(d => ({...d, trips: [...d.trips, trip]}))


return (
<DataContext.Provider value={{ data, addUser, updateUser, softDeleteUser, addDriver, updateDriver, softDeleteDriver, addVehicle, updateVehicle, softDeleteVehicle, addTrip }}>
{children}
</DataContext.Provider>
)
}