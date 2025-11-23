import Computador from "./classes/Computador";
import ComputadorDI from "./classes/ComputadorDI";
import { CPU, DiscoDuro, RAM, TarjetaMadre } from "./classes/dependencies";

const computador = new Computador().get();
const computador2 = new ComputadorDI(
  new TarjetaMadre("ASUSs"),
  new CPU("ryzen 9"),
  new RAM(32),
  new DiscoDuro(1024)
).get();

console.log(computador);
console.log(computador2);
