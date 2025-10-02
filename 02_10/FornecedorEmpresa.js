import Fornecedor from "./Fornecedor.js";

class FornecedorEmpresa extends Fornecedor{
    constructor(nome="sem nome", fone="(11)11111111", ie="", cnpj="0000000000"){
        super (nome,fone)
        this.ie=ie
        this.cnpj=cnpj
    }

    setIe(ie){
        this.ie=ie
    }

    setCnpj(cnpj){
        this.cnpj=cnpj
    }

    getIe(){
        return this.ie
    }

    getCnpj(){
        return this.cnpj
    }

    fornecedorEmpresaDetalhes(){
        return`nome: ${this.nome}, telefone:${this.fone}, Ie: ${this.ie}, Cnpj: ${this.cnpj}`
    }

}
export default FornecedorEmpresa;