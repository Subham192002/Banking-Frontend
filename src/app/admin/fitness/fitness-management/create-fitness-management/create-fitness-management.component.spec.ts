import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateFitnessManagementComponent } from './create-fitness-management.component';

describe('CreateFitnessManagementComponent', () => {
  let component: CreateFitnessManagementComponent;
  let fixture: ComponentFixture<CreateFitnessManagementComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CreateFitnessManagementComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateFitnessManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
