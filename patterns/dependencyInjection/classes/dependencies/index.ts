class TarjetaMadre {
  constructor(public name: string) {}

  get() {
    return this.name;
  }
}

class CPU {
  constructor(public name: string) {}

  get() {
    return this.name;
  }
}

class RAM {
  constructor(public size: number) {}

  get() {
    return this.size;
  }
}

class DiscoDuro {
  constructor(public size: number) {}

  get() {
    return this.size;
  }
}

export { TarjetaMadre, CPU, RAM, DiscoDuro };
