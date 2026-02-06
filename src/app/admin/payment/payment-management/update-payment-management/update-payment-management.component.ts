import { Component, OnInit } from '@angular/core';
import { PaymentManagement } from '../../model/payment-management';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonServiceProvider } from 'src/app/shared/services/common.service';
import { PaymentManagementService } from '../../services/payment-management.service';
import { ScreenIdService } from 'src/app/shared/handler/screen.constant';

declare var $: any;
declare var jQuery: any;
@Component({
  selector: 'app-update-payment-management',
  templateUrl: './update-payment-management.component.html',
  styleUrls: ['./update-payment-management.component.css']
})
export class UpdatePaymentManagementComponent implements OnInit {

  
  tabdata = { pageName: "PAYMENT_MANAGEMNET_PARAMETER.LABEL.UPDATE", url: "/home/liquidity/updateLiqManParam", isPinned: false, isActive: true };
  currentTabbedMenu: any = [];
  currentTab: boolean = false;
  screenPermissions: any = {};
  validationMessage: any = {};
  transactionTypes: any=[];
  paymentTypes: any=[];
  dataObj: PaymentManagement;
  payHoldFlag:boolean;

  constructor(private router: Router, private commonServiceProvider: CommonServiceProvider,  private route: ActivatedRoute,
    private pymtMangParamService: PaymentManagementService) {
      this.dataObj = new PaymentManagement();
      let transactionId = this.route.snapshot.paramMap.get('transactionId');
      let customerId = this.route.snapshot.paramMap.get('customerId');
      let accountId = this.route.snapshot.paramMap.get('accountId');

      this.tabdata.url = this.tabdata.url + "/" + transactionId + "/" + customerId + "/" + accountId;

      this.dataObj.transactionId = window.atob(transactionId);
      this.dataObj.customerId = window.atob(customerId);
      this.dataObj.accountId = window.atob(accountId);
    }

    ngOnInit(): void {
      this.checkAndGetScreenPermission();
      this.getTransactionTypes();
      this.getPaymentTypes();
    }

    getTransactionTypes(){
      this.pymtMangParamService.getTransactionTypes().subscribe(data=>{ 
          this.transactionTypes=data;
        })
    }

    getPaymentTypes(){
      this.pymtMangParamService.getPaymentMethods().subscribe(data=>{ 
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
        this.commonServiceProvider.clearPageDataFromLocalStorage(ScreenIdService.screen_list.paymentManagement, "update");
      }
    }

    savePageDataToLocal() {
      let saveData = this.dataObj;
      this.commonServiceProvider.savePageDataWithencryption(saveData, ScreenIdService.screen_list.paymentManagement, "update");
    }

    getPageDataFromLocal() {
      let decryptedData: any = {};
      decryptedData = this.commonServiceProvider.getPageDataWithDecryption(ScreenIdService.screen_list.paymentManagement, "update");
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
      this.commonServiceProvider.GetsecurityScreenPermission(item.groupId, ScreenIdService.screen_list.paymentManagement).subscribe((item: any) => {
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
    this.pymtMangParamService.getTransaction(this.dataObj.transactionId,this.dataObj.customerId,this.dataObj.accountId).subscribe((item) => {
      if (item) {
        this.dataObj = item;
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
    this.pymtMangParamService.updateTransaction(this.dataObj).subscribe((item: any) => {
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
    this.router.navigate(['./home/payment/paymentManagement']);
  }

  clear() {
    const { transactionId, customerId, accountId,referenceNumber } = this.dataObj;
    this.validationMessage = {};
    this.dataObj = new PaymentManagement();
    this.dataObj.transactionId = transactionId;
    this.dataObj.customerId = customerId;
    this.dataObj.accountId = accountId;
    this.dataObj.referenceNumber=referenceNumber;
  }
}
