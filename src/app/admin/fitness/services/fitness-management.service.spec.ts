import { TestBed } from '@angular/core/testing';

import { FitnessManagementService } from './fitness-management.service';

describe('FitnessManagementService', () => {
  let service: FitnessManagementService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FitnessManagementService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
