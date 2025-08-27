import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LugaresXUnidadColectivoComponent } from './lugares-xunidad-colectivo.component';

describe('LugaresXUnidadColectivoComponent', () => {
  let component: LugaresXUnidadColectivoComponent;
  let fixture: ComponentFixture<LugaresXUnidadColectivoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LugaresXUnidadColectivoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LugaresXUnidadColectivoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
