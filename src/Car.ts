import { Vehicle } from "./Vehicle"

export class Car extends Vehicle {
    start() {
        console.log(`El carro ${this.info.marca} ${this.info.modelo} ha sido encendido`)
    }

    stop() {
        console.log(`El carro ${this.info.marca} ${this.info.modelo} se ha detenido`)
    }
}
