import Mazo from "./classes/Mazo";
import Espada from "./classes/Espada";
import Paladin from "./classes/Paladin";
import MazoAdapter from "./classes/adapters/MazoAdapter";
import EspadaAdapter from "./classes/adapters/EspadaAdapter";

const paladin = new Paladin();

const espada = new Espada();
const espadaAdapter = new EspadaAdapter(espada);

const mazo = new Mazo();
const mazoAdapter = new MazoAdapter(mazo);

paladin.atacar(espadaAdapter);
paladin.atacar(mazoAdapter);
