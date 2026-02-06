//leaves-routing.module.ts
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AdminComponent } from './admin.component';

const routes: Routes = [
  {
    path: '', component: AdminComponent, children: [
      // {
      //   path: 'login', component: LoginComponent
      // },
      { path: 'user', loadChildren: () => import(`./user/user.module`).then(m => m.UserModule) },
      { path: 'liquidity', loadChildren: () => import('./liquidity/liquidity.module').then(m => m.LiquidityModule) },
      { path: 'payment', loadChildren: () => import('./payment/payment.module').then(m => m.PaymentModule) },
      { path: 'fitness', loadChildren: () => import('./fitness/fitness.module').then(m => m.FitnessModule) },

      {
        path: '', redirectTo: 'user', pathMatch: 'full'
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
