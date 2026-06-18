/**
 * PRODUCTO CONCRETO (Concrete Product)
 *
 * Representa un vehículo de tipo Automóvil.
 *
 * Implementa la interfaz Vehiculo para que pueda ser
 * utilizado por cualquier cliente que trabaje con la
 * abstracción Vehiculo.
 *
 * Principio SOLID:
 * L - Liskov Substitution Principle
 */
export class Automovil {
    /**
     * Simula una entrega realizada en automóvil.
     */
    entregar() {
        console.log("Entrega realizada en Automóvil");
    }
}
