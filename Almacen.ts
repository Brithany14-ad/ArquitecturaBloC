export class Almacen {
    obtenerIngredientes(receta: string): string[] {
        return receta === "Ensalada" ? ["Lechuga", "Tomate"] : ["Pasta", "Salsa"];
    }
}