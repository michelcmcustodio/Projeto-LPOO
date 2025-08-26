import { Datas } from "./datas.js";
export class Usuario{
    #senha;
    constructor(nome,email,senha){ 
        this.Datas = new Datas(); 
        this.nome = nome;
        this.email = email;
        this.senha = senha;
        this.assinatura = this.Datas.dataAtual();
    }

    set senha(senha){
        if(senha.length < 6){  
            throw new Error("A senha deve ter pelo menos 6 caracteres.");
        }   

        // verificando se a senha possui padrão forte, contendo letra maiuscula, número e caractere especial
        const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).+$/;
        if (!regex.test(senha)){
            throw new Error("A senha deve conter pelo menos: uma letra maiúscula, uma letra minúscula, um número e um caractere especial.");
        }

        this.#senha = senha;
    }   

    fazerLogin(email, senha){
        if(this.email === email && this.#senha === senha){
            return true;
        }else{
            return false;
        }
    }

    validarAssinatura(){
        let dias = this.Datas.diferencaDias(this.assinatura);
        return (dias >= 1)
    }

    adicionarAssinatura(dias){
        this.assinatura = this.Datas.adicionarDias(this.assinatura, dias);
    }

    retornarAssinatura(){
        return this.Datas.formataData(this.assinatura);
    }
}