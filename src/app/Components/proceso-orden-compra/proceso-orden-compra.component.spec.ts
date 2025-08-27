import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProcesoOrdenCompraComponent } from './proceso-orden-compra.component';

describe('ProcesoOrdenCompraComponent', () => {
  let component: ProcesoOrdenCompraComponent;
  let fixture: ComponentFixture<ProcesoOrdenCompraComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProcesoOrdenCompraComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProcesoOrdenCompraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
