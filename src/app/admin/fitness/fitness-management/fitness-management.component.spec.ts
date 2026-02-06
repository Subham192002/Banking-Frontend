import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FitnessManagementComponent } from './fitness-management.component';

describe('FitnessManagementComponent', () => {
  let component: FitnessManagementComponent;
  let fixture: ComponentFixture<FitnessManagementComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FitnessManagementComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FitnessManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
