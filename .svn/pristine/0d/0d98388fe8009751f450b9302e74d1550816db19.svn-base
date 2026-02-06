import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AuthGuard } from "src/app/shared/services/auth.guard.service";
import { LiquidityComponent } from './liquidity.component';
import { LiquidityManagementParameterComponent } from './liquidity-management-parameter/liquidity-management-parameter.component';
import { CreateLiqManParamComponent } from './liquidity-management-parameter/create-liq-man-param/create-liq-man-param.component';
import { UpdateLiqManParamComponent } from './liquidity-management-parameter/update-liq-man-param/update-liq-man-param.component';
import { VerifyLiqManParamComponent } from './liquidity-management-parameter/verify-liq-man-param/verify-liq-man-param.component';
import { DashBoardComponent } from './dash-board/dash-board.component';
import { SamaCollateralComponent } from './sama-collateral/sama-collateral.component';
import { CreateSamaCollateralComponent } from './sama-collateral/create-sama-collateral/create-sama-collateral.component';
import { UpdateSamaCollateralComponent } from './sama-collateral/update-sama-collateral/update-sama-collateral.component';
import { VerifySamaCollateralComponent } from './sama-collateral/verify-sama-collateral/verify-sama-collateral.component';
import { SamaLiquidityReportComponent } from './sama-liquidity-report/sama-liquidity-report.component';
import { TransactionDetailsComponent } from './transaction-details/transaction-details.component';


const routes: Routes = [
  {
    path: "",
    component: LiquidityComponent,
    children: [
      { path: 'liquidityManagementParameter', canActivate:[AuthGuard], component: LiquidityManagementParameterComponent },
      { path: "samaCollateral", canActivate:[AuthGuard], component: SamaCollateralComponent},
      { path: 'createLiqManParam', component: CreateLiqManParamComponent },
      { path: 'updateLiqManParam/:bankId/:productType/:currencyCode', component: UpdateLiqManParamComponent },
      { path: 'verifyLiqManParam/:bankId/:productType/:currencyCode', component: VerifyLiqManParamComponent },
      { path: 'dashBoard', canActivate: [AuthGuard], component: DashBoardComponent },
      { path: '', redirectTo: 'dashBoard', pathMatch: 'full' },
      {
        path: "createSAMACollateral", component: CreateSamaCollateralComponent
      },
      {
        path: "updateSAMACollateral/:bankidId/:productId/:valueDate/:timeStamp", component: UpdateSamaCollateralComponent
      },
      {
        path: "verifySAMACollateral/:bankidId/:productId/:valueDate/:timeStamp", component: VerifySamaCollateralComponent
      },
      { path: 'samaLiquidityReport',canActivate:[AuthGuard], component: SamaLiquidityReportComponent },
      // { path: 'transactionDetails', canActivate: [AuthGuard],component: TransactionDetailsComponent },
      { path: 'transactionDetails/:startPoint/:endPoint', component: TransactionDetailsComponent },

    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LiquidityRoutingModule { }
