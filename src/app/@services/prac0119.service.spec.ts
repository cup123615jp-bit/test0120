import { TestBed } from '@angular/core/testing';

import { Prac0119Service } from './prac0119.service';

describe('Prac0119Service', () => {
  let service: Prac0119Service;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Prac0119Service);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
