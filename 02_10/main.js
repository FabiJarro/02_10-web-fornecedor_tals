import Fornecedor from "./Fornecedor.js";
import FornecedorPessoa from "./FornecedorPessoa.js";
import FornecedorEmpresa from "./FornecedorEmpresa.js";




const fornecedor= new Fornecedor("Maria", "(11)99341-2345")
console.log("Detalhes fornecedor")
console.log(fornecedor.fornecedorDetalhes(), "\n")

const fornecedorPessoa= new FornecedorPessoa("Pedro", "(11)99340-5678", "12345678999", "222.222.222-09")
console.log("Detalhes fornecedor pessoa")
console.log(fornecedorPessoa.fornecedorPessoaDetalhes(), "\n")

const fornecedorEmpresa= new FornecedorEmpresa("Isa", "(11)99760-4356", "12345678999", "1234567", "123" )
console.log("Detalhes fornecedor empresa")
console.log(fornecedorEmpresa.fornecedorEmpresaDetalhes())

