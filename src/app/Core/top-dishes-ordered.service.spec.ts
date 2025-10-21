import { TestBed } from '@angular/core/testing';

import { TopDishesOrderedService } from './top-dishes-ordered.service';

describe('TopDishesOrderedService', () => {
  let service: TopDishesOrderedService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TopDishesOrderedService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
