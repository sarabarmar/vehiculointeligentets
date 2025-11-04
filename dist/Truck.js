"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Truck = void 0;
const Vehicle_1 = require("./Vehicle");
class Truck extends Vehicle_1.Vehicle {
    start() {
        console.log(`El camión ${this.info.marca} ${this.info.modelo} ha sido encendido`);
    }
    stop() {
        console.log(`El camión ${this.info.marca} ${this.info.modelo} se ha detenido`);
    }
    loadCargo(weight) {
        console.log(`Cargando ${weight} kg en el camión`);
    }
}
exports.Truck = Truck;
