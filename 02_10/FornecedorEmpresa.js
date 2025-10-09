import Fornecedor from "./Fornecedor.js";

class FornecedorEmpresa extends Fornecedor{

    #cnpj
    #ie 

    constructor(nome="sem nome", fone="(11)11111111", ie="", cnpj="0000000000"){
        super (nome,fone)
        this.#ie=ie
        this.#cnpj=cnpj
    }

    setIe(ie){
        this.#ie=ie
    }

    setCnpj(cnpj){
        this.#cnpj=cnpj
    }

    getIe(){
        return this.#ie
    }

    getCnpj(){
        return this.#cnpj
    }

    fornecedorEmpresaDetalhes(){
        return`nome: ${this.getNome()}, telefone:${this.getFone()}, Ie: ${this.#ie}, Cnpj: ${this.#cnpj}`
    }

}
export default FornecedorEmpresa;