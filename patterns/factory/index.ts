interface Forma {
  dibujar(): void;
}

class Triangulo implements Forma {
  dibujar(): void {
    console.log("Dibujando un triángulo");
  }
}

class Circulo implements Forma {
  dibujar(): void {
    console.log("Dibujando un circulo");
  }
}

class Cuadrado implements Forma {
  dibujar(): void {
    console.log("Dibujando un cuadrado");
  }
}

class FormaFactory {
  public obtenerForma(tipo: string): Forma | null {
    switch (tipo.toLowerCase()) {
      case "triangulo":
        return new Triangulo();
      case "circulo":
        return new Circulo();
      case "cuadrado":
        return new Cuadrado();
      default:
        throw new Error("Tipo de forma desconocido");
    }
  }
}

const factory = new FormaFactory();

const forma1 = factory.obtenerForma("triangulo");
forma1?.dibujar();
const forma2 = factory.obtenerForma("circulo");
forma2?.dibujar();
const forma3 = factory.obtenerForma("cuadrado");
forma3?.dibujar();