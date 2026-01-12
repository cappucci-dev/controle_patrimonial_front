// add-team.component.spec.ts - VERSÃO CORRIGIDA
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { of, Subject, throwError } from 'rxjs';
import { AddTeamComponent } from './add-team.component';
import { EquipeService } from '../../shared/services/equipes/equipe.service';
import { ComunicacaoService } from '../../shared/services/comunicacao/comunicacao.service';
import { EquipeModel } from '../../shared/models/equipesModel/equipeModel';
import { NO_ERRORS_SCHEMA } from '@angular/core';

// Mock dos dados
const mockEquipes: EquipeModel[] = [
  { id: 1, equipe: 'Equipe A', gestor: 'João' },
  { id: 2, equipe: 'Equipe B', gestor: 'Maria' }
];

const mockEquipe: EquipeModel = {
  id: 1,
  equipe: 'Equipe Teste',
  gestor: 'Gestor Teste'
};

describe('AddTeamComponent', () => {
  let component: AddTeamComponent;
  let fixture: ComponentFixture<AddTeamComponent>;
  let mockEquipeService: jasmine.SpyObj<EquipeService>;
  let mockComunicacaoService: jasmine.SpyObj<ComunicacaoService>;
  let eventSubject: Subject<any>;

  beforeEach(async () => {
    // Cria spies para os serviços
    mockEquipeService = jasmine.createSpyObj('EquipeService', [
      'getEquipes',
      'getEquipe',
      'postEquipe',
      'putEquipe',
      'deleteEquipe'
    ]);

    // Configura o comportamento padrão dos spies
    mockEquipeService.getEquipes.and.returnValue(of(mockEquipes));
    mockEquipeService.getEquipe.and.returnValue(of(mockEquipe));
    mockEquipeService.postEquipe.and.returnValue(of(mockEquipe));
    mockEquipeService.putEquipe.and.returnValue(of(mockEquipe));
    mockEquipeService.deleteEquipe.and.returnValue(of(mockEquipe));

    // Cria um Subject para simular o event$
    eventSubject = new Subject<any>();

    // Cria spy para ComunicacaoService com propriedade event$
    mockComunicacaoService = jasmine.createSpyObj('ComunicacaoService', [], {
      event$: eventSubject.asObservable()
    });

    await TestBed.configureTestingModule({
      declarations: [AddTeamComponent],
      imports: [
        ReactiveFormsModule,
        HttpClientTestingModule
      ],
      providers: [
        { provide: EquipeService, useValue: mockEquipeService },
        { provide: ComunicacaoService, useValue: mockComunicacaoService }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();

    fixture = TestBed.createComponent(AddTeamComponent);
    component = fixture.componentInstance;

    // Inicializa o componente (chama ngOnInit)
    fixture.detectChanges();
  });

  // Teste 1: Criação do componente
  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  // Teste 2: Formulário inicializado
  it('deve inicializar o formulário', () => {
    expect(component.formEquipe).toBeDefined();
    expect(component.formEquipe.get('equipe')).toBeTruthy();
    expect(component.formEquipe.get('gestor')).toBeTruthy();
  });

  // Teste 3: Carregar equipes
  describe('ngOnInit', () => {
    it('deve carregar equipes na inicialização', fakeAsync(() => {
      // Act - ngOnInit já foi chamado no fixture.detectChanges()

      // Assert - Verifica se o serviço foi chamado
      expect(mockEquipeService.getEquipes).toHaveBeenCalled();

      // Assert - Verifica se dataTeams$ foi definido
      expect(component.dataTeams$).toBeDefined();

      // Assert - Verifica os dados retornados
      let equipesResult: EquipeModel[] = [];
      component.dataTeams$?.subscribe(equipes => {
        equipesResult = equipes;
      });

      tick(); // Processa operações assíncronas

      expect(equipesResult.length).toBe(2);
      expect(equipesResult[0].equipe).toBe('Equipe A');
      expect(equipesResult[1].equipe).toBe('Equipe B');
    }));

    it('deve se inscrever no event$ do ComunicacaoService', fakeAsync(() => {
      // Arrange
      const loadTeamsSpy = spyOn(component, 'loadTeams');

      // Act - Emite um evento
      eventSubject.next('refresh');
      tick();

      // Assert
      expect(loadTeamsSpy).toHaveBeenCalled();
    }));
  });

  // Teste 4: Método loadTeams
  describe('loadTeams', () => {
    it('deve atribuir dados ao observable dataTeams$', fakeAsync(() => {
      // Arrange
      const novasEquipes: EquipeModel[] = [
        { id: 3, equipe: 'Equipe C', gestor: 'Carlos' }
      ];
      mockEquipeService.getEquipes.and.returnValue(of(novasEquipes));

      // Act
      component.loadTeams();
      tick();

      // Assert
      let equipesResult: EquipeModel[] = [];
      component.dataTeams$?.subscribe(equipes => {
        equipesResult = equipes;
      });
      tick();

      expect(equipesResult.length).toBe(1);
      expect(equipesResult[0].equipe).toBe('Equipe C');
    }));
  });

  // Teste 5: Controle do Modal
  describe('Modal', () => {
    it('deve abrir o modal', () => {
      component.openModalNewTeam();
      expect(component.modalNewTeamVisible).toBeTrue();
    });

    it('deve fechar o modal e resetar formulário', () => {
      // Arrange
      component.openModalNewTeam();
      component.formEquipe.patchValue({
        id: 1,
        equipe: 'Teste',
        gestor: 'Gestor'
      });

      // Act
      component.closeModalNewTeam();

      // Assert
      expect(component.modalNewTeamVisible).toBeFalse();
      expect(component.formEquipe.get('id')?.value).toBeNull();
      expect(component.formEquipe.get('equipe')?.value).toBeNull();
      expect(component.formEquipe.get('gestor')?.value).toBeNull();
    });
  });

  // Teste 6: Lógica de Submit - SIMPLIFICADA
  describe('submitTeamForm', () => {
    beforeEach(() => {
      // Preenche o formulário com dados válidos
      component.formEquipe.patchValue({
        equipe: 'Equipe Teste',
        gestor: 'Gestor Teste'
      });
    });

    it('deve chamar saveNewTeam quando id é 0', () => {
      // Arrange
      const saveSpy = spyOn(component, 'saveNewTeam');
      component.formEquipe.patchValue({ id: 0 });

      // Act
      component.submitTeamForm();

      // Assert
      expect(saveSpy).toHaveBeenCalled();
    });

    it('deve chamar updateTeam quando id é diferente de 0', () => {
      // Arrange
      const updateSpy = spyOn(component, 'updateTeam');
      component.formEquipe.patchValue({ id: 1 });

      // Act
      component.submitTeamForm();

      // Assert
      expect(updateSpy).toHaveBeenCalledWith(1);
    });

    it('deve marcar campos como touched quando formulário é inválido', () => {
      // Arrange
      const markSpy = spyOn(component.formEquipe, 'markAllAsTouched');
      component.formEquipe.patchValue({
        equipe: '',
        gestor: ''
      });

      // Act
      component.submitTeamForm();

      // Assert
      expect(markSpy).toHaveBeenCalled();
    });
  });

  // Teste 7: Carregar equipe para edição
  describe('loadTeam', () => {
    it('deve abrir modal e carregar equipe', fakeAsync(() => {
      // Arrange
      spyOn(component, 'openModalNewTeam');

      // Act
      component.loadTeam(1);
      tick();

      // Assert
      expect(component.openModalNewTeam).toHaveBeenCalled();
      expect(mockEquipeService.getEquipe).toHaveBeenCalledWith(1);

      // Verifica se o formulário foi preenchido
      expect(component.formEquipe.get('id')?.value).toBe(mockEquipe.id);
      expect(component.formEquipe.get('equipe')?.value).toBe(mockEquipe.equipe);
    }));
  });

  // Teste 8: saveNewTeam
  describe('saveNewTeam', () => {
    it('deve salvar nova equipe com sucesso', fakeAsync(() => {
      // Arrange
      spyOn(window, 'alert');
      spyOn(component, 'closeModalNewTeam');
      spyOn(component, 'loadTeams');

      component.formEquipe.patchValue({
        equipe: 'Nova Equipe',
        gestor: 'Novo Gestor'
      });

      // Act
      component.saveNewTeam();
      tick();

      // Assert
      expect(mockEquipeService.postEquipe).toHaveBeenCalled();
      expect(window.alert).toHaveBeenCalled();
      expect(component.closeModalNewTeam).toHaveBeenCalled();
      expect(component.loadTeams).toHaveBeenCalled();
    }));

    it('deve tratar erro ao salvar equipe', fakeAsync(() => {
      // Arrange
      spyOn(window, 'alert');
      mockEquipeService.postEquipe.and.returnValue(
        throwError(() => new Error('Erro'))
      );

      // Act
      component.saveNewTeam();
      tick();

      // Assert
      expect(window.alert).toHaveBeenCalledWith('Erro ao incluir a equipe, tente novamente!');
    }));
  });

  // Teste 9: deleteTeam
  it('deve deletar equipe com sucesso', fakeAsync(() => {
    // Arrange
    spyOn(window, 'alert');
    spyOn(component, 'loadTeams');

    // Act
    component.deleteTeam(1);
    tick();

    // Assert
    expect(mockEquipeService.deleteEquipe).toHaveBeenCalledWith(1);
    expect(window.alert).toHaveBeenCalledWith('Equipe deletada com sucesso');
    expect(component.loadTeams).toHaveBeenCalled();
  }));
});
