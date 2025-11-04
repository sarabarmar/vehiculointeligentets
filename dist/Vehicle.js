"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Vehicle = void 0;
const console = require("console");
"./VehicleInfo";
class Vehicle {
    constructor(info) {
        this.Kilometros = 0;
        this.info = info;
    }
    dirve(distance) {
        this.kilometers += distance;
        console.log(`El vehiculo ha hecho un recorrido ${distance} km`);
    }
    getInfo() {
        return `${this.info.marca} 
        ${this.info.modelo} 
        ${this.año.modelo} ${this.tipoCombustible}}`;
    }
}
exports.Vehicle = Vehicle;
