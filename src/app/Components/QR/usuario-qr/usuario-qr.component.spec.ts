import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UsuarioQRComponent } from './usuario-qr.component';

describe('UsuarioQRComponent', () => {
  let component: UsuarioQRComponent;
  let fixture: ComponentFixture<UsuarioQRComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UsuarioQRComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UsuarioQRComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
