import { Usuario } from './usuario.js';
import { FuncoesES } from './entradaSaida.js';
import Filme from './filme.js';
import { Serie } from './serie.js';
import delay from 'delay';


const objEntradaSaida = new FuncoesES();

// Definindo alguns vetores inciais que serão utilizados no codigo
let usuarios = [];
let Filmes = [new Filme('O Senhor dos Anéis: A Sociedade do Anel', 178, 'Um grupo de heróis se une para destruir um anel poderoso.', 2001),
              new Filme('O Senhor dos Anéis: As Duas Torres', 179, 'A jornada continua enquanto os heróis enfrentam novos desafios.', 2002),
              new Filme('O Senhor dos Anéis: O Retorno do Rei', 201, 'A batalha final pelo destino da Terra-média.', 2003)];

let Series = [new Serie('Game of Thrones', 60, 'Lutas pelo trono de ferro em um mundo medieval.', 2011, 73, 8, 'Game of Thrones'),
              new Serie('Breaking Bad', 47, 'Um professor de química se torna um fabricante de metanfetamina.', 2008, 62, 5, 'Breaking Bad'),
              new Serie('Stranger Things', 50, 'Crianças enfrentam forças sobrenaturais em uma pequena cidade.', 2016, 34, 4, 'Stranger Things')];

// Criando a funçao principal do sistema que será responsável por carregar todas as outras funcionalidades
// #########  A FUNÇÃO ESTÁ EM ASYNC PARA QUE SERJA POSSIVEL CRIAR UM EFEITO DE CARREGAMENTO ENTRE OS MENUS #########
function validarEmail(email) {
    if (!email.includes('@')) {
        throw new Error("Email inválido!");
    }
    return true;
}

async function main() {
    objEntradaSaida.mensagemSimples('---------------------------');
    objEntradaSaida.mensagemSimples('      CADASTRO USUÁRIO    ');
    objEntradaSaida.mensagemSimples('---------------------------');

    let nome = String(objEntradaSaida.entrada('Digite o nome: ')); 

    let emailValido = false;
    let email;

    while(!emailValido){
        email = String(objEntradaSaida.entrada('Digite o email: '));

        try{
            validarEmail(email);
            emailValido = true;
        } catch(erro){
            objEntradaSaida.mensagemSimples(erro.message);
            await delay(1500);
            console.clear();
            objEntradaSaida.mensagemSimples('---------------------------');
            objEntradaSaida.mensagemSimples('      CADASTRO USUÁRIO    ');
            objEntradaSaida.mensagemSimples('---------------------------');
            objEntradaSaida.mensagemSimples(`Digite o nome: ${nome}`)
        }
    }

    let senhaValida = false;
    let senha;

    // Realizando o cadastro do usuário
    while(!senhaValida) {
        senha = String(objEntradaSaida.entrada('Digite a senha (Mínimo de 6 caracteres): '));
        
        try {
            let usuario = new Usuario(nome, email, senha);
            usuarios.push(usuario);
            senhaValida = true;

            objEntradaSaida.mensagemCompleta(`Usuário ${usuario.nome} cadastrado com sucesso!`);

            // Aplicando um delay para melhorar a experiência do usuário e dar um efeito de transição entre os menus
            await delay(1000);
            console.clear();

            // Chamando a função de logar
            await ValidarEmail();
        } catch(erro) {
            objEntradaSaida.mensagemSimples(erro.message);
            await delay(1500);
            console.clear();
            objEntradaSaida.mensagemSimples('---------------------------');
            objEntradaSaida.mensagemSimples('      CADASTRO USUÁRIO    ');
            objEntradaSaida.mensagemSimples('---------------------------');
            objEntradaSaida.mensagemSimples(`Digite o nome: ${nome}`)
            objEntradaSaida.mensagemSimples(`Digite o email: ${email}`)
        }
    }
}

// função para validar o email do usuário
async function ValidarEmail() {
    objEntradaSaida.mensagemSimples('---------------------------');
    objEntradaSaida.mensagemSimples('      MENU PRINCIPAL      ');
    objEntradaSaida.mensagemSimples('---------------------------');

    let usuarioEncontrado = null;

    // repete até achar um email válido
    while (!usuarioEncontrado) {
        let email = objEntradaSaida.entrada('Digite o email: ');

        // percorrendo o vetor dos usuarios e verficando se o email existw
        usuarioEncontrado = usuarios.find(u => u.email === email);

        // informando que o email digitado não é válido e finalizando
        if (!usuarioEncontrado) {
            objEntradaSaida.mensagemSimples("Email não cadastrado. Tente novamente!");
            await delay(1000);
            console.clear();

            objEntradaSaida.mensagemSimples('---------------------------');
            objEntradaSaida.mensagemSimples('      MENU PRINCIPAL      ');
            objEntradaSaida.mensagemSimples('---------------------------');
        }
    }

    // se chegou aqui o email é válido então ele pede a senha
    await ValidarSenha(usuarioEncontrado);
}

