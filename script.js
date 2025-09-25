/*
let meuPerfil = {
    nome: "Emanuelle",
    idade: 17,
    cidade: "Jaraguá do Sul"
};

console.log(meuPerfil);


let produto = {
    nome: "Notebook",
    preco: 3500.00,
    emEstoque: true
};

console.log(Produto);


let filme = {
    titulo: "Inception",
    ano: 2010,
    diretor: "Christopher Nolan",
    genero: "Ficção Científica"
};

console.log(filme.titulo);
console.log(filme.diretor);


let cachorro = {
    nome: "Rex",
    especie: "Cachorro",
    idade: 5,
    cor: "Marrom"
};

console.log(cachorro["nome"]);
console.log(cachorro["especie"]);


let contato = { 
nome: "Ana Silva", 
telefone: "98765-4321", 
cidade: "São Paulo" 
}; 
contato.telefone = "12345-6789";
contato.email = "contato@exemplo.com";

console.log(contato);


let lanche = {
    nome: "X-Burguer",
    preco: 15.00,
    ingredientes: {
        ingrediente1: "pão",
        ingrediente2: "hambúrguer",
        ingrediente3: "queijo",
        ingrediente4: "alface" 
    }
}
console.log("O lanche "+lanche.nome+" custa apenas R$"+lanche.preco);
console.log("Contém: "+lanche.ingredientes.ingrediente1+", "+lanche.ingredientes.ingrediente2+", "+lanche.ingredientes.ingrediente3+" e "+lanche.ingredientes.ingrediente4);

lanche.preco = 17.90;
lanche.vegano = false;

console.log(lanche);


let usuario = {
    nome: "Emanuelle",
    endereco: {
        rua: "José Kochella",
        numero: 22,
        cidade: "Jaraguá do Sul"
    }
}
console.log ("O usuário "+usuario.nome+" mora em "+usuario.endereco.cidade+", na Rua "+usuario.endereco.rua);


let aluno = {
    nome: "Jhonathan",
    matricula: {
        numero: 349,
        curso: "Mecânica"
    }
}
aluno.matricula.numero = 435;
console.log(aluno);


let carrinhoDeCompras = {
    id1:{
        produto:{
            nome: "Sabão",
            preco: 3.99
        },
        quantidade: 100
    },

    id2: {
        produto: {
            nome: "Suco em pó",
            preco: 0.89
        }, 
        quantidade: 200
    }
}
console.log("Produto 1: "+carrinhoDeCompras.id1.produto.nome);
console.log("Preço do produto 2: R$"+carrinhoDeCompras.id2.produto.preco);


let loja = {
    nome: "Tech Store",
    categorias: {
        celulares: {
            produto1: { nome: "iPhone 14", preco: 7000 },
            produto2: { nome: "Samsung Galaxy S23", preco: 5000 }
        },
        notebooks: {
            produto1: { nome: "MacBook Air", preco: 9500 },
            produto2: { nome: "Dell XPS 13", preco: 8500 }
        }
    }
};
console.log(loja.categorias.notebooks.produto1.nome);


let frutas = ["Maçã", "Banana"];
let maisFrutas = ["Laranja", "Uva"];

let todasAsFrutas = [...frutas, ...maisFrutas];
console.log(todasAsFrutas);


let configuracoes = {
    propriedades: {
        tema: "dark",
        idioma: "pt-br"
    }
}
let novasConfiguracoes = {
    propriedades:{
        ...configuracoes.propriedades
    }
}

novasConfiguracoes.propriedades.tema = "light";

console.log(configuracoes);
console.log(novasConfiguracoes);


let dadosPessoais = {
    nome: "Emanuelle",
    idade: 17
};
let dadosProfissionais = {
    cargo: "Desenvolvedora de sistemas",
    empresa: "WEG"
};
let funcionarioCompleto = {...dadosPessoais, ...dadosProfissionais};
console.log(funcionarioCompleto);


function mostrarNumeros (a, b, c){
    console.log(a);
    console.log(b);
    console.log(c);
}
let meusNumeros = [10, 20, 30];
mostrarNumeros (...meusNumeros);


let veiculo = {
    rodas: 4
};
let carro = Object.create(veiculo);
carro.marca = "Ford";
console.log(carro.marca);
console.log(veiculo.rodas);


function Produto (nome, preco){
    this.nome = nome;
    this.preco = preco;
};
Produto.prototype.descrever = function(){
    console.log(this.nome + " custa R$" + this.preco);
};
let livro = new Produto ("O senhor dos anéis", 80);
livro.descrever();


function Guerreiro (nome, propriedade){
    this.nome = nome;
    this.propriedade = 100;
}
Guerreiro.prototype.atacar = function (){
    console.log(this.nome+ " está atacando!");
}

let Guerreiro1 = new Guerreiro ("Arthur");
let Guerreiro2 = new Guerreiro ("Lancelot");

Guerreiro1.atacar();
Guerreiro2.atacar();



let pessoa = {
    nome: "Emanuelle",
    anoNascimento: 2008
};
function apresentar(){
    let idade = 2025 - this.anoNascimento;
    return "Olá, meu nome é "+this.nome+" e eu tenho "+idade+" anos."
}
pessoa.apresentar = apresentar;
console.log(pessoa.apresentar());


let carro = {
marca: "Honda",
modelo: "Civic",
ano: 2022
};
for (let atributo in carro){
    console.log(atributo+": "+carro[atributo]);
}


let livro = {
    titulo: "1984",
    autor: "George Orwell",
    paginas: 328
};
console.log(Object.keys(livro));
console.log(Object.values(livro));
console.log(Object.entries(livro));


let configuracoes = {
    status: "ativo"
};
Object.freeze(configuracoes);
configuracoes.status = "Inativo";
configuracoes.versao = 1.0;
console.log(configuracoes);
*/