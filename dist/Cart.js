"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Car = void 0;
const Vehicle_1 = require("./Vehicle");
class Car extends Vehicle_1.Vehicle {
    start() {
        console.log(`El carro ${this.info.marca} ${this.info.modelo} ha sido encendido`);
    }
    stop() {
        console.log(`El carro ${this.info.marca} ${this.info.modelo} se ha detenido`);
    }
}
exports.Car = Car;
