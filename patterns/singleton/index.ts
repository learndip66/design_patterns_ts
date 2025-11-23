import Excalibur from './classes/Excalibur'

const espadaReyArthur = Excalibur.getInstance();
const espadaPaladin = Excalibur.getInstance();

console.log(espadaReyArthur === espadaPaladin); // true

espadaReyArthur.portarExcalibur();
espadaPaladin.portarExcalibur();
