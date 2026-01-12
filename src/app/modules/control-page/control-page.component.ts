import { UsuarioService } from './../../shared/services/usuario/usuario.service';
import { DispositivoService } from './../../shared/services/dispositivos/dispositivos.service';
import {Component, OnInit, ChangeDetectorRef, ViewChild} from '@angular/core';
import { SelectItem } from 'primeng/api';
import { EStatus } from 'src/app/shared/enums/eStatus';
import {combineLatest, firstValueFrom, map, Observable, shareReplay} from 'rxjs';
import {EquipamentosModel} from "../../shared/models/equipamentosModel/equipamentosModel";
import {CategoriasModel} from "../../shared/models/equipamentosModel/categoriasModel";
import {UsuarioModel} from "../../shared/models/usuariosModel/UsuarioModel";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {StatusModel} from "../../shared/models/equipamentosModel/statusModel";
import {Table} from "primeng/table";

@Component({
  selector: 'app-control-page',
  templateUrl: './control-page.component.html',
  styleUrls: ['./control-page.component.scss']
})
export class ControlPageComponent implements OnInit{
  constructor(
    private deviceService: DispositivoService,
    private userService:UsuarioService,
    private cdr: ChangeDetectorRef,
    private fb: FormBuilder,
  ) {}

  @ViewChild('tableDevices') tableDevices!: Table;

  //Observable
  dataDevices$!: Observable<EquipamentosModel[]>;
  dataUsers$!: Observable<UsuarioModel[]>;
  dataStatus$!: Observable<StatusModel[]>;
  dataInfoDevices$!: Observable<EquipamentosModel[]>;

  //Forms
  formEquipamentos!: FormGroup;

  test:any;
  modalControlDevice: boolean = false;
  device: any;

  selectedStatus: string ="";


  onSearchInput(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    if (inputElement && this.tableDevices) {
      this.tableDevices.filterGlobal(inputElement.value, 'contains');
    }
  }

  loadDevices() {
    this.dataDevices$ = this.deviceService.getDispositivos();
    this.dataDevices$.subscribe(()=>this.refreshPage())
    this.refreshPage();
  }
  loadUsers() {
    this.dataUsers$ = this.userService.getUsuarios();
  }

  loadStatus() {
    this.dataStatus$ = this.deviceService.getStatus();
  }


  async loadDevice(device: any) {
    this.modalControlDevice = true;
    const loadDevice = await firstValueFrom(this.deviceService.getDispositivo(device))
    const loadStatus = await firstValueFrom(this.dataStatus$)

    this.formEquipamentos.patchValue({...loadDevice,
      status:Number(loadDevice.status),});
  }

  closeModalControlDevice() {
    this.modalControlDevice = false;
  }


  onStatusChange(event: any) {
    if(event.value != 2) {
      this.formEquipamentos.patchValue({idUsuario: null});
    }
  }

  saveDevice() {
    if(this.formEquipamentos.value.idUsuario != null) {
      if(this.formEquipamentos.value.idUsuario != 0 && this.formEquipamentos.value.status != 2) {
        alert('Para atribuir um dispositivo à um funcionário, é necessário alterar seu Status para "Em Uso"')
      } else if(this.formEquipamentos.value.idUsuario == 0 && this.formEquipamentos.value.status == 2 || this.formEquipamentos.value.idUsuario == null && this.formEquipamentos.value.status == 2) {
        alert('Para colocar um dispositivo "Em Uso", é necessário adiciona-lo à um funcionário')
      } else {
        this.save();
      }
    }
     else if(this.formEquipamentos.value.idUsuario == null && this.formEquipamentos.value.status == 2)
      {
        alert('Você não pode salvar um dispositivo como "Em Uso" sem antes atribuí-lo à um Funcionário')
      } else {
        this.save();
    }
  }

  save() {
    this.deviceService.putDispositivo(this.formEquipamentos.value, this.formEquipamentos.value.id).subscribe((resp:any) => {
      alert('Dispositivo atualizado com sucesso!');
    })
    this.modalControlDevice = false;
    this.loadDevices();
    this.formEquipamentos.reset();
  }

  refreshPage() {
    this.dataInfoDevices$ = combineLatest([this.dataDevices$, this.dataUsers$, this.dataStatus$]).pipe(
      map(([devices, users, status]) =>
        devices.map(device => {
          let user = users.find(u => u.id === device.idUsuario);
          let statusName = status.find(s => s.id === device.status);
          return { ...device, responsavel: user ? user.nome : "Sem responsável", status: statusName ? statusName.status : "Indefinido" };
        })
      )
    ).pipe(shareReplay(1));
  }

  ngOnInit() {
    this.formEquipamentos = this.fb.group({
      id : 0,
      nome : ['', Validators.required],
      categoria : ['', Validators.required],
      matricula : ['', Validators.required],
      status : EStatus.EmEstoque,
      idUsuario : null,
      tempoUso : new Date().toISOString(),
      imagem : "",
    })

    this.loadUsers();
    this.loadDevices();
    this.loadStatus();
    this.refreshPage();

  }


}
