import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ScreenIdService } from 'src/app/shared/handler/screen.constant';
import { CommonServiceProvider } from 'src/app/shared/services/common.service';

import { LiquidityMangPara as liquidityModel } from '../../model/liquidity-management-parameter.model';
import { LiquidityManagementParameterService } from '../../services/liquidity-management-parameter.service';

declare var $: any;
declare var jQuery: any;

@Component({
  selector: 'app-create-liq-man-param',
  templateUrl: './create-liq-man-param.component.html',
  styleUrls: ['./create-liq-man-param.component.css']
})
export class CreateLiqManParamComponent implements OnInit {

  tabdata = { pageName: "LIQUIDITY_MANAGEMENT_PARAMETER.LABEL.CREATE", url: "/home/liquidity/createLiqManParam", isPinned: false, isActive: true };
  currentTabbedMenu: any = [];
  currentTab: boolean = false;
  screenPermissions: any = {};
  validationMessage: any = {};
  productTypes: any = [];
  dataObj: liquidityModel = new liquidityModel();
  payHoldFlag:boolean

  constructor(private router: Router, private commonServiceProvider: CommonServiceProvider,
    private liqdtyMangParamService: LiquidityManagementParameterService) {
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
      this.commonServiceProvider.clearPageDataFromLocalStorage(ScreenIdService.screen_list.liquidityManagementParameter, "create");
    }
  }

  savePageDataToLocal() {
    let saveData = this.dataObj;
    this.commonServiceProvider.savePageDataWithencryption(saveData, ScreenIdService.screen_list.liquidityManagementParameter, "create");
  }

  getPageDataFromLocal() {
    let decryptedData: any = {};
    decryptedData = this.commonServiceProvider.getPageDataWithDecryption(ScreenIdService.screen_list.liquidityManagementParameter, "create");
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
      if (item.addFl == "Y") {
        setTimeout(() => {
          this.getServiceIds();
          this.getPageDataFromLocal();
          this.payHoldFlag=false;
        }, 100);
      }
    }, error => { },
    () => { });
  }

  getServiceIds() {
    this.liqdtyMangParamService.getServiceIds().subscribe((item) => {
      this.productTypes = item;
    });
  }

  // addFieldSet() {
  //   this.dataObj.push( new liquidityModel() );
  // }

  // removeFieldSet(index) {
  //   this.dataObj.splice(index, 1);
  //   this.validationMessage = {};
  // }

  create() {
    if(this.payHoldFlag){
      this.dataObj.payHoldStatus="HOLD";
    }else{
      this.dataObj.payHoldStatus="RTC";
    }
    
    this.validationMessage = {};
    // let data: any = {};
    // this.dataObj.forEach((value, index) => data[index] = value);
    this.liqdtyMangParamService.create(this.dataObj).subscribe((item: any) => {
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
    // this.dataObj.push( new liquidityModel() );
  }

}
