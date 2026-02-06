//leaves.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing.module';
import { AdminComponent } from './admin.component';
import { HeaderComponent } from './common/header/header.component';
import { SidebarComponent } from './common/sidebar/sidebar.component';
import { FooterComponent } from './common/footer/footer.component';
import { AuthService } from '../auth/services/auth.service';
import { RightSidebarComponent } from './common/rightsidebar/rightsidebar.component';

@NgModule({
  declarations: [
    AdminComponent,
    HeaderComponent,
    SidebarComponent,
    FooterComponent,
    RightSidebarComponent
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
  ],
  providers:[AuthService]
})
export class AdminModule { }
