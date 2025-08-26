export default class Filme {
    constructor(nome, duracao, sinopse, ano) {
        this.nome = nome;
        this.duracao = duracao;
        this.sinopse = sinopse;
        this.ano = ano;
    }

    compartilhar() {
        return `Estou assistindo o filme ${this.nome}. \n` +
        `Que conta a seguinte história: ${this.sinopse}.. \n` +
        `Foi lançado em ${this.ano} ` +
        `e tem duração de ${this.duracao} minutos.`;
    }

    assistir() {
        return `🎬 Iniciando "${this.nome}" (${this.ano})\n` +
               `⌛ Duração: ${this.duracao} minutos\n\n` +
               `📖 História: ${this.sinopse}\n\n` +
               `🍿 Você está no meio do filme, a trama se intensifica...\n\n` +
               `✅ Fim do filme "${this.nome}"! Espero que tenha gostado.`;
    }
}