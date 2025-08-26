import Filme from "./filme.js";

export class Serie extends Filme {
    constructor(nome, duracao, sinopse, ano, episodio, temporada, nomeSerie) {
        super(nome, duracao, sinopse, ano);
        this.episodio = episodio;
        this.temporada = temporada;
        this.nomeSerie = nomeSerie;

    }

    compartilhar() {
        return `📺 Estou assistindo a série "${this.nome}". \n` +
        `Lançada em ${this.ano} Com ${this.temporada} temporadas \n` +
        `Sinopse: ${this.sinopse}`;
    }

    assistir() {
        return `🎬 Iniciando a série "${this.nome}" (${this.ano})\n` +
               `📅 Temporadas: ${this.temporada}\n` +
               `📖 História: ${this.sinopse}\n` +
               `🍿 Você está no meio da série, os acontecimentos ficam cada vez mais intensos...\n` +
               `✅ Fim da série "${this.nome}"! Você maratonou todas as ${this.temporada} temporadas. 🎉`;
    }
}