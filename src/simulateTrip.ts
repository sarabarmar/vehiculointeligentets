import { Vehicle } from "./Vehicle"

export async function simulateTrip(vehicle: Vehicle, distance: number, time: number) {
    console.log(`Inicio del recorrido con ${vehicle.getInfo()}`)
    vehicle.start()
    await new Promise(res => setTimeout(res, time))
    vehicle.drive(distance)
    vehicle.stop()
    console.log(`El viaje con ${vehicle.getInfo()} ha finalizado después de recorrer ${distance} km`)
}

