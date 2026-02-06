import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CreatePaymentManagementComponent } from './create-payment-management.component';

describe('CreatePaymentManagementComponent', () => {
  let component: CreatePaymentManagementComponent;
  let fixture: ComponentFixture<CreatePaymentManagementComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CreatePaymentManagementComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CreatePaymentManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
