/**
 * Creador Abstracto.
 * Contiene el Factory Method.
 */
export class Logistica {
    /**
     * Método de negocio.
     */
    planificarEntrega() {
        const vehiculo = this.crearVehiculo();
        vehiculo.entregar();
    }
}
