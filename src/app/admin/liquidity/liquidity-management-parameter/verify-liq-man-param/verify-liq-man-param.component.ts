import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ScreenIdService } from 'src/app/shared/handler/screen.constant';
import { CommonServiceProvider } from 'src/app/shared/services/common.service';

import { LiquidityMangPara as liquidityModel } from '../../model/liquidity-management-parameter.model';
import { LiquidityMangParaPK as liquidityModelPk } from '../../model/liquidity-management-parameter-pk.model';
import { LiquidityManagementParameterService } from '../../services/liquidity-management-parameter.service';

declare var $: any;
declare var jQuery: any;

@Component({
  selector: 'app-verify-liq-man-param',
  templateUrl: './verify-liq-man-param.component.html',
  styleUrls: ['./verify-liq-man-param.component.css']
})
export class VerifyLiqManParamComponent implements OnInit {

  tabdata = { pageName: "LIQUIDITY_MANAGEMENT_PARAMETER.LABEL.VERIFY", url: "/home/liquidity/verifyLiqManParam", isPinned: false, isActive: true };
  currentTabbedMenu: any = [];
  currentTab: boolean = false;
  screenPermissions: any = {};
  dataObj: liquidityModel;
  dataObjPk: liquidityModelPk;
  status: string;
  payHoldFlag:boolean;

  constructor(private router: Router, private commonServiceProvider: CommonServiceProvider,  private route: ActivatedRoute,
    private liqdtyMangParamService: LiquidityManagementParameterService) {
      this.dataObj = new liquidityModel();
      this.dataObjPk = new liquidityModelPk();
      let bankId = this.route.snapshot.paramMap.get('bankId');
      let productType = this.route.snapshot.paramMap.get('productType');
      let currencyCode = this.route.snapshot.paramMap.get('currencyCode');

      this.tabdata.url = this.tabdata.url + "/" + bankId + "/" + productType + "/" + currencyCode;

      this.dataObjPk.bankId = window.atob(bankId);
      this.dataObjPk.productType = window.atob(productType);
      this.dataObjPk.currencyCode = window.atob(currencyCode);
    }

  ngOnInit(): void {
    this.checkAndGetScreenPermission();
  }

  checkAndGetScreenPermission() {
    let userDetails = this.commonServiceProvider.userInfo;
    if (Object.keys(userDetails).length === 0) {
      this.commonServiceProvider.GetLoggedInUser().subscribe((item: any) => {
        this.getscreenButtonsActions(item);
      }, error => { },
      () => { });
    } else {
      this.getscreenButtonsActions(userDetails)
    }
  }

  getscreenButtonsActions(item) {
    this.commonServiceProvider.GetsecurityScreenPermission(item.groupId, ScreenIdService.screen_list.liquidityManagementParameter).subscribe((item: any) => {
      this.screenPermissions = item;
      if (item.verFl == "Y") {
        setTimeout(() => {
          this.getData();
        }, 100);
      }
    }, error => { },
    () => { });
  }

  getData() {
    this.liqdtyMangParamService.getData(this.dataObjPk).subscribe((item) => {
      if (item) {
        this.dataObj = item;
        if(this.dataObj.payHoldStatus.toLocaleUpperCase().trim()==="HOLD"){
          this.payHoldFlag=true;
        }else{
          this.payHoldFlag=false;
        }
        if (this.dataObj.status.toLowerCase() == "processd") {
          this.status = "Pending Approval";
        } else if (this.dataObj.status.toLowerCase() == "verified") {
          this.status = "Approved";
        } else if (this.dataObj.status.toLowerCase() == "deleted")  {
          this.status = "Deleted";
        } else {
          this.status = this.dataObj.status;
        }
      }
      if (item.code && item.code.toLowerCase != 'success') {
        this.commonServiceProvider.ShowToasts('', '', item.message, 'Danger');
      }
    }, (err) => {
      this.commonServiceProvider.ShowToasts('', '', "An Error Occurred.", 'Danger')
    });
  }

  verifyModal(){
    $("#verify-LiqManParam-modal").modal("show");
  }

  verifyConfirm() {
    this.liqdtyMangParamService.verify(this.dataObj.id).subscribe((item: any) => {
      $("#verify-LiqManParam-modal").modal("hide");
      if (item.code.toLowerCase() == "success") {
        this.commonServiceProvider.ShowToasts('', '', item.message, 'Success');
        this.backToList();
      } else  {
        this.commonServiceProvider.ShowToasts('', '', item.message, 'Danger');
      }
    }, error => {
      this.commonServiceProvider.ShowToasts("", "", error.message, "Danger");
    },
    () => { });
  }

  verifyCancel() {
    $("#verify-LiqManParam-modal").modal("hide");
  }

  backToList() {
    this.router.navigate(['./home/liquidity/liquidityManagementParameter']);
  }

}
