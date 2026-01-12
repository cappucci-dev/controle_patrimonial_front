import {Component, ElementRef, ViewChild} from '@angular/core';
import {MenuItem, PrimeNGConfig} from "primeng/api";
import {LerArquivoService} from "../../services/lerArquivo/lerArquivo.service";
import {Router} from "@angular/router";
import {AuthService} from "../../../core/services/auth.service";
import {EquipeModel} from "../../models/equipesModel/equipeModel";
import {ComunicacaoService} from "../../services/comunicacao/comunicacao.service";

@Component({
  selector: 'app-layout-principal',
  templateUrl: './layout-principal.component.html',
  styleUrls: ['./layout-principal.component.scss']
})
export class LayoutPrincipalComponent {
  @ViewChild('fileInput') fileInput!: ElementRef;
  constructor(
    private primengConfig: PrimeNGConfig,
    private lerArquivoService: LerArquivoService,
    private router: Router,
    private authService: AuthService,
    private comunicacaoService: ComunicacaoService
  ) {}

  title = 'projeto_infra';
  items: MenuItem[] | undefined;
  teste: string = "teste";
  visible: boolean = false;
  tipoArquivo: string = '';
  ArquivoBase64: string = '';


  ngOnInit(): void {
    this.primengConfig.ripple = true;

    this.items = [
      {
        label: 'Home',
        icon: 'fa-solid fa-house',
        routerLink: 'dashboard'
      },
      {
        label: 'Paginas',
        icon: 'fa-solid fa-desktop',
        items: [
          {
            label: 'Controle de Dispositivos',
            icon: 'fa-solid fa-clipboard-list',
            routerLink: 'control'
          },
        ]
      },
      {
        label: 'Configurações',
        icon: 'fa-solid fa-gears',
        items: [
          {
            label: 'Adicionar Usuário',
            icon: 'fa-solid fa-user-plus',
            routerLink: 'addUser'
          },
          {
            label: 'Adicionar Dispositivo',
            icon: 'fa-solid fa-laptop',
            routerLink: 'addDevice'
          },
          {
            label: 'Adicionar Equipe',
            icon: 'fa-solid fa-people-group',
            routerLink: 'addTeam'
          }
        ]
      },
      {
        label: 'Importar Arquivo',
        icon: 'fa-solid fa-upload',
        command: () => this.openModalUpload()
      },
      {
        label: 'Quit',
        icon: 'fa-solid fa-arrow-right-from-bracket',
        command: () => this.endSession()
      }
    ];
  }

  openModalUpload() {
    if(this.authService.isAuthenticated()) {
    this.visible = true;
    }
     else {
       alert("Você precisa logar antes")
    }
  }

  closeModalUploadFile() {
    this.visible = false;
  }

  endSession() {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }

  onFileSelected(fileInput: any) {
    if (this.tipoArquivo == '') {
      alert("Você precisa escolher que tipo de dados quer inserir!")
      this.fileInput.nativeElement.value = '';
    } else {
      let fileList = fileInput.target.files;
      this.convertFileToBase64(fileList);
    }
  }

  convertFileToBase64(fileList: FileList) {
    if (fileList.length > 0) {
      var reader = new FileReader();

      reader.onloadend = (e: Event) => {

        this.ArquivoBase64 = reader.result as string;
      }

      reader.readAsDataURL(fileList[0]);
    }
  }

  SendFile() {
    console.log(this.ArquivoBase64);
    if (this.tipoArquivo != '' && this.ArquivoBase64 != '') {
      let toSend = {
        Base64: this.ArquivoBase64,
        TipoArquivo: this.tipoArquivo
      }

      this.lerArquivoService.postArquivo(toSend).subscribe({
        next: (res) => {
          this.visible = false;
          alert(res.value.message);
          this.comunicacaoService.emitEvent(res);
        },
        error: (err) => alert(err.message)
      });
    }
  }


}
