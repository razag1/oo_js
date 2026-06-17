// Classe base (abstração)
function Veiculo(marca, modelo, ano) {
    this.marca = marca;
    this.modelo = modelo;
    this.ano = ano;
}

Veiculo.prototype.exibirInformacoes = function () {
    console.log(
        `Marca: ${this.marca} | Modelo: ${this.modelo} | Ano: ${this.ano}`
    );
};

// Classe Carro
function Carro(marca, modelo, ano, portas) {
    Veiculo.call(this, marca, modelo, ano);

    this.portas = portas;
}

Carro.prototype = Object.create(Veiculo.prototype);
Carro.prototype.constructor = Carro;

Carro.prototype.exibirInformacoes = function () {
    console.log(
        `Carro - Marca: ${this.marca} | Modelo: ${this.modelo} | Ano: ${this.ano} | Portas: ${this.portas}`
    );
};

// Classe Moto
function Moto(marca, modelo, ano, cilindradas) {
    Veiculo.call(this, marca, modelo, ano);

    this.cilindradas = cilindradas;
}

Moto.prototype = Object.create(Veiculo.prototype);
Moto.prototype.constructor = Moto;

Moto.prototype.exibirInformacoes = function () {
    console.log(
        `Moto - Marca: ${this.marca} | Modelo: ${this.modelo} | Ano: ${this.ano} | Cilindradas: ${this.cilindradas}cc`
    );
};

// Instâncias
const carro1 = new Carro('Toyota', 'Corolla', 2023, 4);
const carro2 = new Carro('Honda', 'Civic', 2022, 4);
const moto1 = new Moto('Yamaha', 'MT-07', 2024, 689);

// Teste
carro1.exibirInformacoes();
carro2.exibirInformacoes();
moto1.exibirInformacoes();