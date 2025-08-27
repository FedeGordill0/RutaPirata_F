import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViajaBelgranoComponent } from './viaja-belgrano.component';

describe('ViajaBelgranoComponent', () => {
  let component: ViajaBelgranoComponent;
  let fixture: ComponentFixture<ViajaBelgranoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViajaBelgranoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViajaBelgranoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
