interface Observer {
  update: (temperatureerature: number) => void;
}

interface Subject {
  suscribe: (observer: Observer) => void;
  unsuscribe: (observer: Observer) => void;
  notify: () => void;
}

class WeatherStation implements Subject {
  private observers: Observer[] = [];
  private temperature: number = 0;

  suscribe(observer: Observer) {
    this.observers.push(observer);
  }
  unsuscribe(rmvObserver: Observer) {
    this.observers = this.observers.filter(
      (observer) => observer !== rmvObserver
    );
  }
  notify() {
    this.observers.forEach((observer) => observer.update(this.temperature));
  }
  setTemperature(temperature: number) {
    this.temperature = temperature;
    this.notify();
  }
}

class WeatherDisplay implements Observer {
  private temperature: number = 0;
  private name: string;

  constructor(name: string) {
    this.name = name;
  }
  update(temperature: number) {
    this.temperature = temperature;
    console.log(
      `${this.name} - New temperature received: ${this.temperature} C`
    );
  }
}

const subject = new WeatherStation();

const observer1 = new WeatherDisplay("Display 1");
const observer2 = new WeatherDisplay("Display 2");
const observer3 = new WeatherDisplay("Display 3");

subject.suscribe(observer1);
subject.suscribe(observer2);
subject.suscribe(observer3);

subject.setTemperature(25);
subject.unsuscribe(observer1);

subject.setTemperature(10);
