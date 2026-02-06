import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { VerifyFitnessManagementComponent } from './verify-fitness-management.component';

describe('VerifyFitnessManagementComponent', () => {
  let component: VerifyFitnessManagementComponent;
  let fixture: ComponentFixture<VerifyFitnessManagementComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ VerifyFitnessManagementComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(VerifyFitnessManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
