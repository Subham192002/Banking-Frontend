import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { FitnessComponent } from './fitness.component';
import { AuthGuard } from 'src/app/shared/services/auth.guard.service';
import { FitnessManagementComponent } from './fitness-management/fitness-management.component';
import { CreateFitnessManagementComponent } from './fitness-management/create-fitness-management/create-fitness-management.component';
import { UpdateFitnessManagementComponent } from './fitness-management/update-fitness-management/update-fitness-management.component';


const routes: Routes = [
  {
    path: "",
    component: FitnessComponent,
    children: [
      { path: 'fitnessManagement', canActivate:[AuthGuard], component: FitnessManagementComponent },
      { path: 'createFitnessManagement', component: CreateFitnessManagementComponent },
      { path: 'updateFitnessManagement/:memberId/:gymId', component: UpdateFitnessManagementComponent },
      { path: 'verifyFitnessManagement/:memberId/:gymId', component: UpdateFitnessManagementComponent },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FitnessRoutingModule { }
