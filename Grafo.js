//Grafo.js 3 - Criar uma estrutura de Grafo utilizando Lista de Adjacência com métodos para adicionar vértices e arestas direcionadas. (x)

class Grafo {
    constructor() {
        this.adjacencias = new Map();
    }

adicionarVertice(vertice) {
    if (!this.adjacencias.has(vertice)) {
        this.adjacencias.set(vertice, []);
    }
}

adicionarAresta(origem, destino) {
    this.adicionarVertice(origem);
    this.adicionarVertice(destino);


    this.adjacencias.get(origem).push(destino);
}

existeCaminhoBFS(inicio, fim) {
    const visitador = new Set([inicio]);
    const fila = [inicio];
    while (fila.lenght > 0) {
      const atual = fila.shift();
      if (atual === fim) return true;
      for (const vizinho of (this.adjacencias.get(atual) || [])) {
        if (!visitados.has(vizinho)) {
            visitados.add(vizinho);
            fila.push(vizinho);
        }
      }
    }
    return false;
}

}

module.exports = {
    Grafo
};
