```mermaid
classDiagram

class Vehiculo{
+entregar()
}

class Automovil
class Motocicleta

class Logistica{
+crearVehiculo()
+planificarEntrega()
}

class LogisticaAutomovil
class LogisticaMotocicleta

Vehiculo <|.. Automovil
Vehiculo <|.. Motocicleta

Logistica <|-- LogisticaAutomovil
Logistica <|-- LogisticaMotocicleta

Logistica --> Vehiculo
```