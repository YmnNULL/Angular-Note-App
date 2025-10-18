import { TestBed } from '@angular/core/testing';

import { PlatForm } from './plat-form';

describe('PlatForm', () => {
  let service: PlatForm;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PlatForm);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
