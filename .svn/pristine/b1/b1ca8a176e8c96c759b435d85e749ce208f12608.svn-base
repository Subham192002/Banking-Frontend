import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ScreenIdService } from 'src/app/shared/handler/screen.constant';
import { AppConfigurationServiceProvider } from 'src/app/shared/services/app.configuration.service';
import { CommonServiceProvider } from 'src/app/shared/services/common.service';
import { samaCollateral } from '../../model/sama-collateral.model';
import { SamaCollateralService } from '../../services/sama-collateral.service';

declare var jQuery: any;
declare var $: any;
@Component({
  selector: 'app-create-sama-collateral',
  templateUrl: './create-sama-collateral.component.html',
  styleUrls: ['./create-sama-collateral.component.css']
})
export class CreateSamaCollateralComponent implements OnInit {

  constructor( private samaCollateralService: SamaCollateralService,private route: ActivatedRoute, private _app_config_service: AppConfigurationServiceProvider, private router: Router, private toastr: ToastrService, private commonServiceProvider: CommonServiceProvider) { }
  tabdata = { pageName: "SAMACOL.DISPLAY.CREATE_TAB", url: "/home/liquidity/createSAMACollateral", isPinned: false, isActive: true };
  screenPermissions: any = {};
  validationMessage: any = {};
  samaCollateralCreateObj: samaCollateral = new samaCollateral();


  currentTabbedMenu: any = [];
  currentTab: boolean = false;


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
      this.commonServiceProvider.clearPageDataFromLocalStorage(ScreenIdService.screen_list.samaCollateral, "Create");
      // localStorage.setItem(ScreenIdService.screen_list.securityUser + "-List-" + "Data", null);
    }

  }
  savePageDataToLocal() {
    let saveData =
    {
      samaCollateralCreateObj: this.samaCollateralCreateObj,
      // currencyCode: this.currencyCode,




    }

    this.commonServiceProvider.savePageDataWithencryption(saveData, ScreenIdService.screen_list.samaCollateral, "Create");
  }
  checkAndGetScreenPermission() {
    let userDetails = this.commonServiceProvider.userInfo;
    if (Object.keys(userDetails).length === 0) {
      this.commonServiceProvider.GetLoggedInUser().subscribe((item: any) => {
        this.getscreenButtonsActions(item);
      }, error => {


      }, () => {
      });
    } else {
      this.getscreenButtonsActions(userDetails)
    }
  }

  getscreenButtonsActions(userinfo) {
    this.commonServiceProvider.GetsecurityScreenPermission(userinfo.groupId, ScreenIdService.screen_list.samaCollateral).subscribe((item: any) => {
      this.screenPermissions = item;
      if (item.addFl == 'Y') {
        setTimeout(() => {

          this.getPageDataFromLocal();


          // this.setNgAfterViewOnItCustom();
        }, 100);
      }
    }, error => {
      //console.log(error.message);

    }, () => {
    });
  }
  getPageDataFromLocal() {
    // let localStorageEncryptedData = localStorage.getItem(this._app_config_service.getAppName() + "-" + ScreenIdService.screen_list.securityUser + "-List-" + "Data");

    let decryptedData: any = {};
    decryptedData = this.commonServiceProvider.getPageDataWithDecryption(ScreenIdService.screen_list.samaCollateral, "Create");
    if (!jQuery.isEmptyObject(decryptedData)) {
      this.samaCollateralCreateObj = decryptedData.samaCollateralCreateObj;


      // this.currencyCode = decryptedData.currencyCode;

    }
  }

  clear() {

    this.validationMessage = {};
    $("#idAmount").val("0");
    $('#idProductId').val('');
    $('#idValueDate').val('');
    $("#idColPldgSama").val("0");
    $("#idColPldsAnci").val("0");
    $("#idCommittedCrline").val("0");
    $("#idSamaReserve").val("0");
    $("#idSecuredCrline").val("0");
    $("#idunLiquidAssets").val("0");
    $("#idOthers").val("0");
    $("#idBalanceWithOtherBank").val("0");



  }

  backToList() {
    this.router.navigate(['./home/liquidity/samaCollateral']);
    this.validationMessage = {};

  }

  changeDate(e){
    if(!$("#idValueDate").val()){
      $("#idValueDate").val(e);
    }else {
      this.samaCollateralCreateObj.valueDate = $("#idValueDate").val();
    }
  }

  create() {
    this.validationMessage = {};
    this.samaCollateralCreateObj.valueDate = $("#idValueDate").val();


    this.samaCollateralService.CreateSAMACollateral(this.samaCollateralCreateObj).subscribe((item: any) => {
      if (item.code.toLowerCase() == "success") {
        // this.clear();
        this.commonServiceProvider.ShowToasts('SAMA Collateral', 'Create', item.message, 'Success');
        this.clear();
      } else {
        if (item.details) {
          item.details.forEach(element => {
            var key = Object.keys(element)[0];
            this.validationMessage[key] = element[key];
          });
        }

        this.commonServiceProvider.ShowToasts('SAMA Collateral', 'Create', item.message, 'Danger');
      }
    }, error => {
    }, () => {
    });

  }

}
