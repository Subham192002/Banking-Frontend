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
  selector: 'app-update-liq-man-param',
  templateUrl: './update-liq-man-param.component.html',
  styleUrls: ['./update-liq-man-param.component.css']
})
export class UpdateLiqManParamComponent implements OnInit {

  tabdata = { pageName: "LIQUIDITY_MANAGEMENT_PARAMETER.LABEL.UPDATE", url: "/home/liquidity/updateLiqManParam", isPinned: false, isActive: true };
  currentTabbedMenu: any = [];
  currentTab: boolean = false;
  screenPermissions: any = {};
  validationMessage: any = {};
  dataObj: liquidityModel;
  dataObjPk: liquidityModelPk;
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

  public ngOnDestroy() {
    this.currentTabbedMenu = this.commonServiceProvider.getTabDetails();
    if (this.currentTabbedMenu != null) {
      for (let index = 0; index < this.currentTabbedMenu.length; index++) {
        if (this.currentTabbedMenu[index].url == this.tabdata.url) {
          this.currentTab = true;
          break;
        }
      }
    }
    if (this.currentTab) {
      this.savePageDataToLocal();
    } else {
      this.commonServiceProvider.clearPageDataFromLocalStorage(ScreenIdService.screen_list.liquidityManagementParameter, "update");
    }
  }

  savePageDataToLocal() {
    let saveData = this.dataObj;
    this.commonServiceProvider.savePageDataWithencryption(saveData, ScreenIdService.screen_list.liquidityManagementParameter, "update");
  }

  getPageDataFromLocal() {
    let decryptedData: any = {};
    decryptedData = this.commonServiceProvider.getPageDataWithDecryption(ScreenIdService.screen_list.liquidityManagementParameter, "update");
    if (!jQuery.isEmptyObject(decryptedData)) {
      this.dataObj = decryptedData;
    }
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
      if (item.updFl == "Y") {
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
      }
      this.getPageDataFromLocal();
      if (item.code && item.code.toLowerCase != 'success') {
        this.commonServiceProvider.ShowToasts('', '', item.message, 'Danger');
      }
    }, (err) => {
      this.commonServiceProvider.ShowToasts('', '', "An Error Occurred.", 'Danger')
    });
  }

  update() {
    this.validationMessage = {};
    if(this.payHoldFlag){
      this.dataObj.payHoldStatus="HOLD";
    }else{
      this.dataObj.payHoldStatus="RTC";
    }
    this.liqdtyMangParamService.update(this.dataObj).subscribe((item: any) => {
      if (item.code.toLowerCase() == "success") {
        this.commonServiceProvider.ShowToasts('', '', item.message, 'Success');
        this.backToList();
      } else {
        if (item.details) {
          item.details.forEach(element => {
            var key = Object.keys(element)[0];
            this.validationMessage[key] = element[key];
          });
        }
        this.commonServiceProvider.ShowToasts('', '', item.message, 'Danger');
      }
    }, error => {
      this.commonServiceProvider.ShowToasts("", "", error.message, "Danger");
    },
    () => { });
  }

  backToList() {
    this.router.navigate(['./home/liquidity/liquidityManagementParameter']);
  }

  clear() {
    this.validationMessage = {};
    this.dataObj = new liquidityModel();
    this.dataObj.id = this.dataObjPk;
  }

}
