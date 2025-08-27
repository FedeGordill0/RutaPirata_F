import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProcesoShopComponent } from './proceso-shop.component';

describe('ProcesoShopComponent', () => {
  let component: ProcesoShopComponent;
  let fixture: ComponentFixture<ProcesoShopComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProcesoShopComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProcesoShopComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
