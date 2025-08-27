import { TestBed } from '@angular/core/testing';

import { ArchivosAdjuntosService } from './archivos-adjuntos.service';

describe('ArchivosAdjuntosService', () => {
  let service: ArchivosAdjuntosService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ArchivosAdjuntosService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
