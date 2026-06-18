# Patrón de Arquitectura: BLoC

**Nombre:** Mendoza Arteaga Brithany Milena
**Curso:** Tecnologías de la Información "B"
**Asignatura:** Programación Orientada a Objetos
**Docente:** Edgardo Panchana

---

## Tabla de contenidos

1. [¿Qué es el patrón BLoC?](#qué-es-el-patrón-bloc)
2. [Filosofía y principios fundamentales](#filosofía-y-principios-fundamentales)
3. [Diagrama de flujo (unidireccional)](#diagrama-de-flujo-unidireccional)
4. [Arquitectura por capas](#arquitectura-por-capas)
5. [Scaffolding: estructura de carpetas](#scaffolding-estructura-de-carpetas)
6. [¿Qué problemas resuelve?](#qué-problemas-resuelve)
7. [Analogía: la cocina mágica de BLoC](#analogía-la-cocina-mágica-de-bloc)
8. [Implementación en este proyecto](#implementación-en-este-proyecto)
9. [Flujo de ejecución paso a paso](#flujo-de-ejecución-paso-a-paso)
10. [Cómo ejecutar el proyecto](#cómo-ejecutar-el-proyecto)
11. [Posibles mejoras](#posibles-mejoras)

---

## ¿Qué es el patrón BLoC?

**BLoC** significa **Business Logic Component** (Componente de Lógica de Negocio). Es un patrón de arquitectura que permite gestionar el estado de una aplicación separando la lógica de negocio de la capa de presentación.

Establece una separación clara entre lo que el usuario ve y cómo se procesan los datos internamente: la interfaz de usuario (UI) no conoce los detalles de los cálculos ni el origen de los datos. Su única responsabilidad es enviar eventos y reaccionar a los estados que recibe.

## Filosofía y principios fundamentales

| Principio | Descripción |
|---|---|
| **Separación de responsabilidades** | La UI no sabe cómo se calculan ni de dónde provienen los datos. Cada capa tiene una responsabilidad única y bien definida. |
| **Testabilidad** | La lógica de negocio puede probarse de forma unitaria sin necesidad de un navegador ni interfaz gráfica. Esto produce pruebas más rápidas y confiables. |
| **Independencia** | El código resulta más fácil de mantener y escalar. Los módulos son independientes entre sí, lo que facilita el trabajo en equipo y la evolución del proyecto. |

## Diagrama de flujo (unidireccional)

El flujo de datos en BLoC es **unidireccional y reactivo**: la UI nunca modifica el estado directamente, siempre pasa por el BLoC.

```
            ┌────────────────────┐
            │      Vista / UI     │
            │  Genera EVENTOS al  │
            │  reaccionar a las   │
            │ acciones del usuario│
            └─────────┬───────────┘
                       │ Eventos
                       ▼
            ┌────────────────────┐
            │   BLoC Component    │
            │  Núcleo de la       │
            │  arquitectura.      │
            │  Recibe eventos,    │
            │  aplica la lógica   │
            │  de negocio y emite │
            │  nuevos ESTADOS     │
            └─────────┬───────────┘
                       │ Solicita / Retorna datos
                       ▼
            ┌────────────────────┐
            │   Servicios / API   │
            │  Repositorios,      │
            │  servicios externos │
            │  o APIs que         │
            │  obtienen/persisten │
            │  datos              │
            └─────────┬───────────┘
                       │
                       ▼
            ┌────────────────────┐
            │   Estados (States)  │
            │  El BLoC emite el   │
            │  estado de vuelta a │
            │  la UI: cargando,   │
            │  éxito, error, etc. │
            └─────────┬───────────┘
                       │
                       ▼
              UI se reconstruye
              reactivamente
```

- **Vista / UI:** genera eventos ante las acciones del usuario (clics, inputs, navegación) y los envía al BLoC Component para su procesamiento.
- **BLoC Component:** núcleo de la arquitectura. Recibe eventos, aplica la lógica de negocio y emite nuevos estados hacia la UI de forma reactiva y predecible.
- **Servicios / API:** el BLoC interactúa con repositorios, servicios externos y APIs para obtener o persistir datos, manteniendo la UI completamente aislada de esta capa.
- **Estados (States):** el BLoC emite estados de vuelta a la Vista/UI. La UI se reconstruye reactivamente según el estado recibido: cargando, éxito, error u otro.

## Arquitectura por capas

```
┌──────────────────────────────────────────┐
│            Capa de Presentación           │
│   ┌────────────────────────────────┐     │
│   │       Interfaz de Usuario       │     │
│   └────────────────────────────────┘     │
└─────────────────┬──────────────────▲──────┘
        Envía Eventos │      │ Emite Estados
┌─────────────────▼──────────────────┴──────┐
│                Capa BLoC                   │
│   ┌────────────────────────────────┐     │
│   │     Business Logic Component    │     │
│   └────────────────────────────────┘     │
└─────────────────┬──────────────────▲──────┘
       Solicita Datos │      │ Retorna Datos
┌─────────────────▼──────────────────┴──────┐
│            Capa de Datos/Dominio           │
│   ┌────────────────────────────────┐     │
│   │       Repositorio/Servicios     │     │
│   └────────────────────────────────┘     │
└──────────────────────────────────────────┘
```

- **Capa de Presentación (UI):** es la interfaz que interactúa con el usuario; su única responsabilidad es enviar eventos al BLoC y escuchar los cambios de estado.
- **Capa BLoC:** actúa como el "cerebro" central. Recibe eventos, procesa la lógica necesaria (a menudo consultando datos) y emite un nuevo estado para que la UI se actualice.
- **Capa de Datos:** es la responsable de comunicarse con fuentes externas o bases de datos, manteniendo esta lógica separada de la interfaz.
- **Unidireccionalidad:** el flujo es claro y predecible: la UI no habla con los datos directamente, siempre debe pasar por el BLoC, lo que garantiza la separación de responsabilidades y mejora la mantenibilidad del proyecto.

## Scaffolding: estructura de carpetas

Estructura de carpetas recomendada para proyectos BLoC:

```
/src
  /bloc          ← Lógica de negocio
  /models        ← Clases y objetos
  /repositories  ← Acceso a datos
  /ui            ← Vistas y componentes
  app.ts         ← Punto de entrada
```

Esta organización garantiza una separación clara de responsabilidades. Cada capa es independiente, lo que facilita el mantenimiento, la escalabilidad y las pruebas unitarias del proyecto.

## ¿Qué problemas resuelve?

BLoC ayuda a evitar problemas comunes en el desarrollo de software, promoviendo una arquitectura limpia, mantenible y escalable. Adoptar BLoC transforma proyectos caóticos en sistemas predecibles, donde la lógica y la presentación evolucionan de forma independiente y controlada.

| Problema que resuelve | Detalle |
|---|---|
| **Código espagueti** | Evita mezclar llamadas a APIs y lógica de negocio dentro de los componentes visuales. Cada capa tiene una responsabilidad clara y bien delimitada. |
| **Escalabilidad** | Permite que varios desarrolladores trabajen en la lógica y la UI de forma paralela e independiente, acelerando el desarrollo del proyecto. |
| **Consistencia** | El estado de la aplicación se vuelve predecible y fácil de controlar, reduciendo errores inesperados y facilitando el debugging. |

## Analogía: la cocina mágica de BLoC

Una forma creativa de explicar cómo BLoC separa la lógica de la presentación es usando el ejemplo de una cocina.

**Objetivo:** comprender BLoC de forma intuitiva mediante analogías con la organización de una cocina profesional.

### El problema: el código espagueti

Imagina una cocina donde todo está revuelto: los ingredientes por todos lados, las ollas sucias y nadie sabe dónde está nada. ¡Es un caos! No encontramos nada y todo se quema.

- **La analogía:** cuando mezclamos la lógica de negocio con la interfaz de usuario, nuestro código se convierte en espagueti: todo enredado, difícil de entender y casi imposible de arreglar.
- **En el código:** llamadas a APIs dentro de los botones, lógica de validación en los widgets, estados que cambian sin control. Todo junto y revuelto.
- **La solución:** necesitamos un Chef que organice nuestra cocina: separar ingredientes, utensilios y recetas. Eso es exactamente lo que hace BLoC.

### Llega el Chef BLoC

El héroe que organiza nuestra cocina. BLoC es el chef que recibe los pedidos, los procesa y entrega platos perfectos cada vez. Con BLoC, cada ingrediente tiene su lugar, cada receta su proceso, y cada plato sale consistente y a tiempo.

| Concepto BLoC | En la analogía de la cocina |
|---|---|
| **Eventos** | Los pedidos de los clientes. Son las acciones que el usuario realiza en la interfaz: tocar un botón, escribir texto, etc. |
| **BLoC (el Chef)** | Recibe el pedido, lo procesa con la lógica de negocio y prepara la respuesta. Nunca interactúa directamente con el cliente. |
| **Estados** | El plato terminado que se entrega al cliente. Es la nueva información que la UI muestra después de que BLoC procesó el evento. |

## Implementación en este proyecto

Este proyecto en TypeScript es una versión simplificada y didáctica de BLoC que sigue exactamente la analogía de la cocina. Así se mapea cada archivo a la arquitectura:

| Archivo | Rol en BLoC | Rol en la analogía |
|---|---|---|
| `App.ts` | Capa de Presentación / Cliente que dispara el evento | El cliente que hace el pedido |
| `Chef_bloc.ts` | **BLoC Component** (lógica de negocio) | El Chef que cocina |
| `Almacen.ts` | Capa de Datos / Repositorio | La despensa/almacén de ingredientes |
| `Plato.ts` | Estado (State) | El plato terminado que se entrega |

### `Plato.ts` — el Estado

Representa el **estado** final que el BLoC emite. Es un objeto simple e inmutable que la UI recibe y muestra.

```typescript
export class Plato {
    constructor(public nombre: string, public ingredientes: string[]) {}
}
```

### `Almacen.ts` — la capa de Datos

Es el **repositorio**. Su única responsabilidad es saber qué ingredientes corresponden a cada receta, sin saber nada sobre cómo se cocina ni quién lo pide. Es la "despensa" desacoplada del Chef.

```typescript
export class Almacen {
    obtenerIngredientes(receta: string): string[] {
        return receta === "Ensalada" ? ["Lechuga", "Tomate"] : ["Pasta", "Salsa"];
    }
}
```

### `Chef_bloc.ts` — el BLoC Component

Este es el **corazón de la arquitectura**, el "Chef". Recibe el evento (`receta`), solicita los datos al Almacén (capa de datos), aplica la lógica de negocio y emite un nuevo estado (`Plato`).

```typescript
import { Plato } from './Plato.js';
import { Almacen } from './Almacen.js';

export class ChefBloc {
    private almacen = new Almacen();

    public cocinar(receta: string): Plato {
        const ingredientes = this.almacen.obtenerIngredientes(receta);
        return new Plato(receta, ingredientes);
    }
}
```

Nota cómo el `ChefBloc` nunca conoce a `App.ts` (el cliente): solo recibe un evento (`receta: string`) y devuelve un estado (`Plato`). Esa es la unidireccionalidad del patrón.

### `App.ts` — la capa de Presentación

Simula la UI/cliente. Dispara el "evento" (pide una receta) y consume el "estado" (el plato resultante) sin saber nada sobre cómo se obtuvieron los ingredientes.

```typescript
import { ChefBloc } from './Chef_bloc.js';

console.log("--- INICIANDO EXPOSICIÓN ---");

const chef = new ChefBloc();
const miPlato = chef.cocinar("Ensalada");

// Esto debe mostrar algo en pantalla
console.log("¡ÉXITO! El BLoC ha procesado el plato:");
console.log(miPlato);

console.log("--- FIN DEL FLUJO ---");
```

## Flujo de ejecución paso a paso

Siguiendo la llamada `chef.cocinar("Ensalada")`, el flujo unidireccional se ve así:

1. **Evento:** `App.ts` (la UI/cliente) genera el evento llamando a `chef.cocinar("Ensalada")`. Es el "pedido del cliente".
2. **BLoC procesa:** `ChefBloc.cocinar()` recibe la receta y, en lugar de inventar los ingredientes él mismo, **solicita los datos** a la capa de datos: `this.almacen.obtenerIngredientes("Ensalada")`.
3. **Capa de datos responde:** `Almacen.obtenerIngredientes()` retorna `["Lechuga", "Tomate"]` porque la receta es `"Ensalada"`.
4. **BLoC emite el estado:** `ChefBloc` construye y retorna un nuevo `Plato("Ensalada", ["Lechuga", "Tomate"])`. Este objeto es el **estado**.
5. **UI reacciona:** `App.ts` recibe el `Plato` en `miPlato` y lo muestra por consola — la UI nunca tocó al `Almacen` directamente, todo pasó por el `ChefBloc`.

## Cómo ejecutar el proyecto

```bash
# Instalar TypeScript si no lo tienes
npm install -g typescript

# Compilar los archivos .ts a JavaScript
tsc App.ts Chef_bloc.ts Almacen.ts Plato.ts

# Ejecutar el resultado
node App.js
```

Salida esperada en consola:

```
--- INICIANDO EXPOSICIÓN ---
¡ÉXITO! El BLoC ha procesado el plato:
Plato { nombre: 'Ensalada', ingredientes: [ 'Lechuga', 'Tomate' ] }
--- FIN DEL FLUJO ---
```

## Posibles mejoras

La implementación actual es **síncrona y didáctica**, ideal para entender el concepto, pero un BLoC real en producción suele ser **reactivo**. Algunas mejoras para acercarlo a un BLoC "de verdad":

- Usar **Streams/Observables** (por ejemplo con RxJS) en lugar de un valor de retorno directo, para que `ChefBloc` *emita* estados en el tiempo en lugar de devolverlos de inmediato.
- Definir **clases de Eventos** explícitas (ej. `PedirRecetaEvent`) en lugar de pasar un `string` plano, lo que facilita escalar a más tipos de eventos.
- Definir **clases de Estado** más ricas, como `PlatoCargando`, `PlatoListo(Plato)` y `PlatoError(mensaje)`, para representar también los estados de carga y error mencionados en el diagrama de flujo.
- Mover `Almacen` a una carpeta `/repositories` y `Plato` a `/models`, siguiendo la estructura de carpetas (`scaffolding`) recomendada en la arquitectura.
