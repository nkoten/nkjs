/** >>> Class.js <<<
 * SISTEMA COMPLETO DE CLASSES EM JAVASCRIPT
 * 
 * Este arquivo unifica todos os conceitos essenciais de Orientação a Objetos no JS:
 * Constructor, Herança (extends/super), Métodos, Static, Getters/Setters e Render.
 */

// 1. CLASSE PAI (BASE)
// Serve como molde geral para outras classes mais específicas.
class EntidadeComponente {
  // O constructor inicializa as propriedades do objeto quando usamos "new"
  constructor(id, nome) {
    this.id = id;
    this.nome = nome;
    this._status = "ativo"; // O "_" é uma convenção para indicar propriedade privada/interna
  }

  // Métodos são as ações que as instâncias (objetos) podem executar
  logarCriacao() {
    console.log(`[LOG] Entidade '${this.nome}' (ID: ${this.id}) foi instanciada.`);
  }

  // O método render aqui simula o padrão de bibliotecas visuais (como React)
  // Ele retorna a representação estrutural/visual do objeto
  render() {
    return `<div id="${this.id}">${this.nome}</div>`;
  }
}

// 2. CLASSE FILHA (HERANÇA)
// Utiliza "extends" para herdar propriedades e métodos da classe pai
class CardUsuario extends EntidadeComponente {
  constructor(id, nome, cargo, salarioInicial) {
    // O "super()" chama o construtor da classe pai. 
    // Obrigatório ser chamado antes de usar o "this" na classe filha.
    super(id, nome); 
    
    // Propriedades exclusivas da classe filha
    this.cargo = cargo;
    this._salario = salarioInicial; 
  }

  // 3. GETTERS E SETTERS (get / set)
  // Interceptam o acesso às propriedades para aplicar regras ou formatações
  get salario Formatado() {
    return `R$ ${this._salario.toFixed(2)}`;
  }

  set atualizarSalario(novoSalario) {
    if (novoSalario > this._salario) {
      this._salario = novoSalario;
      console.log(`[SUCESSO] Salário de ${this.nome} atualizado para ${this.salarioFormatado}`);
    } else {
      console.log(`[ERRO] O novo salário deve ser maior que o atual.`);
    }
  }

  // 4. POLIMORFISMO / SOBRESCRITA DE MÉTODO
  // Podemos recriar o método render() para se adaptar à realidade desta classe filha
  render() {
    return `
      <div class="card-usuario" id="user-${this.id}">
        <h3>${this.nome}</h3>
        <p>Cargo: ${this.cargo}</p>
        <p>Status: ${this._status}</p>
        <span>Salário: ${this.salarioFormatado}</span>
      </div>
    `;
  }

  // 5. MÉTODO ESTÁTICO (static)
  // Pertence à classe em si, e não aos objetos criados por ela.
  // Não tem acesso ao "this" das propriedades da instância.
  static gerarIdAleatorio() {
    return Math.floor(Math.random() * 10000);
  }
}

// ==========================================
// EXECUÇÃO E TESTES DO CÓDIGO
// ==========================================

console.log("--- Testando Método Estático ---");
// Chamamos o método static direto da Classe, sem usar "new"
const novoId = CardUsuario.gerarIdAleatorio();
console.log(`ID Gerado estaticamente: ${novoId}\n`);


console.log("--- Criando Instância (new) e Construtor ---");
// Criando o objeto do usuário Lucas
const funcionario = new CardUsuario(novoId, "Lucas Sampaio", "Desenvolvedor Full Stack", 5000);
// Executando método herdado da classe pai
funcionario.logarCriacao(); 


console.log("\n--- Testando Getters e Setters ---");
// Acessando o Getter (repare que não usa parênteses como uma função comum)
console.log(`Salário Inicial: ${funcionario.salarioFormatado}`);

// Tentando um valor inválido no Setter
funcionario.atualizarSalario = 4000; 

// Atualizando com um valor válido no Setter
funcionario.atualizarSalario = 6000;


console.log("\n--- Testando o Método Render ---");
// Executando o método render modificado da classe filha
const htmlDoCard = funcionario.render();
console.log("HTML Renderizado:");
console.log(htmlDoCard);