// função para validar a senha do usuário
async function ValidarSenha(usuario) {

    // variaveis de controle
    let limiteTentativas = 0;
    let loginSucesso = false;

    //pedindo a senha 3 vezes
    while (limiteTentativas < 3 && !loginSucesso) {
        let senha = objEntradaSaida.entrada('Digite a senha: ');

        // validando se email e senha digitados são iguais aos cadastrados
        if (usuario.fazerLogin(usuario.email, senha)) {
            objEntradaSaida.mensagemSimples(`Login realizado com sucesso em nome de ${usuario.nome}!`);
            loginSucesso = true;

            await delay(1000);
            console.clear();

            // chamando a função do menu
            await LogarSistema(usuario); 
        } else {
            // somando mais um nas tentativas e informando que a senha está incorreta
            limiteTentativas++;
            objEntradaSaida.mensagemSimples("Senha incorreta!");
            await delay(1000);
            console.clear();

            objEntradaSaida.mensagemSimples('---------------------------');
            objEntradaSaida.mensagemSimples('      MENU PRINCIPAL      ');
            objEntradaSaida.mensagemSimples('---------------------------');
            objEntradaSaida.mensagemSimples(`Email: ${usuario.email}`);
        }
    }

    // se o login não for bem sucedido após 3 tentativas informa que o número máximo já foi atinigido e oferta o reset de senha
    if (!loginSucesso) {
        objEntradaSaida.mensagemSimples("Número máximo de tentativas excedido!");
        await delay(1000);
        console.clear();

        objEntradaSaida.mensagemSimples('---------------------------');
        objEntradaSaida.mensagemSimples('      MENU PRINCIPAL      ');
        objEntradaSaida.mensagemSimples('---------------------------');

        // perguntar se o usuario quer redefinir a senha
        let desejaRedefinir = true;

        while (desejaRedefinir) {
            let redefinir = objEntradaSaida.entrada('Deseja redefinir a senha? (S/N): ').toUpperCase(); 

            if (redefinir === 'S') { 
                await delay(1000);
                console.clear();

                // pedindo o email para validar a redefinição
                objEntradaSaida.mensagemSimples('---------------------------');
                objEntradaSaida.mensagemSimples('      MENU PRINCIPAL      ');
                objEntradaSaida.mensagemSimples('---------------------------');
                
                let emailValid = objEntradaSaida.entrada('Digite seu email para redefinir a senha: '); 
                
                // Validando o email 
                if (emailValid === usuario.email) { 
                    await delay(1000);
                    console.clear();

                    // apenas montando o layout que o usuario ira ver
                    objEntradaSaida.mensagemSimples('---------------------------');
                    objEntradaSaida.mensagemSimples('      MENU PRINCIPAL      ');
                    objEntradaSaida.mensagemSimples('---------------------------');
                    
                    objEntradaSaida.mensagemSimples('Email validado com sucesso!'); 

                    await delay(1000);
                    console.clear();

                    // chamando a função para redefinir a senha
                    await RedefinirSenha(usuario);
                } else { 
                    objEntradaSaida.mensagemSimples('Email inválido! Tente novamente mais tarde.'); 
                }

                desejaRedefinir = false; // finaliza o loop

            } 
            else if (redefinir === 'N') {
                // se a resposta do usuario para a redefinição for não apenas finaliza o processo
                objEntradaSaida.mensagemSimples('Voltando ao menu principal...');
                await delay(1000);
                console.clear();

                // reiniciando o processo de login
                await ValidarEmail();
                desejaRedefinir = false;
            } 
            else {
                // se a resposta do usuario não for sim e nem não informa que a opçãoé invalida e pede para digitar novamente
                objEntradaSaida.mensagemSimples('Opção inválida! Digite apenas S ou N.');
                await delay(1000);
                console.clear();
                objEntradaSaida.mensagemSimples('---------------------------');
                objEntradaSaida.mensagemSimples('      MENU PRINCIPAL      ');
                objEntradaSaida.mensagemSimples('---------------------------');
        }
        }
    }
}

async function RedefinirSenha(usuario) {
    try {
        objEntradaSaida.mensagemSimples('---------------------------');
        objEntradaSaida.mensagemSimples('      MENU PRINCIPAL      ');
        objEntradaSaida.mensagemSimples('---------------------------');

        // Pedindo a nova senha
        const novaSenha = objEntradaSaida.entrada('Digite a Nova Senha (mínimo 6 caracteres): ');
        usuario.senha = novaSenha; // usando o setter para validar e setar a nova senha
        objEntradaSaida.mensagemSimples('Senha redefinida com sucesso! Faça o login novamente.');

        await delay(1000);
        console.clear();

        await ValidarEmail(); // reinicia login
        return; 
    } catch (erro) {
        objEntradaSaida.mensagemSimples(erro.message);
    }
}

