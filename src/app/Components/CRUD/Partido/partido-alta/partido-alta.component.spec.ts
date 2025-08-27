import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PartidoAltaComponent } from './partido-alta.component';

describe('PartidoAltaComponent', () => {
  let component: PartidoAltaComponent;
  let fixture: ComponentFixture<PartidoAltaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PartidoAltaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PartidoAltaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
