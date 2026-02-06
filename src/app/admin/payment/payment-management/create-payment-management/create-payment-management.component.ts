import { Component, OnInit } from '@angular/core';
import { PaymentManagement } from '../../model/payment-management';
import { Router } from '@angular/router';
import { CommonServiceProvider } from 'src/app/shared/services/common.service';
import { PaymentManagementService } from '../../services/payment-management.service';
import { ScreenIdService } from 'src/app/shared/handler/screen.constant';
declare var $: any;
declare var jQuery: any;

@Component({
  selector: 'app-create-payment-management',
  templateUrl: './create-payment-management.component.html',
  styleUrls: ['./create-payment-management.component.css']
})
export class CreatePaymentManagementComponent implements OnInit {


  
  tabdata = { pageName: "PAYMENT_MANAGEMNET_PARAMETER.LABEL.CREATE", url: "/home/payment/createPaymentMangement", isPinned: false, isActive: true };
  currentTabbedMenu: any = [];
  currentTab: boolean = false;
  screenPermissions: any = {};
  validationMessage: any = {};
  transactionTypes: any=[];
  paymentTypes: any=[];
  dataObj: PaymentManagement = new PaymentManagement();
  payHoldFlag:boolean
  

  
  constructor(private router: Router, private commonServiceProvider: CommonServiceProvider,
    private paymtMgmtParamService: PaymentManagementService) {
    }

    ngOnInit(): void {
      this.checkAndGetScreenPermission();
      this.getTransactionTypes();
      this.getPaymentTypes();
    }

    getTransactionTypes(){
      this.paymtMgmtParamService.getTransactionTypes().subscribe(data=>{ 
          this.transactionTypes=data;
        })
    }

    getPaymentTypes(){
      this.paymtMgmtParamService.getPaymentMethods().subscribe(data=>{ 
          this.paymentTypes=data;
        })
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
        this.commonServiceProvider.clearPageDataFromLocalStorage(
          ScreenIdService.screen_list.paymentManagement,
          "create"
        );
      }
    }
    savePageDataToLocal() {
      let saveData = this.dataObj;
      this.commonServiceProvider.savePageDataWithencryption(
        saveData,
        ScreenIdService.screen_list.paymentManagement,
        "create"
      );
    }

    getPageDataFromLocal() {
      let decryptedData: any = {};
      decryptedData = this.commonServiceProvider.getPageDataWithDecryption(
        ScreenIdService.screen_list.paymentManagement,
        "create"
      );
      if (!jQuery.isEmptyObject(decryptedData)) {
        this.dataObj = decryptedData;
      }
    }

    checkAndGetScreenPermission() {
      let userDetails = this.commonServiceProvider.userInfo;
      if (Object.keys(userDetails).length === 0) {
        this.commonServiceProvider.GetLoggedInUser().subscribe(
          (item: any) => {
            this.getscreenButtonsActions(item);
          },
          (error) => {},
          () => {}
        );
      } else {
        this.getscreenButtonsActions(userDetails);
      }
    }

    getscreenButtonsActions(item) {
      this.commonServiceProvider
        .GetsecurityScreenPermission(
          item.groupId,
          ScreenIdService.screen_list.paymentManagement
        )
        .subscribe(
          (item: any) => {
            this.screenPermissions = item;
            if (item.addFl == "Y") {
              setTimeout(() => {
               // this.getServiceIds();
                this.getPageDataFromLocal();
                this.payHoldFlag = false;
              }, 100);
            }
          },
          (error) => {},
          () => {}
        );
    }

    // getServiceIds() {
    //   this.paymtMgmtParamService
    //     .getServiceIds()
    //     .subscribe((item) => {
    //       this.transactionType = item;
    //     });
    // }

    create() {
      this.validationMessage = {};
      // let data: any = {};
      // this.dataObj.forEach((value, index) => data[index] = value);
      this.paymtMgmtParamService.createTransaction(this.dataObj).subscribe(
        (item: any) => {
          if (item.code.toLowerCase() == "success") {
            this.commonServiceProvider.ShowToasts('', '', item.message, 'Success');
            this.backToList();
          } else {
            if (item.details) {
              item.details.forEach((element) => {
                var key = Object.keys(element)[0];
                this.validationMessage[key] = element[key];
              });
            }
            this.commonServiceProvider.ShowToasts('', '', item.message, 'Danger');
          }
        },
        (error) => {
          this.commonServiceProvider.ShowToasts('', '', error.message, 'Danger');
        },
        () => {}
      );
    }

    backToList() {
      this.router.navigate(["./home/payment/paymentManagement"]);
    }

    clear() {
      this.validationMessage = {};
      this.dataObj = new PaymentManagement();
      
    }

}
