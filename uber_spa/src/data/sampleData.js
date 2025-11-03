// muestra ejemplo inicial. Se carga en localStorage la primera vez.
export const initialData = {
users: [
{ id: 'u-admin', name: 'Admin', email: 'admin@site.com', password: 'admin', role: 'admin', deleted:false },
{ id: 'u-1', name: 'Cliente Uno', email: 'cliente@site.com', password: '1234', role: 'client', deleted:false }
],
drivers: [
{ id: 'd-1', name: 'Carlos Perez', phone: '111-222', deleted:false },
{ id: 'd-2', name: 'Maria Gomez', phone: '222-333', deleted:false }
],
vehicles: [
{ id: 'v-1', model: 'Toyota X', type: 'X', driverId: 'd-1', deleted:false },
{ id: 'v-2', model: 'BMW Luxe', type: 'Luxe', driverId: 'd-2', deleted:false }
],
trips: []
}