import {EStatus} from "../../enums/eStatus";

export class EquipamentosModel {
  id: number;
  idUsuario: number;
  nome: string;
  categoria: string;
  matricula: string;
  status: any;
  tempoUso: string;
  imagem: string;

  constructor() {
    this.id = 0;
    this.idUsuario = 0;
    this.nome = "";
    this.categoria = "";
    this.matricula = "";
    this.status = EStatus.EmEstoque;
    this.tempoUso = new Date().toISOString();
    this.imagem = "";
  }
}
