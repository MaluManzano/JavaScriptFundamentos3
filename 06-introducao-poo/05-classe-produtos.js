class Produto{
    constructor (nome,preco){
        this.nome = nome;
        this.preco = preco;
    }
    aplicardesconto(percentual){
this.preco = this.preco - (this.preco *(percentual/ 100));
//this.preco = this.preco - (this.preco *(percentual/ 100));
        }
        valorAPagar(){
        
            console.log(`Valor a pagar = R${this.preco.toFixed(2)}`)
        }
    }
    const produto = new Produto ("Mouse",100);
     produto.valorAPagar();
    produto.aplicardesconto(10);
    console.log(produto)
   