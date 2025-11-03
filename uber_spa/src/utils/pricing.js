export function calculatePrice(distanceType, vehicleType){
const base = distanceType === 'corta' ? 4000 : (distanceType === 'media' ? 7000 : 20000)
const factor = vehicleType === 'X' ? 1 : (vehicleType === 'Luxe' ? 1.10 : 1.20)
return Math.round(base * factor)
}