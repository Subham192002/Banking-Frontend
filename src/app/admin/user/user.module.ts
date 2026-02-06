//balance.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UserRoutingModule } from './user-routing.module';

//import { ProfileComponent } from './profile/profile.component';
import { UserComponent } from './user.component';
import { HighlightDirective } from './directives/redcolor.directive';
import { UserService } from './services/user.service';
import { SharedModule } from 'src/app/shared/shared.module';
import { LandingComponent } from './landing/landing.component';
import { UpdateUserComponent } from './update/update.component';
import { CreateUserComponent } from './create/create.component';
//import { MappingToolComponent } from './mappingtool/mappingtool.component';
//import { TreeView } from './mappingtool/tree-view.component';
import { AuditLogHistoryComponent } from './auditlog/auditlog-history/auditlog-history.component';
import { AuditLogComponent } from './auditlog/auditlog.component';
import { SecurityGroupLandingComponent } from './security-group/landing/landing.component';
import { SecurityGroupUpdateComponent } from './security-group/update/update.component';
import { SecurityGroupCreateComponent } from './security-permission/create/create.component';
import { SecurityPermissionLandingComponent } from './security-permission/landing/landing.component';
import { SecurityUserLogLandingComponent } from './security-user-log/landing/landing.component';
import { UserLogService } from './services/user-log.service';
import { SecurityPermissionService } from './services/security-permission.service';
import { SecurityGroupService } from './services/security-group.service';
import { NgxDaterangepickerMd } from 'ngx-daterangepicker-material';
import { FormsModule } from '@angular/forms';
import { SecurityGroupVerifyComponent } from './security-group/verify/verify.component';
import { VerifyComponent } from './verify/verify.component';
import { AuthGuard } from 'src/app/shared/services/auth.guard.service';
//import { WorkflowService } from './services/workflow.service';
//import { ListComponent } from './mappingtool/maintenance/list.component';


@NgModule({
  declarations: [
    LandingComponent,
    UpdateUserComponent,
    CreateUserComponent,
    UserComponent,
    HighlightDirective,
    AuditLogHistoryComponent,
    AuditLogComponent,
    SecurityGroupLandingComponent,
    SecurityGroupUpdateComponent,
    SecurityGroupCreateComponent,
    SecurityPermissionLandingComponent,
    SecurityUserLogLandingComponent,
    SecurityGroupVerifyComponent,
    VerifyComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    UserRoutingModule,
    SharedModule.forRoot(),
    NgxDaterangepickerMd.forRoot()

  ],
  providers:[UserService,UserLogService,SecurityPermissionService,SecurityGroupService, AuthGuard]
})
export class UserModule { }
