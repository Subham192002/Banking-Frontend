import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { VerifyPaymentManagementComponent } from './verify-payment-management.component';

describe('VerifyPaymentManagementComponent', () => {
  let component: VerifyPaymentManagementComponent;
  let fixture: ComponentFixture<VerifyPaymentManagementComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ VerifyPaymentManagementComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(VerifyPaymentManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
