import { Vehiculo } from "./Vehiculo";

/**
 * Creador Abstracto.
 * Contiene el Factory Method.
 */
export abstract class Logistica {

    /**
     * Factory Method.
     * Las subclases decidirán qué vehículo crear.
     */
    abstract crearVehiculo(): Vehiculo;

    /**
     * Método de negocio.
     */
    public planificarEntrega(): void {

        const vehiculo = this.crearVehiculo();

        vehiculo.entregar();

    }

}