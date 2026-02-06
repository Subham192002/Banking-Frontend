import { Component, OnInit } from '@angular/core';
import { PaymentManagement } from '../../model/payment-management';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonServiceProvider } from 'src/app/shared/services/common.service';
import { PaymentManagementService } from '../../services/payment-management.service';
import { ScreenIdService } from 'src/app/shared/handler/screen.constant';

declare var $: any;
declare var jQuery: any;

@Component({
  selector: 'app-verify-payment-management',
  templateUrl: './verify-payment-management.component.html',
  styleUrls: ['./verify-payment-management.component.css']
})
export class VerifyPaymentManagementComponent implements OnInit {

  tabdata = { pageName: "PAYMENT_MANAGEMNET_PARAMETER.LABEL.VERIFY", url: "/home/payment/verifyPaymentManagement", isPinned: false, isActive: true };
  currentTabbedMenu: any = [];
  currentTab: boolean = false;
  screenPermissions: any = {};
  dataObj: PaymentManagement;
  status: string;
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
      this.pymtMangParamService.verifyTransaction(this.dataObj).subscribe((item: any) => {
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
      this.router.navigate(['./home/payment/paymentManagement']);
    }
}
