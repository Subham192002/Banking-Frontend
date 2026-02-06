import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import * as moment from 'moment';
import { ToastrService } from 'ngx-toastr';
import { ScreenIdService } from 'src/app/shared/handler/screen.constant';
import { AppConfigurationServiceProvider } from 'src/app/shared/services/app.configuration.service';
import { CommonServiceProvider } from 'src/app/shared/services/common.service';
import { samaCollateralPk } from '../../model/sama-collateral-pk.model';
import { samaCollateral } from '../../model/sama-collateral.model';
import { SamaCollateralService } from '../../services/sama-collateral.service';

declare var jQuery: any;
declare var $: any;
@Component({
  selector: 'app-verify-sama-collateral',
  templateUrl: './verify-sama-collateral.component.html',
  styleUrls: ['./verify-sama-collateral.component.css']
})
export class VerifySamaCollateralComponent implements OnInit {

  constructor( private samaCollateralService: SamaCollateralService,private route: ActivatedRoute, private _app_config_service: AppConfigurationServiceProvider, private router: Router, private toastr: ToastrService, private commonServiceProvider: CommonServiceProvider, public datepipe: DatePipe) {
    this.selectedBankId =  this.route.snapshot.paramMap.get('bankidId');
    this.selectedProductId =  this.route.snapshot.paramMap.get('productId');
    this.selectedValueDate =  this.route.snapshot.paramMap.get('valueDate');
    this.selectedTimeStamp =  this.route.snapshot.paramMap.get('timeStamp');

    this.tabdata.url = this.tabdata.url +'/'+ this.route.snapshot.paramMap.get('bankidId')+'/'+this.route.snapshot.paramMap.get('productId')+'/'+this.route.snapshot.paramMap.get('valueDate')+'/'+this.route.snapshot.paramMap.get('timeStamp');
  }
  tabdata = { pageName: "SAMACOL.DISPLAY.VERIFY_TAB", url: "/home/liquidity/verifySAMACollateral", isPinned: false, isActive: true };
  screenPermissions: any = {};

  // samaCollateralPK:samaCollateralPk = new samaCollateralPk();
  samaCollateralPK:samaCollateralPk = new samaCollateralPk();
  selectedBankId: any;
  selectedProductId: any;
  selectedValueDate: any;
  selectedTimeStamp: any;
  samaCollateralCreateObj: samaCollateral = new samaCollateral();
  validationMessage: any = {};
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

  savePageDataToLocal() {
    let saveData =
    {
      samaCollateralCreateObj: this.samaCollateralCreateObj,
      // currencyCode: this.currencyCode,




    }

    this.commonServiceProvider.savePageDataWithencryption(saveData, ScreenIdService.screen_list.samaCollateral, "Create");
  }

  getscreenButtonsActions(userinfo) {
    this.commonServiceProvider.GetsecurityScreenPermission(userinfo.groupId, ScreenIdService.screen_list.samaCollateral).subscribe((item: any) => {
      this.screenPermissions = item;
      if (item.verFl == 'Y') {
        setTimeout(() => {
          this.getById();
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
      this.samaCollateralCreateObj = decryptedData.bankBulkCreateObj;


      // this.currencyCode = decryptedData.currencyCode;

    }
  }


  backToList() {
    this.router.navigate(['./home/liquidity/samaCollateral']);
    this.validationMessage = {};

  }

  verify(){
    this.samaCollateralPK.bankidId=this.samaCollateralCreateObj.bankidId;
    this.samaCollateralPK.productId=this.samaCollateralCreateObj.productId;
    this.samaCollateralPK.valueDate=this.samaCollateralCreateObj.valueDate;
    this.samaCollateralPK.timeStamp=this.samaCollateralCreateObj.timeStamp;

    this.samaCollateralService.verifySAMACollateral(this.samaCollateralPK).subscribe((item: any) => {
      if (item.code == "SUCCESS") {
        this.commonServiceProvider.ShowToasts('SAMA Collateral', 'Verify', item.message, 'Success');

    this.backToList();

      } else {
        if (item.details) {
          item.details.forEach(element => {
            var key = Object.keys(element)[0];
            // this.validationMessage[key] = element[key];
          });
        }
        this.commonServiceProvider.ShowToasts('SAMA Collateral', 'Verify', item.message, 'Danger');
      }
    }, e => {
      console.log(e.message);

    }, () => {
    });
    $("#verify-instruction-modal").modal("hide");
    this.backToList();

  }
  verifyModal(){
    $("#verify-instruction-modal").modal("show");
  }
  cancelVerify(){
    $("#verify-instruction-modal").modal("hide");
  }

  clear()
  {}

  formatDateTime(data) {
    return data ? moment(data).format("YYYY-DD-MM HH:mm:ss") : "";
  }


  getById()
  {


    this.samaCollateralService.getSAMACollateralById(this.selectedBankId,this.selectedProductId,this.selectedValueDate,this.selectedTimeStamp)
    .subscribe(
      (item: any) => {
        this. samaCollateralCreateObj = item;
        // this.businessDateObjCopy = Object.assign({}, item);


       if (item) {
        this.getPageDataFromLocal();

        }
        if (item.code && item.code.toLowerCase != "success") {
          this.commonServiceProvider.ShowToasts("SAMA Collateral", "", item.message, "Danger");
        }
      },
      (e) => {
      //  console.log(e.message);
      },
      () => {
      }
    );
  }



}
