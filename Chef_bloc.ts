import { Plato } from './Plato.js';
import { Almacen } from './Almacen.js';

export class ChefBloc {
    private almacen = new Almacen();

    public cocinar(receta: string): Plato {
        const ingredientes = this.almacen.obtenerIngredientes(receta);
        return new Plato(receta, ingredientes);
    }
}