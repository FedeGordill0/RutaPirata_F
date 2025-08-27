import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PartidoModificarComponent } from './partido-modificar.component';

describe('PartidoModificarComponent', () => {
  let component: PartidoModificarComponent;
  let fixture: ComponentFixture<PartidoModificarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PartidoModificarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PartidoModificarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
