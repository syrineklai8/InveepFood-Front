import { TestBed } from '@angular/core/testing';

import { ArchivedPdfService } from './archived-pdf.service';

describe('ArchivedPdfService', () => {
  let service: ArchivedPdfService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ArchivedPdfService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
