class Fornecedor {
    #nome
    #fone

    constructor(nome = "Sem nome", fone = "(00) 1123567") {
        this.#nome = nome
        this.#fone = fone
    }

    setNome(nome) {
        this.#nome = nome
    }

    setFone(fone) {
        this.#fone = fone
    }

    getNome() {
        return this.#nome
    }

    getFone() {
        return this.#fone
    }

    fornecedorDetalhes() {
        return `nome: ${this.#nome}, telefone:${this.#fone}`
    }



}
export default Fornecedor;