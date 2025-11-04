import { Vehicle } from "./Vehicle"

export class Truck extends Vehicle {
    start() {
        console.log(`El camión ${this.info.marca} ${this.info.modelo} ha sido encendido`)
    }

    stop() {
        console.log(`El camión ${this.info.marca} ${this.info.modelo} se ha detenido`)
    }

    loadCargo(weight: number) {
        console.log(`Cargando ${weight} kg en el camión`)
    }
}

