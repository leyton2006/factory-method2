import { Vehiculo } from "./Vehiculo";

export class Motocicleta implements Vehiculo {

    entregar(): void {
        console.log("Entrega realizada en Motocicleta");
    }

}