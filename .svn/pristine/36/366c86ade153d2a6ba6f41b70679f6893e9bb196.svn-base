import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';

import { SharedModule } from 'src/app/shared/shared.module';
import { AuthGuard } from 'src/app/shared/services/auth.guard.service';
import { LiquidityRoutingModule } from './liquidity-routing.module';
import { LiquidityComponent } from './liquidity.component';
import { LiquidityManagementParameterComponent } from './liquidity-management-parameter/liquidity-management-parameter.component';
import { CreateLiqManParamComponent } from './liquidity-management-parameter/create-liq-man-param/create-liq-man-param.component';
import { UpdateLiqManParamComponent } from './liquidity-management-parameter/update-liq-man-param/update-liq-man-param.component';
import { VerifyLiqManParamComponent } from './liquidity-management-parameter/verify-liq-man-param/verify-liq-man-param.component';
import { DashBoardComponent } from './dash-board/dash-board.component';

import { SamaCollateralComponent } from './sama-collateral/sama-collateral.component';
import { NgxDaterangepickerMd } from 'ngx-daterangepicker-material';
import { CreateSamaCollateralComponent } from './sama-collateral/create-sama-collateral/create-sama-collateral.component';
import { UpdateSamaCollateralComponent } from './sama-collateral/update-sama-collateral/update-sama-collateral.component';
import { VerifySamaCollateralComponent } from './sama-collateral/verify-sama-collateral/verify-sama-collateral.component';
import { SamaLiquidityReportComponent } from './sama-liquidity-report/sama-liquidity-report.component';
import { TransactionDetailsComponent } from './transaction-details/transaction-details.component';

// import { ChartsModule } from 'ng2-charts';




@NgModule({
  declarations: [
    LiquidityComponent,
    LiquidityManagementParameterComponent,
    CreateLiqManParamComponent,
    UpdateLiqManParamComponent,
    VerifyLiqManParamComponent,
    DashBoardComponent,
    SamaCollateralComponent,
    CreateSamaCollateralComponent,
    UpdateSamaCollateralComponent,
    VerifySamaCollateralComponent,
    SamaLiquidityReportComponent,
    TransactionDetailsComponent
  ],
  imports: [
    CommonModule,
    LiquidityRoutingModule,
    SharedModule.forRoot(),
    NgxDaterangepickerMd.forRoot(),
    // ChartsModule
  ],
  providers:[AuthGuard,DatePipe]
})
export class LiquidityModule { }
