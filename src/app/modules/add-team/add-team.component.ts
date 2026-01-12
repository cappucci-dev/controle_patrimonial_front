import {EquipeService} from './../../shared/services/equipes/equipe.service';
import {Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {Observable} from "rxjs";
import {EquipeModel} from "../../shared/models/equipesModel/equipeModel";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {ComunicacaoService} from "../../shared/services/comunicacao/comunicacao.service";
import {Table} from "primeng/table";

@Component({
  selector: 'app-add-team',
  templateUrl: './add-team.component.html',
  styleUrls: ['./add-team.component.scss']
})
export class AddTeamComponent implements OnInit, OnDestroy {
  constructor(
    private teamService: EquipeService,
    private fb: FormBuilder,
    private comunicacaoService: ComunicacaoService,
  ) {}

  //Observable
  dataTeams$!: Observable<EquipeModel[]>;

  //Forms
  formEquipe!: FormGroup;

  modalNewTeamVisible: boolean = false;
  @ViewChild('tableTeams') tableTeams!: Table;

  ngOnInit() {
    this.comunicacaoService.event$.subscribe(data => {
      this.loadTeams();
    })
    this.formEquipe = this.fb.group({
      id: [0],
      equipe: ['', Validators.required],
      gestor: ['', Validators.required]
    })
    this.loadTeams();
  }

  ngOnDestroy(): void {
  }

  onSearchInput(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    if (inputElement && this.tableTeams) {
      this.tableTeams.filterGlobal(inputElement.value, 'contains');
    }
  }

  loadTeams() {
    this.dataTeams$ = this.teamService.getEquipes();
  }

  openModalNewTeam() {
    this.modalNewTeamVisible = true;
  }

  closeModalNewTeam() {
    this.modalNewTeamVisible = false;
    this.formEquipe.reset();
  }

  loadTeam(id: number) {
    this.openModalNewTeam();
    this.teamService.getEquipe(id).subscribe((response: EquipeModel) => {
      this.formEquipe.patchValue(response);
    })
  }

  submitTeamForm() {
    if (this.formEquipe.invalid) {
      this.formEquipe.markAllAsTouched();
      return;
    }

    if (!this.formEquipe.value.id) {
      this.saveNewTeam();
    } else {
      this.updateTeam(this.formEquipe.value.id);
    }
  }

  saveNewTeam() {
    this.teamService.postEquipe(this.formEquipe.value).subscribe({
      next: (response: EquipeModel) => {
        alert(`A equipe ${response.equipe} foi incluído com sucesso`);

        this.closeModalNewTeam();
        this.loadTeams();
      },
      error: (error) => {
        alert(`Erro ao incluir a equipe, tente novamente!`)
      }
    })
  }

  deleteTeam(id: any) {
    this.teamService.deleteEquipe(id).subscribe({
      next: (response: EquipeModel) => {
        if (response) {
          alert("Equipe deletada com sucesso");
          this.loadTeams();
        }
      },
      error: (error) => {
        alert("Erro ao deletar equipe")
      }
    })
  }

  updateTeam(id: any) {
    this.teamService.putEquipe(this.formEquipe.value, id).subscribe({
      next: (response: EquipeModel) => {
        alert(`A equipe ${response.equipe} foi atualizada com sucesso`);
        this.closeModalNewTeam();
        this.loadTeams();
      },
      error: (error) => {
        alert("Erro ao atualizar equipe")
      }
    })
  }

}
