/* >>> construct.js <<<
 * */
const _ = (...args) => console.log(...args);

const Make = function ({ name, password }) {
  this.name = name;
  this.password = password;
};

const Céo = new Make({ name: 'Céo', password: '13' });

_(`Nome: ${Céo.name}\nSenha: ${Céo.password}`);

// ---
function Pessoa(nome, idade) {
  this.nome = nome;
  this.idade = idade;
}

Pessoa.prototype.apresentar = function () {
  return `Oi, sou ${this.nome} e tenho ${this.idade} anos.`;
};

const p1 = new Pessoa('Ana', 25);

const Vampiro = new Pessoa('Céo', 42);

_(Vampiro.apresentar());

// ---
class ContaBancaria {
  // Campo privado (só acessível dentro da classe)
  #saldo = 0;

  // Executado automaticamente ao usar "new"
  constructor(titular, saldoInicial = 0) {
    this.titular = titular;
    this.#saldo = saldoInicial;
  }

  // Método de instância (vai automaticamente para o prototype)
  depositar(valor) {
    if (valor <= 0) return;
    this.#saldo += valor;
  }

  // Getter para ler o saldo como uma propriedade
  get saldo() {
    return this.#saldo;
  }

  // Método estático (chamado na classe, não na instância)
  static criarContaGratuita(titular) {
    return new ContaBancaria(titular, 0);
  }
}

// Uso na prática
const conta = new ContaBancaria('Carlos', 100);
conta.depositar(50);
console.log(conta.saldo); // 150

const contaNova = ContaBancaria.criarContaGratuita('Mariana');
