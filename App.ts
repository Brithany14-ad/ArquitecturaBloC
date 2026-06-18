import { ChefBloc } from './Chef_bloc.js';

console.log("--- INICIANDO EXPOSICIÓN ---");

const chef = new ChefBloc();
const miPlato = chef.cocinar("Ensalada");

// Esto debe mostrar algo en pantalla
console.log("¡ÉXITO! El BLoC ha procesado el plato:");
console.log(miPlato); 

console.log("--- FIN DEL FLUJO ---");