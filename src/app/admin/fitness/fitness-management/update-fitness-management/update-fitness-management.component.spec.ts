import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateFitnessManagementComponent } from './update-fitness-management.component';

describe('UpdateFitnessManagementComponent', () => {
  let component: UpdateFitnessManagementComponent;
  let fixture: ComponentFixture<UpdateFitnessManagementComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ UpdateFitnessManagementComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UpdateFitnessManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
