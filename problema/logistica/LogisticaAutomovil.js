import { Logistica } from "./Logistica";
import { Automovil } from "./Automovil";
/**
 * Creador Concreto.
 * Crea automóviles.
 */
export class LogisticaAutomovil extends Logistica {
    crearVehiculo() {
        return new Automovil();
    }
}
