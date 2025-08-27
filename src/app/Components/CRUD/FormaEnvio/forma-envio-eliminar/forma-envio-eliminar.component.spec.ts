import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormaEnvioEliminarComponent } from './forma-envio-eliminar.component';

describe('FormaEnvioEliminarComponent', () => {
  let component: FormaEnvioEliminarComponent;
  let fixture: ComponentFixture<FormaEnvioEliminarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormaEnvioEliminarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormaEnvioEliminarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
