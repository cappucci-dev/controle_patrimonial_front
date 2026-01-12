import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GraficoQuantidadesComponent } from './grafico-quantidades.component';

describe('GraficoQuantidadesComponent', () => {
  let component: GraficoQuantidadesComponent;
  let fixture: ComponentFixture<GraficoQuantidadesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GraficoQuantidadesComponent]
    });
    fixture = TestBed.createComponent(GraficoQuantidadesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
