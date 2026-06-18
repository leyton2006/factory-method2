/**
 * FACTORY METHOD
 * Autor: Leyton Aaron Fajardo Aveiga
 *
 * PRODUCTO (Product)
 *
 * Esta interfaz define el contrato que deben cumplir
 * todos los vehículos del sistema.
 *
 * Gracias a esta interfaz, la aplicación trabaja con
 * abstracciones y no con clases concretas.
 *
 * Principio SOLID aplicado:
 * D - Dependency Inversion Principle
 */

/**
 * PRODUCTO (Product)
 */
export interface Vehiculo {

    /**
     * Método que ejecuta la entrega.
     */
    entregar(): void;

}