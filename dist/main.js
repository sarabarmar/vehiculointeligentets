"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const FuelType_1 = require("./FuelType");
const Car_1 = require("./Car");
const Truck_1 = require("./Truck");
const simulateTrip_1 = require("./simulateTrip");
function main() {
    return __awaiter(this, void 0, void 0, function* () {
        const carro = new Car_1.Car({ marca: "Toyota", modelo: "Corolla", año: 2021, tipoCombustible: FuelType_1.FuelType.Gasolina });
        const camion = new Truck_1.Truck({ marca: "Volvo", modelo: "FH16", año: 2020, tipoCombustible: FuelType_1.FuelType.Diesel });
        camion.loadCargo(5000);
        yield (0, simulateTrip_1.simulateTrip)(carro, 120, 2000);
        yield (0, simulateTrip_1.simulateTrip)(camion, 250, 3000);
    });
}
main();
