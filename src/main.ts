import { FuelType } from "./FuelType"
import { Car } from "./Car"
import { Truck } from "./Truck"
import { simulateTrip } from "./simulateTrip"

async function main() {
    const carro = new Car({ marca: "Toyota", modelo: "Corolla", año: 2021, tipoCombustible: FuelType.Gasolina })
    const camion = new Truck({ marca: "Volvo", modelo: "FH16", año: 2020, tipoCombustible: FuelType.Diesel })

    camion.loadCargo(5000)

    await simulateTrip(carro, 120, 2000)
    await simulateTrip(camion, 250, 3000)
}

main()
