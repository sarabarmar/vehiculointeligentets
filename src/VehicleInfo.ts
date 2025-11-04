import { FuelType} from "./FuelType"

export interface VehicleInfo {
    marca : String 
    modelo : String
    año : number
    tipoCombustible : FuelType
}