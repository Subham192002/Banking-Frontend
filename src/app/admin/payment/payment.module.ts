import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { PaymentRoutingModule } from "./payment-routing.module";
import { PaymentComponent } from "./payment.component";
import { PaymentManagementComponent } from "./payment-management/payment-management.component";
import { SharedModule } from "src/app/shared/shared.module";
import { AuthGuard } from "src/app/shared/services/auth.guard.service";
import { CreatePaymentManagementComponent } from "./payment-management/create-payment-management/create-payment-management.component";
import { UpdatePaymentManagementComponent } from "./payment-management/update-payment-management/update-payment-management.component";
import { VerifyPaymentManagementComponent } from "./payment-management/verify-payment-management/verify-payment-management.component";
import { NgxDaterangepickerMd } from "ngx-daterangepicker-material";
import { CustomerManagementComponent } from './customer-management/customer-management.component';


@NgModule({
  declarations: [
    PaymentComponent,
    PaymentManagementComponent,
    CreatePaymentManagementComponent,
    UpdatePaymentManagementComponent,
    VerifyPaymentManagementComponent,
    CustomerManagementComponent,
   
  ],
  imports: [
    CommonModule,
    PaymentRoutingModule,
    SharedModule.forRoot(),
    NgxDaterangepickerMd.forRoot(),
  ],
  providers: [AuthGuard],
})
export class PaymentModule {}
