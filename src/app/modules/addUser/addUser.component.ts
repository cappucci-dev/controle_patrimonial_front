import {EquipeService} from '../../shared/services/equipes/equipe.service';
import {UsuarioService} from '../../shared/services/usuario/usuario.service';
import {ChangeDetectorRef, Component, OnInit, ViewChild} from '@angular/core';
import {BehaviorSubject, combineLatest, firstValueFrom, map, Observable} from "rxjs";
import {EquipeModel} from "../../shared/models/equipesModel/equipeModel";
import {UsuarioModel} from "../../shared/models/usuariosModel/UsuarioModel";
import {ComunicacaoService} from "../../shared/services/comunicacao/comunicacao.service";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Table} from "primeng/table";
import {Dropdown, DropdownItem} from "primeng/dropdown";

@Component({
  selector: 'app-addUser',
  templateUrl: './addUser.component.html',
  styleUrls: ['./addUser.component.scss']
})
export class AddUserComponent implements OnInit {

  constructor(
    private userService: UsuarioService,
    private teamService: EquipeService,
    private comunicacaoService: ComunicacaoService,
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef
  ) {
  }

  //Observable
  dataUsers$!: Observable<UsuarioModel[]>;
  dataTeams$!: Observable<EquipeModel[]>;
  dataUser$!: Observable<any[]>;

  //Forms
  formUsuario!: FormGroup;

  modalNewUserVisible: boolean = false;
  dropNewUser: boolean = false;
  newUser: UsuarioModel = new UsuarioModel();
  @ViewChild('tableUsers') tableUsers!: Table;

  ngOnInit() {
    this.formUsuario = this.fb.group({
      id: [0],
      nome: ['', Validators.required],
      idEquipe: [null, Validators.required],
      login: ['', Validators.required],
      equipe: [null, Validators.required],
    });

    this.loadTeams();
    this.loadUsers();


  }

  onSearchInput(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    if (inputElement && this.tableUsers) {
      this.tableUsers.filterGlobal(inputElement.value, 'contains');
    }
  }

  loadUsers() {
    this.dataUsers$ = this.userService.getUsuarios();
    this.dataUser$ = combineLatest([
      this.dataUsers$,
      this.dataTeams$
    ]).pipe(
      map(([users, teams]) =>
        users.map(user => ({
          ...user,
          equipe: teams.find(team => team.id === user.idEquipe) || null
        }))
      )
    );
  }

  loadTeams() {
    this.dataTeams$ = this.teamService.getEquipes().pipe(
      map(teams =>
        teams
          .filter(t => !!t.equipe) // remove inválidos
          .map(t => ({
            ...t,
            equipe: t.equipe ?? '' // garante string
          }))
      )
    );
  }

  openModalNewUser() {
    this.dropNewUser = false;
    this.formUsuario.reset({
      id: 0,
      nome: '',
      idEquipe: null,
      login: '',
      equipe: null
    });

    this.modalNewUserVisible = true;
  }

  closeModalNewUser() {
    this.modalNewUserVisible = false;
    this.formUsuario.reset();
  }

  async loadUser(id: number) {
    this.openModalNewUser();

    const [usuario, equipes] = await firstValueFrom(
      combineLatest([
        this.userService.getUsuario(id),
        this.teamService.getEquipes()
      ])
    );

    this.dropNewUser = true;
    this.cdr.detectChanges();
    const equipeSelecionada =
      equipes.find(e => Number(e.id) === Number(usuario.idEquipe)) ?? null;

    this.formUsuario.patchValue({
      id: usuario.id,
      nome: usuario.nome,
      login: usuario.login,
      idEquipe: usuario.idEquipe,
      equipe: equipeSelecionada
    });

    console.log(this.formUsuario.value)
  }

  submitUserForm() {
    if(this.formUsuario.value.equipe != null) {
      this.formUsuario.patchValue({idEquipe: this.formUsuario.value.equipe.id})
    }
    if (this.formUsuario.invalid) {
      this.formUsuario.markAllAsTouched();
      return;
    }

    if (!this.formUsuario.value.id) {
      this.saveNewUser();
    } else {
      this.updateUser(this.formUsuario.value.id);
    }
  }

  saveNewUser() {
    this.userService.postUsuario(this.formUsuario.value).subscribe({
      next: response => {
        alert(`O usuário foi incluído com sucesso`);
        this.closeModalNewUser();
        this.loadUsers();
      },
      error: err => {
        alert(err?.error?.message || 'Erro ao salvar usuário');
      }
    })
  }

  deleteUser(id: any) {
    this.userService.deleteUsuario(id).subscribe((response => {
      if (response) {
        alert("Usuário deletado com sucesso");
        this.loadUsers();
      }
    }))
  }

  updateUser(id: any) {
    this.userService.putUsuario(this.formUsuario.value, id).subscribe((response: any) => {
      alert(`O usuário ${response.nome} foi atualizado com sucesso`);
      this.closeModalNewUser();
      this.loadUsers();
    })
  }

}
