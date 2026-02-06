import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateSamaCollateralComponent } from './create-sama-collateral.component';

describe('CreateSamaCollateralComponent', () => {
  let component: CreateSamaCollateralComponent;
  let fixture: ComponentFixture<CreateSamaCollateralComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CreateSamaCollateralComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateSamaCollateralComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
