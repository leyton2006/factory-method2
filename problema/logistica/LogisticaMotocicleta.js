import { Logistica } from "./Logistica";
import { Motocicleta } from "./Motocicleta";
/**
 * Creador Concreto.
 * Crea motocicletas.
 */
export class LogisticaMotocicleta extends Logistica {
    crearVehiculo() {
        return new Motocicleta();
    }
}
