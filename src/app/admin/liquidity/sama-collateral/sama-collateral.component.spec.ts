import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SamaCollateralComponent } from './sama-collateral.component';

describe('SamaCollateralComponent', () => {
  let component: SamaCollateralComponent;
  let fixture: ComponentFixture<SamaCollateralComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SamaCollateralComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SamaCollateralComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
