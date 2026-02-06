import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FitnessRoutingModule } from './fitness-routing.module';
import { FitnessComponent } from './fitness.component';
import { FitnessManagementComponent } from './fitness-management/fitness-management.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { NgxDaterangepickerMd } from 'ngx-daterangepicker-material';
import { AuthGuard } from 'src/app/shared/services/auth.guard.service';
import { CreateFitnessManagementComponent } from './fitness-management/create-fitness-management/create-fitness-management.component';
import { UpdateFitnessManagementComponent } from './fitness-management/update-fitness-management/update-fitness-management.component';
import { VerifyFitnessManagementComponent } from './fitness-management/verify-fitness-management/verify-fitness-management.component';


@NgModule({
  declarations: [FitnessComponent, FitnessManagementComponent, CreateFitnessManagementComponent, UpdateFitnessManagementComponent, VerifyFitnessManagementComponent],
  imports: [
    CommonModule,
    FitnessRoutingModule,
    SharedModule.forRoot(),
    NgxDaterangepickerMd.forRoot(),

  ],
  providers:[AuthGuard]
})
export class FitnessModule { }
