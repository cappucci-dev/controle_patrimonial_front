import {CategoriaService} from './../../shared/services/categorias/categorias.service';
import {DispositivoService} from './../../shared/services/dispositivos/dispositivos.service';
import {Component, OnInit, ViewChild} from '@angular/core';
import {EquipamentosModel} from "../../shared/models/equipamentosModel/equipamentosModel";
import {BehaviorSubject, Observable, tap} from "rxjs";
import {CategoriasModel} from "../../shared/models/equipamentosModel/categoriasModel";
import {ComunicacaoService} from "../../shared/services/comunicacao/comunicacao.service";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {EStatus} from "../../shared/enums/eStatus";
import {EquipeModel} from "../../shared/models/equipesModel/equipeModel";
import {Table} from "primeng/table";

@Component({
  selector: 'app-add-device',
  templateUrl: './add-device.component.html',
  styleUrls: ['./add-device.component.scss']
})
export class AddDeviceComponent implements OnInit {

  constructor(
    private deviceService: DispositivoService,
    private categoryService: CategoriaService,
    private comunicacaoService: ComunicacaoService,
    private fb: FormBuilder,
  ) {
  }

  @ViewChild('tableDevice') tableDevice!: Table;

  //Observable
  dataDevices$!: Observable<EquipamentosModel[]>;
  dataCategories$!: Observable<CategoriasModel[]>;

  //Forms
  formEquipamentos!: FormGroup;
  formCategorias!: FormGroup;

  //Controle de Itens
  modalNewDeviceVisible: boolean = false;
  modalNewCategoryVisible: boolean = false;

  //Tela
  newDevice: EquipamentosModel = new EquipamentosModel();
  newCategory: CategoriasModel = new CategoriasModel();
  selectedFileName: string = '';
  selectedFile: File | null = null;
  selectedCategory: any = "";
  base64Image: any;
  returnRegister: boolean = false;
  dropNewDevice: boolean = false;

  ngOnInit() {
    this.comunicacaoService.event$.subscribe(data => {
      this.loadDevices();
    })
    this.formEquipamentos = this.fb.group({
      id: 0,
      nome: ['', Validators.required],
      categoria: ['', Validators.required],
      matricula: ['', Validators.required],
      status: EStatus.EmEstoque,
      tempoUso: new Date().toISOString(),
      imagem: "",
    })
    this.formCategorias = this.fb.group({
      id: 0,
      nome: ['', Validators.required]
    })
    this.loadDevices();
    this.loadCategories();
  }

  onSearchInput(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    if (inputElement && this.tableDevice) {
      this.tableDevice.filterGlobal(inputElement.value, 'contains');
    }
  }

  loadDevices() {
    this.dataDevices$ = this.deviceService.getDispositivos();
  }

  loadCategories() {

    this.dataCategories$ = this.categoryService.getCategorias().pipe(
      tap(res => console.log('Retorno', res))
    );
  }

  getPictureDevice(imagem: any) {
    if (imagem == "" || imagem == null) {
      this.base64Image = './assets/images/image-not-found.jpg'
    } else {
      this.base64Image = 'data:image/jpeg;base64,' + imagem;
    }
  }

  //***Controle das modais
  openModalNewDevice() {
    this.dropNewDevice = true;
    this.modalNewDeviceVisible = true;
  }

  openModalNewCategory() {
    this.modalNewCategoryVisible = true;
  }

  closeModalNewDevice() {
    this.modalNewDeviceVisible = false;
    this.newDevice = new EquipamentosModel();
    this.selectedCategory = "";
  }

  closeModalNewCategory() {
    this.modalNewCategoryVisible = false;
  }

  //Controle das modais***


  verifyRegister(matricula: string) {
    if (matricula.length > 2) {
      this.deviceService.VerifyRegister(matricula).subscribe((response: any) => {
        this.returnRegister = response;
      })
    }
  }


  onFileSelected(event: any) {
    const file = event.target as HTMLInputElement;
    if (file.files && file.files.length > 0) {
      const fileToBase64 = file.files[0];
      this.selectedFileName = fileToBase64 ? fileToBase64.name : '';
      const reader = new FileReader();
      reader.onload = (e: any) => {
        const base64Image = e.target.result as string;
        this.newDevice.imagem = base64Image.split(',')[1]
      }
      reader.onerror = (error) => {
        console.error('Error reading file:', error);
      };

      reader.readAsDataURL(fileToBase64);
    }
    console.log(file);
  }

  saveNewDevice() {
    if (this.returnRegister == false) {
      const formValue = this.formEquipamentos.value;
      const payload = {
        ...formValue,
        categoria: formValue.categoria?.nome ?? null
      };
      this.deviceService.postDispositivo(payload).subscribe({
        next: response => {
          alert(`O dispositivo foi incluído com sucesso`);

          this.closeModalNewDevice();
          this.loadDevices();
          this.selectedCategory = "";
        },
        error: err => {
          alert(err?.error?.message || 'Erro ao salvar dispositivo')
        }
      })
    } else {
      alert("A matricula digitada já existe no banco!")
    }
  }

  saveNewCategory() {
    this.categoryService.postCategoria(this.formCategorias.value).subscribe((response: any) => {
      alert(`A categoria ${response.nome} foi incluída com sucesso`);
      this.closeModalNewCategory();
      this.loadCategories();
      this.newCategory = new CategoriasModel();
    })


  }

  deleteCategory(id: any) {
    this.categoryService.deleteCategoria(id).subscribe((response: any) => {
      if (response) {
        alert(`A categoria foi excluída com sucesso`);
        this.loadCategories();
      }
    })
  }

  deleteDevice(id: any) {
    this.deviceService.deleteDispositivo(id).subscribe({
    next: reponse => {
        alert("Dispositivo deletado com sucesso");
        this.loadDevices();
    },
      error: err => {
        alert(err?.error?.message || 'Erro ao salvar usuário');
      }

    })
  }

  editDevice(device: any) {
    this.dropNewDevice = false;
    this.modalNewDeviceVisible = true;
    let deviceMod = device;
    deviceMod.tempoUso = deviceMod.tempoUso ? new Date(deviceMod.tempoUso) : null;
    this.formEquipamentos.patchValue(deviceMod);

    this.dataCategories$.subscribe(categories => {
      if (categories) {
        this.selectedCategory = categories.find(
          (item: any) => item.nome === device.categoria
        );
      }
    });
  }

  updateDevice(id: any) {
    const formValue = this.formEquipamentos.value;
    const payload = {
      ...formValue,
      categoria: formValue.categoria?.nome ?? null
    };
    this.deviceService.putDispositivo(payload, id).subscribe((response: any) => {
      alert(`O dispositivo ${response.equipe} foi atualizado com sucesso`);
      this.closeModalNewDevice();
      this.loadDevices();
    })
  }

  submitDeviceForm() {
    if (this.formEquipamentos.invalid) {
      this.formEquipamentos.markAllAsTouched();
      return;
    }

    if (!this.formEquipamentos.value.id) {
      this.saveNewDevice();
    } else {
      this.updateDevice(this.formEquipamentos.value.id);
    }
  }

  submitCategoryForm() {
    if (this.formCategorias.invalid) {
      this.formCategorias.markAllAsTouched();
      return;
    }

    this.saveNewCategory();
  }
}
