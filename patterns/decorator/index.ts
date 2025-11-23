interface Notificador {
  enviar(mensaje: string): void;
}

class NotificadorEmail implements Notificador {
  enviar(mensaje: string): void {
    console.log(`Enviando email: ${mensaje}`);
  }
}

class NotificadorDecorador implements Notificador {
  protected wrappee: Notificador;

  constructor(notificador: Notificador) {
    this.wrappee = notificador;
  }

  enviar(mensaje: string): void {
    this.wrappee.enviar(mensaje);
  }
}

class NotificadorSMS extends NotificadorDecorador {
  enviar(mensaje: string): void {
    super.enviar(mensaje);
    console.log(`Enviando SMS: ${mensaje}`);
  }
}

class NotificadorSlack extends NotificadorDecorador {
  enviar(mensaje: string): void {
    super.enviar(mensaje);
    console.log(`Enviando mensaje por Slack: ${mensaje}`);
  }
}

const email = new NotificadorEmail();
const emailYSMS = new NotificadorSMS(email);
const emailSMSYSlack = new NotificadorSlack(emailYSMS);

emailSMSYSlack.enviar("¡Hola! Has recibido una notificación.");
