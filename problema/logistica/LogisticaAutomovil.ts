import { Logistica } from "./Logistica";
import { Vehiculo } from "./Vehiculo";
import { Automovil } from "./Automovil";

/**
 * Creador Concreto.
 * Crea automóviles.
 */
export class LogisticaAutomovil extends Logistica {

    crearVehiculo(): Vehiculo {

        return new Automovil();

    }

}