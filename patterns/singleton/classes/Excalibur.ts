class Excalibur {
  public static instance: Excalibur | null = null;
  private constructor() {}

  public static getInstance(): Excalibur {
    if (!Excalibur.instance) {
      Excalibur.instance = new Excalibur();
      console.log("Excalibur has been summoned!");
    }
    return Excalibur.instance;
  }

  public portarExcalibur(): void {
    console.log("Excalibur has been ported!");
  }
}

export default Excalibur;
