// importando todas as estruturas de dados validados:

const {BinarySearchTree} = require('./SimuladorBuscaBST.js');
const {Grafo} = require('./Grafo.js');
const {EventLoopSimulator} = require('./SimuladorLoop.js');

// Demonstração dos conceitos integrados
const bst = new BinarySearchTree();
bst.inserir(50);
bst.inserir(20);
bst.inserir(80);
console.log('Prioridades ordenadas:', bst.emOrdem());

const grafo = new Grafo();
grafo.adicionarAresta('ImpA', 'ImpB');
grafo.adicionarAresta('ImpB', 'ImpC');
console.log('Caminho A->C:', grafo.existeCaminhoBFS('ImpA', 'ImpC'));

const loop = new EventLoopSimulator();
loop.callStack.push('FuncaoPrincipal');
loop.microTaskQueue.push('PromiseResolta');
loop.taskQueue.push('SetTimeoutCallback');
loop.executar();