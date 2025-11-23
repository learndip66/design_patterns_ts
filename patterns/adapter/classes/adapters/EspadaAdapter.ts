import Espada from "../Espada";
import { Arma } from "../../types";

class EspadaAdapter implements Arma {
  private espada: Espada;

  constructor(espada: Espada) {
    this.espada = espada;
  }

  usar(): void {
    this.espada.cortar();
  }
}

export default EspadaAdapter;
