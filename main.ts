import { Logistica } from "./problema/logistica/Logistica";
import { LogisticaAutomovil } from "./problema/logistica/LogisticaAutomovil";
import { LogisticaMotocicleta } from "./problema/logistica/LogisticaMotocicleta";
/**
 * Cliente.
 * Utiliza las fábricas sin conocer
 * qué vehículo concreto se crea.
 */

let logistica: Logistica;

console.log("=== ENTREGA URBANA ===");

logistica = new LogisticaMotocicleta();

logistica.planificarEntrega();

console.log("");

console.log("=== ENTREGA INTERPROVINCIAL ===");

logistica = new LogisticaAutomovil();

logistica.planificarEntrega();