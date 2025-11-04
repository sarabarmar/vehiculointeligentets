import { VehicleInfo } from "./VehicleInfo"

export abstract class Vehicle {
    info: VehicleInfo
    kilometers = 0

    constructor(info: VehicleInfo) {
        this.info = info
    }

    abstract start(): void
    abstract stop(): void

    drive(distance: number) {
        this.kilometers += distance
        console.log(`El vehículo ha recorrido ${distance} km`)
    }

    getInfo() {
        return `${this.info.marca} ${this.info.modelo} ${this.info.año} ${this.info.tipoCombustible}`
    }
}
