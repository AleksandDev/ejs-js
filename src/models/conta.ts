class Conta {
    public nome : string;
    private cpf: string;
    private saldo: number;

    constructor(nome: string, cpf: string, saldoInicial: number) {
        this.nome = nome;
        this.cpf = cpf;
        this.saldo = saldoInicial;
    }

}