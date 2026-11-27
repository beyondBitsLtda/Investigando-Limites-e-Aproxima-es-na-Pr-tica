// Exemplo da Lisa: Gerenciador de Tarefas e Rede de Impressão
class No {
  constructor(valor) {
    this.valor = valor;
    this.esquerdo = null;
    this.direito = null;
  }
}

// 1. Conceito: Árvore Binária de Busca (BST)
class BSTPrioridades {
  constructor() {
    this.raiz = null;
  }
  inserir(valor) {
    const novo = new No(valor);
    if (!this.raiz) { this.raiz = novo; return; }
    let atual = this.raiz;
    while (true) {
      if (valor < atual.valor) {
        if (!atual.esquerdo) { atual.esquerdo = novo; break; }
        atual = atual.esquerdo;
      } else {
        if (!atual.direito) { atual.direito = novo; break; }
        atual = atual.direito;
      }
    }
  }
  // 2. Conceito: Percurso In-order (Ordenado)
  emOrdem(no = this.raiz, res = []) {
    if (no) {
      this.emOrdem(no.esquerdo, res);
      res.push(no.valor);
      this.emOrdem(no.direito, res);
    }
    return res;
  }
}

// 3. Conceito: Grafo por Lista de Adjacência e 4. BFS
class RedeImpressoras {
  constructor() {
    this.adj = new Map();
  }
  addNo(no) { if (!this.adj.has(no)) this.adj.set(no, []); }
  addAresta(origem, destino) {
    this.addNo(origem);
    this.addNo(destino);
    this.adj.get(origem).push(destino);
  }
  existeCaminhoBFS(inicio, fim) {
    const visitados = new Set([inicio]);
    const fila = [inicio];
    while (fila.length > 0) {
      const atual = fila.shift();
      if (atual === fim) return true;
      for (const vizinho of (this.adj.get(atual) || [])) {
        if (!visitados.has(vizinho)) {
          visitados.add(vizinho);
          fila.push(vizinho);
        }
      }
    }
    return false;
  }
}

// 5. Conceito: Simulador de Event Loop
class SimulaLoop {
  constructor() {
    this.callStack = [];
    this.microtaskQueue = [];
    this.taskQueue = [];
  }
  executar() {
    while (this.callStack.length > 0) {
      console.log('Executando stack:', this.callStack.pop());
    }
    while (this.microtaskQueue.length > 0) {
      console.log('Microtask prioritária:', this.microtaskQueue.shift());
    }
    if (this.taskQueue.length > 0) {
      console.log('Task normal:', this.taskQueue.shift());
    }
  }
}

// Demonstração dos conceitos integrados
const bst = new BSTPrioridades();
bst.inserir(50);
bst.inserir(20);
bst.inserir(80);
console.log('Prioridades ordenadas:', bst.emOrdem());

const rede = new RedeImpressoras();
rede.addAresta('ImpA', 'ImpB');
rede.addAresta('ImpB', 'ImpC');
console.log('Caminho A->C:', rede.existeCaminhoBFS('ImpA', 'ImpC'));

const loop = new SimulaLoop();
loop.callStack.push('FuncaoPrincipal');
loop.microtaskQueue.push('PromiseResolta');
loop.taskQueue.push('SetTimeoutCallback');
loop.executar();