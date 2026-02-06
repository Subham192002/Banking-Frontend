import { TestBed } from '@angular/core/testing';

import { SamaLiquidityReportService } from './sama-liquidity-report.service';

describe('SamaLiquidityReportService', () => {
  let service: SamaLiquidityReportService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SamaLiquidityReportService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
