import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { ToastrService } from 'ngx-toastr';
import { CommonServiceProvider } from "src/app/shared/services/common.service";
import { TableConfig } from "../../common/models/table-config.model";
import { StatusCountModel } from "../../common/models/status-count-model";

import { AppConfigurationServiceProvider } from "src/app/shared/services/app.configuration.service";
import { PaymentManagementParaSearch } from "../model/payment-management-para-search";
import { PaymentManagementService } from "../services/payment-management.service";
import { ScreenIdService } from "src/app/shared/handler/screen.constant";
import { PaymentManagement } from "../model/payment-management";

declare var $: any;
declare var jQuery: any;

@Component({
  selector: "app-payment-management",
  templateUrl: "./payment-management.component.html",
  styleUrls: ["./payment-management.component.css"],
})
export class PaymentManagementComponent implements OnInit {

  dataTableUrl: string;
  tabdata = {
    pageName: "TABNAME.PAYMENT_MANAGEMNET_PARAMETER",
    url: "/home/payment/paymentManagement",
    isPinned: false,
    isActive: true,
  };
  currentTabbedMenu: any = [];
  currentTab: boolean = false;
  tableConfigOb: TableConfig = new TableConfig();
  screenPermissions: any = {};
  searchObj: PaymentManagementParaSearch = new PaymentManagementParaSearch();
  valueDate: any;
  coloumDropdown: boolean = false;
  statusCountList: StatusCountModel = new StatusCountModel();
  paymtMangParamTable: any;
  transactionId: any;
  statusList: any;
  customerId: any;
  selectedForDelete: PaymentManagement = new PaymentManagement();
  transactionTypes: any[] = [];
  paymentTypes: any = [];

  initialHead: HeaderConfig[] = [
    { name: "TRANSACTION_ID", isSelected: false },
    { name: "CUSTOMER_ID", isSelected: false },
    { name: "ACCOUNT_ID", isSelected: false },
    { name: "NAME", isSelected: false },
    { name: "AMOUNT", isSelected: false },
    { name: "TRANSACTION_DATE", isSelected: false },
    { name: "TRANSACTION_TYPE", isSelected: false },
    { name: "STATUS", isSelected: false },
    { name: "PAYMENT_METHOD", isSelected: false },
    { name: "REFERENCE_NUMBER", isSelected: false },
    { name: "MODIFIED_BY", isSelected: false },
    { name: "MODIFIED_TIME", isSelected: false },
  ];

  constructor(
    private toastr: ToastrService,
    private router: Router,
    private commonServiceProvider: CommonServiceProvider,
    private _app_config_service: AppConfigurationServiceProvider,
    private pymtMangParamService: PaymentManagementService
  ) {
    this.dataTableUrl =
      this._app_config_service.getRemoteServiceBaseUrl() +
      this._app_config_service.getApiService("getPaymentDetails").toString();
  }

  ngOnInit(): void {
    this.tableConfigOb.columnOrder = "0,1,2,3,4,5,6,7,8,9,10,11,12,13";
    this.tableConfigOb.columnVisibility = "0,1,2,3,4,5,6,7,8,9,10,11,12,13";
    this.checkAndGetScreenPermission();
    this.getTransactionTypes();
    this.getPaymentTypes();
  }

  getTransactionTypes() {
    this.pymtMangParamService.getTransactionTypes().subscribe(data => {
      this.transactionTypes = data;
    })
  }

  getPaymentTypes() {
    this.pymtMangParamService.getPaymentMethods().subscribe(data => {
      this.paymentTypes = data;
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
        "List"
      );
    }
  }
  savePageDataToLocal() {
    let saveData = this.searchObj;
    this.commonServiceProvider.savePageDataWithencryption(
      saveData,
      ScreenIdService.screen_list.paymentManagement,
      "List"
    );
  }

  getPageDataFromLocal() {
    let decryptedData: any = {};
    decryptedData = this.commonServiceProvider.getPageDataWithDecryption(
      ScreenIdService.screen_list.paymentManagement,
      "List"
    );
    if (!jQuery.isEmptyObject(decryptedData)) {
      this.searchObj = decryptedData;
    }
  }

