// 4  - Implementar a classe EventLoopSimulator contendo as estruturas callStack, microtaskQueue e taskQueue. (x)

class EventLoopSimulator {
    constructor() {
        this.callStack = [];
        this.microTaskQueue = [];
        this.taskQueue = [];
    }

// 5 - Criar o método de execução no EventLoopSimulator que desempilha a callStack e garante que toda a microtaskQueue seja esvaziada antes de processar o próximo item da taskQueue. ()
executar() {
    while (this.callStack.lenght > 0) {
        console.log('Executando stack:', this.callStack.pop());
    }
    while (this.microTaskQueue.lenght > 0) {
        console.log('Executando prioritaria:', this.microTaskQueue.shift());
    }
    if (this.taskQueue.lenght > 0) {
    console.log('Task normal:', this.taskQueue.shift());
    }
}

}

module.exports = {
    EventLoopSimulator
};
