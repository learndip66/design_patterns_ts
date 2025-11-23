// 1️⃣ Definición del decorador de clase
// Un decorador es una función que se ejecuta **cuando la clase es definida**, no cuando se instancia.
// Recibe como parámetro la clase (la función constructora).
function logClass(target: Function) {
  // Este console.log se ejecuta **inmediatamente** al evaluar la clase
  console.log(`Decorando la clase: ${target.name}`);

  // Opcional: un decorador puede modificar o reemplazar la clase
  // return class extends target { ... };
}

// 2️⃣ Uso del decorador
// El símbolo @ delante de la clase indica que se aplicará el decorador.
// Esto ocurre **antes de cualquier instanciación**.
@logClass
class Persona {
  nombre: string;

  constructor(nombre: string) {
    this.nombre = nombre;
  }
}

// 3️⃣ Instanciación de la clase
// Al crear una instancia, el decorador ya se ejecutó. Por lo tanto, el mensaje ya se mostró en consola.
const p = new Persona("Diego");
console.log(p.nombre); // "Diego"

// ✅ Casos de uso de decoradores
// - Registrar metadata para ORMs (ej. TypeORM: @Entity, @Column)
// - Validaciones automáticas
// - Logging o trazabilidad de clases/métodos
// - Modificar o extender clases de forma dinámica
// - Inyección de dependencias
