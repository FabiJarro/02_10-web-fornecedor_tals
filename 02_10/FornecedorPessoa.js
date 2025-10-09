import Fornecedor from "./Fornecedor.js";

class FornecedorPessoa extends Fornecedor{
    #cpf
    #rg

    constructor(nome="sem nome", fone="(11)11111111",rg="00000000000", cpf="000.000.000-00"){
        super (nome,fone)
        this.#rg=rg
        this.#cpf=cpf
    }

    setRg(rg){
        this.#rg=rg
    }

    setCpf(cpf){
        this.#cpf=cpf
    }

    getRg(){
        return this.#rg
    }

    getCpf(){
        return this.#cpf
    }

    fornecedorPessoaDetalhes(){
        return`nome: ${this.getNome()}, telefone:${this.getFone()}, Rg: ${this.#rg}, Cpf: ${this.#cpf}`
    }
    
}

export default FornecedorPessoa;