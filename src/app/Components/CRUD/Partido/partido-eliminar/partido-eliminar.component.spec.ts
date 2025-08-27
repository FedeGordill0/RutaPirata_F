import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PartidoEliminarComponent } from './partido-eliminar.component';

describe('PartidoEliminarComponent', () => {
  let component: PartidoEliminarComponent;
  let fixture: ComponentFixture<PartidoEliminarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PartidoEliminarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PartidoEliminarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
