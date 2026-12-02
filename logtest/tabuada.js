/**
 * --- [ tabuada ] ---
 *  */
const gerarConjunto = (numeroInicial = 1, limite = 10) => [
  ...Array(limite)
    .keys()
    .map((i) => i + 1),
];

const gerarTabuada = () => {};

const log = (...args) => console.log('=== === ===', ...args);

log(typeof gerarConjunto());