  checkAndGetScreenPermission() {
    let userDetails = this.commonServiceProvider.userInfo;
    if (Object.keys(userDetails).length === 0) {
      this.commonServiceProvider.GetLoggedInUser().subscribe(
        (item: any) => {
          this.getscreenButtonsActions(item);
        },
        (error) => { },
        () => { }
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
          if (item.dspFl == "Y") {
            setTimeout(() => {
              this.getStatusList();
              // this.getServiceIds();
              this.getPageDataFromLocal();
              this.getTableConfig();
            }, 100);
          }
        },
        (error) => { },
        () => { }
      );
  }
  getStatusList() {
    this.statusList = this.commonServiceProvider.getStatusListPaymentMangement();
  }

  getTableConfig() {
    this.commonServiceProvider.GetTableConfig(ScreenIdService.screen_list.paymentManagement).subscribe((item: any) => {
      if (item.code == undefined) {
        this.tableConfigOb = item;
      }
      this.getTableDetails();
    }, error => { },
      () => { });
  }

  getTableDetails() {
    this.paymtMangParamTable = $('#paymtMangParamTable').DataTable({
      "bProcessing": true,
      "bDeferRender": true,
      "ordering": false,
      bAutoWidth: false,
      bServerSide: true,
      colReorder: {
        realtime: false,
        order: (this.tableConfigOb.columnOrder).split(',').map(Number)
      },
      sAjaxSource: this.dataTableUrl,
      "fnServerParams": (aoData) => {
        var dataString = JSON.stringify(this.searchObj);
        var dataString = this.getSearchInputs();
        aoData.push({ name: "searchParam", value: dataString });
      },
      "fnServerData": (sSource, aoData, fnCallback, oSettings) => {
        oSettings.jqXHR = $.ajax({
          "dataType": 'json',
          "type": "GET",
          "url": sSource,
          "data": aoData,
          "beforeSend": (xhr) => {
            let token: any = this.commonServiceProvider.getUserDetailsWithToken();
            xhr.setRequestHeader("Authorization", "Bearer " + token.access_token)
          },
          "success": (data) => {
            this.commonServiceProvider.setStatusCount(this.statusCountList, data.countByStatus);
            fnCallback(data);
          },
          "error": (e) => {
            if (e.status == "403" || e.status == "401") {
              this.commonServiceProvider.GoToErrorHandling(e);
            }
          }
        });
      },
      "dom": "<rt><'row border-top pt-2'<'col-sm-12 col-md-5'l><'col-sm-12 col-md-7'p>>",
      "aoColumns": [
        { "mDataProp": "transactionId", "bSortable": false },
        { "mDataProp": "customerId", "bSortable": false },
        { "mDataProp": "accountId", "bSortable": false },
        { "mDataProp": "name", "bSortable": false },
        { "mDataProp": "amount", "bSortable": false },
        { "mDataProp": "transactionDate", "bSortable": false },
        { "mDataProp": "transactionType", "bSortable": false },
        {
          "mDataProp": "status", "bSortable": false,
          "mRender": function (data) {
            if (data == 'PROCESSD') {
              return '<span class="badge badge-primary ipsh-badge-pending">Pending Approval</span>';
            } else if (data == 'VERIFIED') {
              return '<span class="badge badge-primary ipsh-badge-approve">Approved</span>'
            } else if (data == 'DELETE') {
              return '<span class="badge badge-primary ipsh-badge-delete">Delete Approval</span>'
            } else if (data == 'DELETED') {
              return '<span class="badge badge-primary ipsh-badge-failed">Deleted</span>'
            }
            return data;
          }
        },
        { "mDataProp": "paymentMethod", "bSortable": false },
        { "mDataProp": "referenceNumber", "bSortable": false },
        { "mDataProp": "modifiedBy", "bSortable": false },
        { "mDataProp": "modifiedTime", "bSortable": false }
      ]
    });

    this.getCheckBoxesModal();

    $('#paymtMangParamTable tbody').on('click', 'tr', (event) => {
      if (!$(event.currentTarget).hasClass('selected')) {
        $('#paymtMangParamTabl tbody tr').removeClass("selected"); // for multiple select
        $(event.currentTarget).toggleClass('selected');
      } else {
        $(event.currentTarget).removeClass("selected");
      }
    });


    $(document).on('click', (event) => {
      if (!$(event.target).closest('#paymtMangParamTable').length) {
        $('#paymtMangParamTable tbody tr').removeClass('selected');
      }
    });
  }

  getSearchInputs() {
    this.searchObj.valueDate = $('#idValueDateRange').val();
    if (Object.keys(this.searchObj).length > 0) {
      return JSON.stringify(this.searchObj);
    }
    return "";
  }

