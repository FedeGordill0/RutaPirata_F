import { TestBed } from '@angular/core/testing';

import { ProductoXTiendaService } from './producto-xtienda.service';

describe('ProductoXTiendaService', () => {
  let service: ProductoXTiendaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductoXTiendaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
