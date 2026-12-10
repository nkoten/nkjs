/* >>> class.js <<<
 * */
const _ = (...args) => console.log(...args);

class Classe {
  id = 'BR_0';
  secret = `oi`;

  constructor({ name, type }) {
    this.name = name;
    this.type = type;
    this.id = this.id + 'io';
  }

  get() {
    _(this.secret);
  }

  getID() {
    _(this.id);
  }

  static estat() {
    _("metodo estatico");
  }

  render() {
    _(
      `\n>>> Classe <<<\nnome: ${this.name};\ntipo: ${this.type};\nID: ${this.id}\nmessage: ${this.secret}\n--- --- ---`,
    );
  }
}

const classe = new Classe({ name: 'nome', type: 'tipo' });

classe.get();
classe.getID();
classe.render();

Classe.estat();