async function LogarSistema(usuario) {
    let mostraMensagem = true;

    // Criando menu interativo após login para selecionar algumas opções
    objEntradaSaida.mensagemSimples('---------------------------');
    objEntradaSaida.mensagemSimples('      MENU INTERATIVO     ');
    objEntradaSaida.mensagemSimples('---------------------------');
    objEntradaSaida.mensagemSimples('Selecione uma opção:');
    objEntradaSaida.mensagemSimples('1 - Ver listagens de filmes');
    objEntradaSaida.mensagemSimples('2 - Ver listagens de séries');
    objEntradaSaida.mensagemSimples('3 - Assistir a um filme');
    objEntradaSaida.mensagemSimples('4 - Assistir a uma série');
    objEntradaSaida.mensagemSimples('5 - Compartilhar um filme');
    objEntradaSaida.mensagemSimples('6 - Compartilhar uma série');
    objEntradaSaida.mensagemSimples('7 - Sair do sistema');

    let opcao = Number(objEntradaSaida.entrada('Digite a opção desejada: '));
    await delay(1000);
    console.clear();

    switch (opcao) {
        case 1:
            objEntradaSaida.mensagemCompleta('Filmes Disponíveis:');
            for(let i = 0; i < Filmes.length; i++){
                let posicao = i + 1;
                objEntradaSaida.mensagemSimples(`${posicao} - ${Filmes[i].nome}`);
            }
            break;
        case 2:
            objEntradaSaida.mensagemCompleta('Séries Disponíveis:');
            for(let i = 0; i < Series.length; i++){
                let posicao = i + 1;
                objEntradaSaida.mensagemSimples(`${posicao} - ${Series[i].nome}`);
            }
            break;
        case 3:
            objEntradaSaida.mensagemCompleta('Filmes Disponíveis para Assistir:');
            for(let i = 0; i < Filmes.length; i++){
                let posicao = i + 1;
                objEntradaSaida.mensagemSimples(`${posicao} - ${Filmes[i].nome}`);
            }

            let FilmeEscolhido = Number(objEntradaSaida.entrada('Escolha uma das opções acima: '));

            await delay(1000);
            console.clear();
            
            if (FilmeEscolhido >= 1 && FilmeEscolhido <= Filmes.length){
                objEntradaSaida.mensagemSimples(`O filme escolhido foi: ${Filmes[FilmeEscolhido - 1].nome}`);
                objEntradaSaida.mensagemSimples('----------------------------------------------------------');
                objEntradaSaida.mensagemSimples(Filmes[FilmeEscolhido - 1].assistir());
            }
            break;
        case 4:
            objEntradaSaida.mensagemCompleta('Series Disponíveis para Assistir:');
            for(let i = 0; i < Series.length; i++){
                let posicao = i + 1;
                objEntradaSaida.mensagemSimples(`${posicao} - ${Series[i].nome}`);
            }

            let SerieEscolhida = Number(objEntradaSaida.entrada('Escolha uma das opções acima: '));

            await delay(1000);
            console.clear();
            
            if (SerieEscolhida >= 1 && SerieEscolhida <= Series.length){
                objEntradaSaida.mensagemSimples(`A Série escolhida foi: ${Series[SerieEscolhida - 1].nome}`);
                objEntradaSaida.mensagemSimples('----------------------------------------------------------');
                objEntradaSaida.mensagemSimples(Series[SerieEscolhida - 1].assistir());
            }
            break;
        case 5:
            objEntradaSaida.mensagemCompleta('Filmes Disponíveis para Compartilhar:');
            for(let i = 0; i < Filmes.length; i++){
                let posicao = i + 1;
                objEntradaSaida.mensagemSimples(`${posicao} - ${Filmes[i].nome}`);
            }

            let FilmeEscolhidoCompart = Number(objEntradaSaida.entrada('Escolha uma das opções acima: '));

            await delay(1000);
            console.clear();
            
            if (FilmeEscolhidoCompart >= 1 && FilmeEscolhidoCompart <= Filmes.length){
                objEntradaSaida.mensagemSimples(`O filme escolhido foi: ${Filmes[FilmeEscolhidoCompart - 1].nome}`);
                objEntradaSaida.mensagemSimples('----------------------------------------------------------');
                objEntradaSaida.mensagemSimples(Filmes[FilmeEscolhidoCompart - 1].compartilhar());
            }
            break;
        case 6:
            objEntradaSaida.mensagemCompleta('Séries Disponíveis para Compartilhar:');
            for(let i = 0; i < Filmes.length; i++){
                let posicao = i + 1;
                objEntradaSaida.mensagemSimples(`${posicao} - ${Series[i].nome}`);
            }

            let SerieEscolhidoCompart = Number(objEntradaSaida.entrada('Escolha uma das opções acima: '));

            await delay(1000);
            console.clear();
            
            if (SerieEscolhidoCompart >= 1 && SerieEscolhidoCompart <= Series.length){
                objEntradaSaida.mensagemSimples(`A Série escolhida foi: ${Series[SerieEscolhidoCompart - 1].nome}`);
                objEntradaSaida.mensagemSimples('----------------------------------------------------------');
                objEntradaSaida.mensagemSimples(Series[SerieEscolhidoCompart - 1].compartilhar());
            }
            break;
        case 7:
            objEntradaSaida.mensagemSimples('Saindo do sistema...');
            await delay(1000);
            console.clear();
            process.exit(0);
            break;
    }
}

main();
