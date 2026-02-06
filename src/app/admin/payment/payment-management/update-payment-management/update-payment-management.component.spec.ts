import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdatePaymentManagementComponent } from './update-payment-management.component';

describe('UpdatePaymentManagementComponent', () => {
  let component: UpdatePaymentManagementComponent;
  let fixture: ComponentFixture<UpdatePaymentManagementComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ UpdatePaymentManagementComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UpdatePaymentManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
