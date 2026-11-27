// 1 - Implementar a classe BinarySearchTree com métodos para inserção e busca de valores numéricos.(x) */

// Primeiro eu defino a classe do no:

class Node {
    constructor(valor) {
        this.valor = valor;
        this.esquerda = null;
        this.direita = null;
    }
}


class BinarySearchTree {
    constructor() {
        this.raiz = null;
    }


// Criando um método de públicação de inserção

inserir(valor) {
    const novoNo = new Node(valor);
    if (!this.raiz) {
        this.raiz = novoNo;
        return this;
    }
    this._inserirRecursivo(this.raiz, novoNo);
}

// lógica de popular a árvore de forma recursiva:
_inserirRecursivo(atual, novoNo) {
    if (novoNo.valor < atual.valor) {
    if (!atual.esquerda) atual.esquerda = novoNo;
    else this._inserirRecursivo(atual.esquerda, novoNo);
    } else if (novoNo.valor > atual.valor) {
        if (!atual.direita) atual.direita = novoNo;
        else this._inserirRecursivo(atual.direita, novoNo);
}

}


// Método público de busca

buscar(valor) {
    return this._buscarRecursivo(this.raiz, valor);
}

// Pecorre a árvore comparando os valores
_buscarRecursivo(atual, valor) {
    if (!atual) return false;
    if (atual.valor === valor) return true;

    if (valor < atual.valor) {
        return this._buscarRecursivo(atual.esquerda, valor);
    }
    return this._buscarRecursivo(atual.direita, valor);
}

// 2 - Implementar o método de percurso em-ordem (in-order) na BinarySearchTree para retornar os elementos de forma ordenada. (x)


 // Percurso in-order integrado na classe usando as propriedades corretas
  emOrdem(no = this.raiz, resultado = []) {
    if (no === null) return resultado;
    
    // Visita a subárvore esquerda
    this.emOrdem(no.esquerda, resultado);
    
    // Processa o nó atual
    resultado.push(no.valor);
    
    // Visita a subárvore direita
    this.emOrdem(no.direita, resultado);
    
    return resultado;
  }
}

module.exports = {
    BinarySearchTree
};


