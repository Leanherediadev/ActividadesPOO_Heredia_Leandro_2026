1.Implementar en local
2. Relaciones de jerarquía identificadas

En este código la jerarquía principal no es de herencia, sino de composición, porque el objeto principal (Aeroplano) está formado por otros objetos.

Clase principal:
Aeroplano
Clases que lo componen:
Helice
TrendeAterrizaje
Alas
Cubierta
Clase adicional:
Turbina (está creada pero no utilizada)
Relaciones detectadas
Composición (fuerte dependencia)
Aeroplano → Helice
Aeroplano → TrendeAterrizaje
Aeroplano → Alas
Aeroplano → Cubierta

Porque si el Aeroplano deja de existir, esas partes forman parte directa de él.

Asociación simple

Podría existir entre:

Aeroplano ↔ Turbina

porque la turbina podría agregarse como una relación menos dependiente.

Agregación

Ejemplo posible:

Aeroplano ◇→ Piloto

(el piloto puede existir sin el avión)

Esto no está en tu código, pero sirve para implementar “todas las asociaciones”.

3- Implementar con todas las formas de asociación
PS C:\Programacion Full stack\2do Año\Programación Orientada a objetos\ActividadesPOO2026_HerediaLeandro\Actividad_14_04_26> node turbina.ts
Aeroplano compuesto por: 3 hélice/sAlas Frontales: 2 Alas Posteriore: 3Tren de Aterrizaje compuesto por:  con Retractil fijo, 2 neumáticos, 3 amoriguadores Cubierta compuesta de:  Cubierta de Vuelo,  Cubierta de Tripulación,  Sistema de Emergencia, 4 Tanques de Combustible, 4 Puertas de Salida.
Piloto: Carlos
Aeropuerto: Aeropuerto Internacional - Piloto: Carlos

5. Diferencia en tiempo de ejecución entre Composición y Agregación
-Composición
Mayor dependencia entre objetos
Se crean y destruyen juntos
Menor flexibilidad
Más control interno
Generalmente más eficiente en acceso

-Agregación
Menor dependencia
Los objetos pueden existir por separado
Mayor flexibilidad
Puede requerir más validaciones
Puede consumir un poco más de control en ejecución