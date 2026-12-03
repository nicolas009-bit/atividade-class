//ATIVIDADE 1

class Livro {
    constructor(titulo, autor, ano, genero) {
        this.titulo = titulo
        this.autor = autor
        this.ano = ano
        this.genero = genero
    }
    apresentarLivro() {
        return `Titulo do livro: ${this.titulo}\nAutor do livro: ${this.autor}\nAno do livro: ${this.ano}\nGenero do livro: ${this.genero}`

    }
    alteracaoGenero(novoGenero) {
        if (novoGenero != "") {
            this.genero = novoGenero
        }
        else {
            console.log("coloque um genero valido!");

        }
    }

}

let livro1 = new Livro("Harry Potter e a Pedra Filosofal", "J.K. Rowling", 1997, "Fantasia")
let livro2 = new Livro("O Pequeno Príncipe", "Antoine de Saint-Exupéry", 1943, "literatura infantojuvenil")
let livro3 = new Livro("Dom Casmurro", "Machado de Assis", 1899, "Romance")

console.log(livro1.titulo);

console.log(livro1.apresentarLivro());
console.log(livro2.apresentarLivro());
console.log(livro3.apresentarLivro());

livro2.alteracaoGenero("Fantasia")
console.log(livro2.apresentarLivro());


//ATIVIDADE 2

class Funcionario {
    constructor(nome, cargo, salario, horasTrabalhadas) {
        this.nome = nome
        this.cargo = cargo
        this.salario = salario
        this.horasTrabalhadas = horasTrabalhadas

    }
    mostrarDados() {
        return `Nome: ${this.nome}\n Cargo: ${this.cargo}\n Salario: ${this.salario}\n Horas Trabalhadas: ${this.horasTrabalhadas}`
    }

    aumentoSalario(porcentagemAumento) {
        var porcentagemAumento = (porcentagemAumento / 100)
        var novoSalario = this.salario + (this.salario * porcentagemAumento)

        this.salario = novoSalario
    }

    alteracaoCargo(novoCargo) {
        if (novoCargo != "") {
            this.cargo = novoCargo
        }
        else {
            console.log("por favor insire um cargo valido!");

        }
    }
}


let nicolas = new Funcionario("Nicolas Pataro", "gerente", 50000, "36h trabalhadas")
let matheus = new Funcionario("Mathues kauã", "subgerente", 10000, "40h horas trabalhadas")

console.log(nicolas.mostrarDados());
console.log(matheus.mostrarDados());

nicolas.aumentoSalario(10)
matheus.aumentoSalario(15)

console.log(nicolas.mostrarDados());
console.log(matheus.mostrarDados());
nicolas.alteracaoCargo("CEO")
console.log(nicolas.mostrarDados());



//ATIVIDADE 3

class Jogo {
    constructor(nome, genero, plataforma, horasJogadas, nota) {
        this.nome = nome
        this.genero = genero
        this.plataforma = plataforma
        this.horasJogadas = horasJogadas
        this.nota = nota

    }
    mostrarJogo() {
        return ` Nome do jogo: ${this.nome}\n Genero do jogo: ${this.genero}\n Plataformas do jogo: ${this.plataforma}\n horas jogadas: ${this.horasJogadas}\n nota do jogo: ${this.nota}`
    }

    registrarHora(horas) {
        this.horasJogadas += horas

    }

    avaliarJogo(novaNota) {
        if (novaNota > 0 && novaNota <= 10) {
            this.nota = novaNota
        }
        else {
            console.log("sua nota esta invalida!");

        }
    }
}
let jogo01 = new Jogo("Minecraft", "Aventura / Sobrevivência", "PC, PlayStation, Xbox, Nintendo Switch e celular", 100, 9.5)
let jogo02 = new Jogo("Grand Theft Auto V", "Ação / Aventura", "PC, PlayStation e Xbox", 80, 9)
let jogo03 = new Jogo("Garena Free Fire", "Battle Royale / Ação", "Android e iOS", 150, 8.5)
console.log(jogo01.mostrarJogo());
console.log(jogo02.mostrarJogo());
console.log(jogo03.mostrarJogo());
jogo01.registrarHora(5)
jogo02.registrarHora(12)
jogo01.avaliarJogo(9)
jogo02.avaliarJogo(11)
console.log(jogo01.mostrarJogo());
console.log(jogo02.mostrarJogo());
console.log(jogo03.mostrarJogo());
jogo03.horasJogadas = 155
console.log(jogo03.mostrarJogo());
