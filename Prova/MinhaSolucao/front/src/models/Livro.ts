export default interface Livro {
    id?: number;
    nome?: string;
    autor?: string;
    estaDisponivel?: boolean;
    emprestado? : number;
    criadoEm?: string;
}
