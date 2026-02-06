import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PaymentManagementComponent } from './payment-management/payment-management.component';

import { AuthGuard } from 'src/app/shared/services/auth.guard.service';
import { PaymentComponent } from './payment.component';
import { CreatePaymentManagementComponent } from './payment-management/create-payment-management/create-payment-management.component';
import { UpdatePaymentManagementComponent } from './payment-management/update-payment-management/update-payment-management.component';
import { VerifyPaymentManagementComponent } from './payment-management/verify-payment-management/verify-payment-management.component';
import { CustomerManagementComponent } from './customer-management/customer-management.component';

const routes: Routes = [
  {
    path: "",
    component: PaymentComponent,
    children: [
      { path: 'paymentManagement', canActivate:[AuthGuard], component: PaymentManagementComponent },
      { path: 'createPaymentManagement', component: CreatePaymentManagementComponent },
      { path: 'updatePaymentManagement/:transactionId/:customerId/:accountId', component: UpdatePaymentManagementComponent },
      { path: 'verifyPaymentManagement/:transactionId/:customerId/:accountId', component: VerifyPaymentManagementComponent },
      { path: 'customerManagement', canActivate:[AuthGuard], component: CustomerManagementComponent },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PaymentRoutingModule { }
