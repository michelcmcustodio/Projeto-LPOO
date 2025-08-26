const usuario = require('./usuario');
const entradaSaida = require('./entradaSaida.js');
const objEntradaSaida = new entradaSaida();

var usuarios = [
    new usuario('João', 'joao@example.com', 'senha123'),
    new usuario('Maria', 'maria@example.com', 'senha456'),
    new usuario('Pedro', 'pedro@example.com', 'senha789'),
    new usuario('Ana', 'ana@example.com', 'senha101'),
    new usuario('Lucas', 'lucas@exemplo.com', 'senha202')
];

let email = objEntradaSaida.entrada('Digite o email: ');
let senha = objEntradaSaida.entrada('Digite a senha: ');

let loginSucesso = false;

for (let i = 0; i < usuarios.length; i++) {

    if (usuarios[i].email !== email) {
        continue;
    }

    let limiteTentativas = 0;

    while (limiteTentativas < 3) {
        if (usuarios[i].fazerLogin(email, senha)) {
            objEntradaSaida.mensagemSimples(`Login realizado com Sucesso em nome de ${usuarios[i].nome}!`);
            loginSucesso = true;
            break; 
        } else {
            objEntradaSaida.mensagemSimples(`Senha Incorreta!`);
            limiteTentativas++;
            if (limiteTentativas >= 3) {
                objEntradaSaida.mensagemSimples(`Número máximo de tentativas excedido!`);
                break; 
            }
            senha = objEntradaSaida.entrada('Digite a senha novamente: ');
        }
    }

    break;
}

if (!loginSucesso) {
    objEntradaSaida.mensagemSimples("Tente novamente mais tarde.");
}
