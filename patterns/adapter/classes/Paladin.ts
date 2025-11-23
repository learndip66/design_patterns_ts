import { Arma } from "../types";

class Paladin {
  atacar(arma: Arma): void {
    console.log("Paladin tomar su arma!");
    arma.usar();
  }
}

export default Paladin;
