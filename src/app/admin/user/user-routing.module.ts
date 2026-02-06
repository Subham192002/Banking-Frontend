//balance-routing.module.ts
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { UserComponent } from './user.component';
import { LandingComponent } from './landing/landing.component';
import { CreateUserComponent } from './create/create.component';
import { UpdateUserComponent } from './update/update.component';
import { AuditLogComponent } from './auditlog/auditlog.component';
import { AuditLogHistoryComponent } from './auditlog/auditlog-history/auditlog-history.component';
import { SecurityGroupLandingComponent } from './security-group/landing/landing.component';
import { SecurityGroupUpdateComponent } from './security-group/update/update.component';
import { SecurityGroupCreateComponent } from './security-permission/create/create.component';
import { SecurityPermissionLandingComponent } from './security-permission/landing/landing.component';
import { SecurityUserLogLandingComponent } from './security-user-log/landing/landing.component';
import { SecurityGroupVerifyComponent } from './security-group/verify/verify.component';
import { VerifyComponent } from './verify/verify.component';
import { AuthGuard } from 'src/app/shared/services/auth.guard.service';


const routes: Routes = [
  {
    path: '', component: UserComponent, children: [

      {
        path: 'landing', canActivate:[AuthGuard], component: LandingComponent
      },
      {
        path: 'create', component: CreateUserComponent
      },
      {
        path: 'update/:id', component: UpdateUserComponent
      },
      {
        path: 'verify/:id', component: VerifyComponent
      },
      {
        path: 'auditlog', canActivate:[AuthGuard], component: AuditLogComponent
      },
      {
        path: 'auditloghistory/:sid/:fid/:uid/:time', component: AuditLogHistoryComponent
      },
      {
        path: 'securityGroupLanding', canActivate:[AuthGuard], component: SecurityGroupLandingComponent
      },
      {
        path: 'securityGroupUpdate/:id', component: SecurityGroupUpdateComponent
      },
      {
        path: 'securityGroupCreate', component: SecurityGroupCreateComponent
      },
      {
        path: 'securityGroupVerify/:id', component: SecurityGroupVerifyComponent
      },
      {
        path: 'securityPermissionLanding', canActivate:[AuthGuard], component: SecurityPermissionLandingComponent
      },
      {
        path: 'securityUserLogLanding', canActivate:[AuthGuard], component: SecurityUserLogLandingComponent
      },
      {
        path: '', redirectTo: 'landing', pathMatch: 'full'
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UserRoutingModule { }
