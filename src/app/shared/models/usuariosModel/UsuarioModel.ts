import {EquipeModel} from "../equipesModel/equipeModel";

export class UsuarioModel {
  id: number;
  nome: string;
  idEquipe: number;
  equipe: EquipeModel;
  login: string;

  constructor() {
    this.id = 0;
    this.nome = "";
    this.idEquipe = 0;
    this.equipe = new EquipeModel();
    this.login = "";
  }
}
