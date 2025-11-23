import Mazo from "../Mazo";
import { Arma } from "../../types";

class MazoAdapter implements Arma {
  private mazo: Mazo;

  constructor(mazo: Mazo) {
    this.mazo = mazo;
  }

  usar(): void {
    this.mazo.aplaster();
  }
}

export default MazoAdapter;
