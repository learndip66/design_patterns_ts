import { CPU, DiscoDuro, RAM, TarjetaMadre } from "./dependencies";
class ComputadorDI {
  tarjetaMadre: TarjetaMadre;
  cpu: CPU;
  ram: RAM;
  discoDuro: DiscoDuro;

  constructor(
    tarjetaMadre: TarjetaMadre,
    cpu: CPU,
    ram: RAM,
    discoDuro: DiscoDuro
  ) {
    this.tarjetaMadre = tarjetaMadre;
    this.cpu = cpu;
    this.ram = ram;
    this.discoDuro = discoDuro;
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

export default ComputadorDI;
