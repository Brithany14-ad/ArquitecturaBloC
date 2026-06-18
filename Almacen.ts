
export class Almacen {
    public obtenerPreparacion(receta: string): string {
    
        if (receta === "Espagueti") {
            return "Pasta, carne, queso, salsa ";
        }
        return "Pasta";
    }
}
