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


`
/**
  * --- tabuada
  */
const generateTabuada = ( limite = 10) => 
  [ ...Array( limite ).keys().map( i => i + 1)];

const 

function tabuada() {
  const numeros = [ ...Array(10).keys() ].map(i => i + 1);
  const calc = multiplicador => numeros.map( multiplicando => ({
    res: multiplicador * multiplicando,
    multiplicando,
    multiplicador,
  }) );
  numeros.map( n => {
    const data = calc( n );
    data.forEach( d => console.log(`${d.multiplicador} * ${d.multiplicando}: ${d.res}`))
  } );
}
// tabuada();

const gerarTabuada = (limite = 10) =>
  ([ ...Array(limite).keys().map(i => i + 1)]);
  // Array.from({ length: limite }, (_, i) => i + 1);

const imprimirTabuada = (limite = 10) => {
  for (const multiplicador of gerarTabuada(limite)) {
    for (const multiplicando of gerarTabuada(limite)) {
      console.log(`${multiplicador} * ${multiplicando} = ${multiplicador * multiplicando}`);
    }
  }
};

imprimirTabuada();
`
