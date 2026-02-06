import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SamaLiquidityReportComponent } from './sama-liquidity-report.component';

describe('SamaLiquidityReportComponent', () => {
  let component: SamaLiquidityReportComponent;
  let fixture: ComponentFixture<SamaLiquidityReportComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SamaLiquidityReportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SamaLiquidityReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