  getCheckBoxesModal() {
    let visibilityValues = [];
    visibilityValues = this.tableConfigOb.columnVisibility.split(",");
    for (let index = 0; index < visibilityValues.length; index++) {
      this.initialHead[visibilityValues[index]].isSelected = true;
    }
    for (let index = 0; index < this.initialHead.length; index++) {
      if (!this.initialHead[index].isSelected) {
        this.paymtMangParamTable.column(index).visible(false);
      } else {
        this.paymtMangParamTable.column(index).visible(true);
      }
    }
  }

  clear() {
    this.searchObj = new PaymentManagementParaSearch();
    $('#idValueDateRange').val('');
    this.paymtMangParamTable.draw();
  }

  search() {
    this.paymtMangParamTable.draw();
  }

  get(label) {
    return 'PAYMENT_MANAGEMNET_PARAMETER.FIELD.' + label;
  }

  addColumn() {
    this.coloumDropdown = !this.coloumDropdown;
  }

  showHideColoum(values: any, data) {
    var newOrder = this.paymtMangParamTable.colReorder.order();
    var col = parseInt(values.currentTarget.value);
    var index = jQuery.inArray(col, newOrder);
    if (data.isSelected == true) {
      this.paymtMangParamTable.column(index).visible(true);
    } else {
      this.paymtMangParamTable.column(index).visible(false);
    }
  }

  saveChanges(val) {
    var newOrder = this.paymtMangParamTable.colReorder.order();
    let visibilityValues = [];
    for (let index = 0; index < this.initialHead.length; index++) {
      if (this.initialHead[index].isSelected) {
        visibilityValues.push(index);
      }
    }
    if (val == 0) {
      $(".add-dropdown-menu").removeClass("dropdown-menu-show");
    }
    let userInfo = this.commonServiceProvider.GetUserInfo();
    this.tableConfigOb.id.screenId = ScreenIdService.screen_list.paymentManagement;
    this.tableConfigOb.id.userId = userInfo.userId;
    this.tableConfigOb.columnVisibility = visibilityValues.toString();
    this.tableConfigOb.columnOrder = newOrder.toString();
    this.commonServiceProvider.SaveTableConfig(ScreenIdService.screen_list.paymentManagement,
      this.tableConfigOb).subscribe((item: any) => {

        if (item.code == "SUCCESS") {
          this.commonServiceProvider.ShowToasts('', '', item.message, 'Success');
        } else {
          this.commonServiceProvider.ShowToasts('', '', item.message, 'Danger');
        }
      }, error => { },
        () => { });
  }

  refreshByStatus(status: string) {
    if (status === '') {
      this.searchObj.status = null
    } else {
      this.searchObj.status = status;
    }
    this.search();
  }

  checkTabPinAndRedirect(url) {
    let flag = false;
    let currentTabbedMenu = this.commonServiceProvider.getTabDetails();
    if (currentTabbedMenu != null) {
      for (let index = 0; index < currentTabbedMenu.length; index++) {
        if (currentTabbedMenu[index].url.indexOf(url) !== -1) {
          flag = true;
          break;
        } else {
          flag = false;
        }
      }
    }
    return flag;
  }

  create() {
    this.router.navigate(['./home/payment/createPaymentManagement']);
  }

  update() {
    if (this.paymtMangParamTable.rows('.selected').data().length == 0) {
      this.commonServiceProvider.ShowToasts('', '', "Please Select a Record To Update.", 'Warning');
    } else if (this.paymtMangParamTable.rows('.selected').data().length > 1) {
      this.commonServiceProvider.ShowToasts('', '', "Multiple Record You Cannot Update.", 'Warning');
    }  else if( this.paymtMangParamTable.rows(".selected").data()[0].status == "DELETED" || this.paymtMangParamTable.rows(".selected").data()[0].status == "DELETE"){
      this.commonServiceProvider.ShowToasts("","","Payment Management Parameter Details Already Deleted!","Info");
    } else {
      let isPinned = this.checkTabPinAndRedirect("/home/payment/updatePaymentManagement");
      if (isPinned) {
        this.commonServiceProvider.ShowToasts('', '', "Cannot Open Multiple Tab For Update.", 'Warning');
      } else {
        var transactionId = this.paymtMangParamTable.rows('.selected').data()[0].transactionId;
        var customerId = this.paymtMangParamTable.rows('.selected').data()[0].customerId;
        var accountId = this.paymtMangParamTable.rows('.selected').data()[0].accountId;
        let selectedTransactionId = window.btoa(transactionId);
        let selectedCustomerId = window.btoa(customerId);
        let selectedAccountId = window.btoa(accountId);
        this.router.navigate(['./home/payment/updatePaymentManagement/' + selectedTransactionId + '/' + selectedCustomerId + '/' + selectedAccountId]);
      }
    }
  }

