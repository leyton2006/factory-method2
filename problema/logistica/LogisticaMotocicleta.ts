import { Logistica } from "./Logistica";
import { Vehiculo } from "./Vehiculo";
import { Motocicleta } from "./Motocicleta";

/**
 * Creador Concreto.
 * Crea motocicletas.
 */
export class LogisticaMotocicleta extends Logistica {

    crearVehiculo(): Vehiculo {

        return new Motocicleta();

    }

}