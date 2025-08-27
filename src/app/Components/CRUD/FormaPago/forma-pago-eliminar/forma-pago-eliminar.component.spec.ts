import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormaPagoEliminarComponent } from './forma-pago-eliminar.component';

describe('FormaPagoEliminarComponent', () => {
  let component: FormaPagoEliminarComponent;
  let fixture: ComponentFixture<FormaPagoEliminarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormaPagoEliminarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormaPagoEliminarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