  verify() {
    if (this.paymtMangParamTable.rows(".selected").data().length == 0) {
      this.commonServiceProvider.ShowToasts('', '', "Please Select a Record To Verify.", 'Warning');

    } else if (this.paymtMangParamTable.rows(".selected").data().length > 1) {
      this.commonServiceProvider.ShowToasts('', '', "Multiple Record You Cannot Verify.", 'Warning');
    } else {
      let isPinned = this.checkTabPinAndRedirect("home/payment/verifyPaymentManagement/");
      if (isPinned) {
        this.commonServiceProvider.ShowToasts('', '', "Cannot Open Multiple Tab For Verify.", 'Warning');
      } else {
        var status = this.paymtMangParamTable.rows(".selected").data()[0].status;
        if (status == "VERIFIED") {
          this.commonServiceProvider.ShowToasts("", "", "Payment Management Parameter Details Already Verified!", "Info");
        } else if (status == "DELETED") {
          this.commonServiceProvider.ShowToasts("","","Payment Management Parameter Details Already Deleted!","Info");
        } else {
          var transactionId = this.paymtMangParamTable.rows('.selected').data()[0].transactionId;
          var customerId = this.paymtMangParamTable.rows('.selected').data()[0].customerId;
          var accountId = this.paymtMangParamTable.rows('.selected').data()[0].accountId;
          let selectedTransactionId = window.btoa(transactionId);
          let selectedCustomerId = window.btoa(customerId);
          let selectedAccountId = window.btoa(accountId);
          this.router.navigate(['./home/payment/verifyPaymentManagement/' + selectedTransactionId + '/' + selectedCustomerId + '/' + selectedAccountId]);
        }
      }
    }
  }

  deleteModal() {
    if (this.paymtMangParamTable.rows(".selected").data().length == 0) {
      // this.toastr.info("Please Select a Record To Delete.", "Liquidity Management Parameter",
      //   { positionClass: "toast-bottom-right" }
      // );
      this.commonServiceProvider.ShowToasts('', '', "Please Select a Record To Delete.", 'Warning');
    } else if (this.paymtMangParamTable.rows(".selected").data().length > 1) {
      // this.toastr.warning("Multiple Record You Cannot Delete.", "Liquidity Management Parameter",
      //   { positionClass: "toast-bottom-right" }
      // );
      this.commonServiceProvider.ShowToasts('', '', "Multiple Record You Cannot Delete.", 'Warning');
    } else {
      let status = this.paymtMangParamTable.rows(".selected").data()[0].status;
      if (status == "DELETED" || status == "DELETE") {
        this.commonServiceProvider.ShowToasts("", "", "Payment Management Parameter Details Already Deleted!", "Info");
      } else {
        this.selectedForDelete.transactionId = this.paymtMangParamTable.rows('.selected').data()[0].transactionId;
        this.selectedForDelete.customerId = this.paymtMangParamTable.rows('.selected').data()[0].customerId;
        this.selectedForDelete.accountId = this.paymtMangParamTable.rows('.selected').data()[0].accountId;
        $("#delete-LiqManParam-modal").modal("show");
      }
    }
  }

  deleteConfirm() {
    this.pymtMangParamService.deleteTransaction(this.selectedForDelete).subscribe((item: any) => {
      this.selectedForDelete = new PaymentManagement();
      $("#delete-LiqManParam-modal").modal("hide");
      if (item.code.toLowerCase() == "success") {
        this.commonServiceProvider.ShowToasts("", "", item.message, "Success");
      } else {
        this.commonServiceProvider.ShowToasts("", "", item.message, "Danger");
      }
      this.paymtMangParamTable.draw();
    }, error => {
      this.commonServiceProvider.ShowToasts("", "", error.message, "Danger");
    }, () => {
    });
  }

  deleteCancel() {
    this.selectedForDelete = new PaymentManagement();
    $("#delete-LiqManParam-modal").modal("hide");
  }


}

export class HeaderConfig {
  name: string;
  isSelected: boolean;
}
