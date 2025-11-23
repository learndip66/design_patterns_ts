import { CPU, DiscoDuro, RAM, TarjetaMadre } from "./dependencies";
class Computador {
  tarjetaMadre: TarjetaMadre;
  cpu: CPU;
  ram: RAM;
  discoDuro: DiscoDuro;

  constructor() {
    this.tarjetaMadre = new TarjetaMadre("ASUS");
    this.cpu = new CPU("Intel i7");
    this.ram = new RAM(8);
    this.discoDuro = new DiscoDuro(256);
  }

  get() {
    return {
      tarjetaMadre: this.tarjetaMadre.get(),
      cpu: this.cpu.get(),
      ram: this.ram.get(),
      discoDuro: this.discoDuro.get(),
    };
  }
}

export default Computador;
