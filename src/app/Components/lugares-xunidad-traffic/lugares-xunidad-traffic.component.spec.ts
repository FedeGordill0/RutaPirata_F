import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LugaresXUnidadTrafficComponent } from './lugares-xunidad-traffic.component';

describe('LugaresXUnidadTrafficComponent', () => {
  let component: LugaresXUnidadTrafficComponent;
  let fixture: ComponentFixture<LugaresXUnidadTrafficComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LugaresXUnidadTrafficComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LugaresXUnidadTrafficComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
