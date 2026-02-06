import { Component, OnInit } from '@angular/core';

import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { CommonServiceProvider } from 'src/app/shared/services/common.service';
import { TableConfig } from '../../common/models/table-config.model';
import { AppConfigurationServiceProvider } from 'src/app/shared/services/app.configuration.service';
import { StatusCountModel } from "../../common/models/status-count-model";
import { ScreenIdService } from 'src/app/shared/handler/screen.constant';
import { LiquidityMangParaSearch } from '../model/liquidity-management-parameter-search.model';
import { LiquidityManagementParameterService } from '../services/liquidity-management-parameter.service';
import { LiquidityMangParaPK as liquidityModelPk } from '../model/liquidity-management-parameter-pk.model';

declare var $: any;
declare var jQuery: any;

@Component({
  selector: 'app-liquidity-management-parameter',
  templateUrl: './liquidity-management-parameter.component.html',
  styleUrls: ['./liquidity-management-parameter.component.css']
})
export class LiquidityManagementParameterComponent implements OnInit {

  dataTableUrl: string;
  tabdata = { pageName: "TABNAME.LIQUIDITY_MANAGEMENT_PARAMETER", url: "/home/liquidity/liquidityManagementParameter", isPinned: false, isActive: true };
  currentTabbedMenu: any = [];
  currentTab: boolean = false;
  tableConfigOb: TableConfig = new TableConfig();
  screenPermissions: any = {};
  searchObj: LiquidityMangParaSearch = new LiquidityMangParaSearch();
  productTypes: any = [];
  coloumDropdown: boolean = false;
  statusCountList: StatusCountModel = new StatusCountModel();
  liqdtyMangParamTable: any;
  statusList: any = [];
  selectedForDelete: liquidityModelPk = new liquidityModelPk();
  initialHead: HeaderConfig[] = [
    { name: "BANK_ID", isSelected: false },
    { name: "PRODUCT_TYPE", isSelected: false },
    { name: "CURRENCY_CODE", isSelected: false },
    { name: "STATUS", isSelected: false },
    { name: "OPENING_LIMIT", isSelected: false },
    { name: "PREFUND_LIMIT", isSelected: false },
    { name: "LIMIT_ACCOUNT", isSelected: false },
    { name: "NOSTRO_ACCOUNT", isSelected: false },
    { name: "VOSTRO_ACCOUNT", isSelected: false },
    { name: "ALERT_PERCENTAGE", isSelected: false },
    { name: "ALERT_EMAIL", isSelected: false },
    { name: "ALERT_SMS", isSelected: false },
    { name: "ALERT_PER_PAY_HOLD", isSelected: false },
    { name: "HOLD_STATUS", isSelected: false },
  ];

  constructor(private toastr: ToastrService, private router: Router, private commonServiceProvider: CommonServiceProvider,
    private _app_config_service: AppConfigurationServiceProvider, private liqdtyMangParamService: LiquidityManagementParameterService) {

    this.dataTableUrl = this._app_config_service.getRemoteServiceBaseUrl() + this._app_config_service.getApiService("liqdtyMangParamTable").toString();
  }

  ngOnInit(): void {
    this.tableConfigOb.columnOrder = "0,1,2,3,4,5,6,7,8,9,10,11,12";
    this.tableConfigOb.columnVisibility = "0,1,2,3,4,5,6,7,8,9,10,11,12";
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
      this.commonServiceProvider.clearPageDataFromLocalStorage(ScreenIdService.screen_list.liquidityManagementParameter, "List");
    }
  }

  savePageDataToLocal() {
    let saveData = this.searchObj;
    this.commonServiceProvider.savePageDataWithencryption(saveData, ScreenIdService.screen_list.liquidityManagementParameter, "List");
  }

  getPageDataFromLocal() {
    let decryptedData: any = {};
    decryptedData = this.commonServiceProvider.getPageDataWithDecryption(ScreenIdService.screen_list.liquidityManagementParameter, "List");
    if (!jQuery.isEmptyObject(decryptedData)) {
      this.searchObj = decryptedData;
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
      if (item.dspFl == "Y") {
        setTimeout(() => {
          this.getStatusList();
          this.getServiceIds();
          this.getPageDataFromLocal();
          this.getTableConfig();
        }, 100);
      }
    }, error => { },
    () => { });
  } 

  getStatusList() {
    this.statusList = this.commonServiceProvider.getStatusListLiqMangParm();
  }

  getServiceIds() {
    this.liqdtyMangParamService.getServiceIds().subscribe((item) => {
      this.productTypes = item;
    });
  }

  getTableConfig() {
    this.commonServiceProvider.GetTableConfig(ScreenIdService.screen_list.liquidityManagementParameter).subscribe((item: any) => {
      if (item.code == undefined) {
        this.tableConfigOb = item;
      }

      this.getTableDetails();
    }, error => { },
    () => { });
  }

  getTableDetails() {
    this.liqdtyMangParamTable = $('#liqdtyMangParamTable').DataTable({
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
						}}
        });
      },
      "dom": "<rt><'row border-top pt-2'<'col-sm-12 col-md-5'l><'col-sm-12 col-md-7'p>>",
      "aoColumns": [
        { "mDataProp": "bankId", "bSortable": false },
        { "mDataProp": "productType", "bSortable": false },
        { "mDataProp": "currencyCode", "bSortable": false },
        {
          "mDataProp": "status", "bSortable": false,
          "mRender": function (data) {
            if (data == 'PROCESSD') {
              return '<span class="badge badge-primary ipsh-badge-pending">Pending Approval</span>';
            } else if (data == 'VERIFIED') {
              return '<span class="badge badge-primary ipsh-badge-approve">Approved</span>'
            } else if (data == 'DELETED') {
              return '<span class="badge badge-primary ipsh-badge-delete">Deleted</span>'
            }
            return data;
          }
        },
        { "mDataProp": "openingLimit", "bSortable": false },
        { "mDataProp": "prefundLimit", "bSortable": false },
        { "mDataProp": "limitAccount", "bSortable": false },
        { "mDataProp": "nostroAccount", "bSortable": false },
        { "mDataProp": "vostroAccount", "bSortable": false },
        { "mDataProp": "alertPercentage", "bSortable": false },
        { "mDataProp": "alertEmail", "bSortable": false },
        { "mDataProp": "alertSms", "bSortable": false },
        { "mDataProp": "alertPercentagePayHold", "bSortable": false },
        { "mDataProp": "payHoldStatus", "bSortable": false }
      ]
    });

    this.getCheckBoxesModal();

    $('#liqdtyMangParamTable tbody').on('click', 'tr', (event) => {
      if (!$(event.currentTarget).hasClass('selected')) {
        $('#liqdtyMangParamTable tbody tr').removeClass("selected");
        $(event.currentTarget).toggleClass('selected');
      } else {
        $(event.currentTarget).removeClass("selected");
      }
    });
  }

  getCheckBoxesModal() {
    let visibilityValues = [];
    visibilityValues = this.tableConfigOb.columnVisibility.split(",");
    for (let index = 0; index < visibilityValues.length; index++) {
      this.initialHead[visibilityValues[index]].isSelected = true;
    }
    for (let index = 0; index < this.initialHead.length; index++) {
      if (!this.initialHead[index].isSelected) {
        this.liqdtyMangParamTable.column(index).visible(false);
      } else {
        this.liqdtyMangParamTable.column(index).visible(true);
      }
    }
  }

  clear() {
    this.searchObj = new LiquidityMangParaSearch();
    this.liqdtyMangParamTable.draw();
  }

  search() {
    this.liqdtyMangParamTable.draw();
  }

  get(label) {
    return 'LIQUIDITY_MANAGEMENT_PARAMETER.FIELD.' + label;
  }

  addColumn() {
    this.coloumDropdown = !this.coloumDropdown;
  }

  showHideColoum(values: any, data) {
    var newOrder = this.liqdtyMangParamTable.colReorder.order();
    var col = parseInt(values.currentTarget.value);
    var index = jQuery.inArray(col, newOrder);
    if (data.isSelected == true) {
      this.liqdtyMangParamTable.column(index).visible(true);
    } else {
      this.liqdtyMangParamTable.column(index).visible(false);
    }
  }

  saveChanges(val) {
    var newOrder = this.liqdtyMangParamTable.colReorder.order();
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
    this.tableConfigOb.id.screenId = ScreenIdService.screen_list.liquidityManagementParameter;
    this.tableConfigOb.id.userId = userInfo.userId;
    this.tableConfigOb.columnVisibility = visibilityValues.toString();
    this.tableConfigOb.columnOrder = newOrder.toString();
    this.commonServiceProvider.SaveTableConfig(ScreenIdService.screen_list.liquidityManagementParameter,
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
    this.router.navigate(['./home/liquidity/createLiqManParam']);
  }

  update() {
    if (this.liqdtyMangParamTable.rows('.selected').data().length == 0) {
      // this.toastr.info("Please Select a Record To Update.", "Liquidity Management Parameter", {
      //   positionClass: "toast-bottom-right",
      // });
      this.commonServiceProvider.ShowToasts('', '', "Please Select a Record To Update.", 'Warning');
    } else if (this.liqdtyMangParamTable.rows('.selected').data().length > 1) {
      // this.toastr.info("Multiple Record You Cannot Update.", "Liquidity Management Parameter", {
      //   positionClass: "toast-bottom-right",
      // });
      this.commonServiceProvider.ShowToasts('', '', "Multiple Record You Cannot Update.", 'Warning');
    } else {
      let isPinned = this.checkTabPinAndRedirect("/home/liquidity/updateLiqManParam");
      if (isPinned) {
        this.commonServiceProvider.ShowToasts('', '', "Cannot Open Multiple Tab For Update.", 'Warning');
      } else{
        var bankId = this.liqdtyMangParamTable.rows('.selected').data()[0].bankId;
        var productType = this.liqdtyMangParamTable.rows('.selected').data()[0].productType;

        var currencyCode = this.liqdtyMangParamTable.rows('.selected').data()[0].currencyCode;
        let slectedBankId = window.btoa(bankId);
        let selectedProductType = window.btoa(productType);

        let slectedcurrencyCode = window.btoa(currencyCode);

        this.router.navigate(['./home/liquidity/updateLiqManParam/' + slectedBankId + '/' + selectedProductType + '/' + slectedcurrencyCode]);
      }
    }
  }

  verify() {
    if (this.liqdtyMangParamTable.rows(".selected").data().length == 0) {
      // this.toastr.info("Please Select a Record To Verify.", "Liquidity Management Parameter", {
      //   positionClass: "toast-bottom-right",
      // });
      this.commonServiceProvider.ShowToasts('', '', "Please Select a Record To Verify.", 'Warning');

    } else if (this.liqdtyMangParamTable.rows(".selected").data().length > 1) {
      // this.toastr.warning("Multiple Record  Cannot Verified.", "Liquidity Management Parameter", {
      //   positionClass: "toast-bottom-right",
      // });
      this.commonServiceProvider.ShowToasts('', '', "Multiple Record You Cannot Verify.", 'Warning');
    } else {
        let isPinned = this.checkTabPinAndRedirect("/home/liquidity/verifyLiqManParam");
        if (isPinned) {
          this.commonServiceProvider.ShowToasts('', '', "Cannot Open Multiple Tab For Verify.", 'Warning');
        } else{
          var status = this.liqdtyMangParamTable.rows(".selected").data()[0].status;
          if (status == "VERIFIED") {
            this.commonServiceProvider.ShowToasts("", "", "Liquidity Management Parameter Details Already Verified!", "Info");
          } else {
            var bankId = this.liqdtyMangParamTable.rows('.selected').data()[0].bankId;
            var productType = this.liqdtyMangParamTable.rows('.selected').data()[0].productType;
            var currencyCode = this.liqdtyMangParamTable.rows('.selected').data()[0].currencyCode;
            let slectedBankId = window.btoa(bankId);
            let selectedProductType= window.btoa(productType);
            let slectedcurrencyCode = window.btoa(currencyCode);
            this.router.navigate(["./home/liquidity/verifyLiqManParam/" + slectedBankId + '/' + selectedProductType + '/' + slectedcurrencyCode]);
          }
        }
    }
  }

  deleteModal() {
    if (this.liqdtyMangParamTable.rows(".selected").data().length == 0) {
      // this.toastr.info("Please Select a Record To Delete.", "Liquidity Management Parameter",
      //   { positionClass: "toast-bottom-right" }
      // );
      this.commonServiceProvider.ShowToasts('', '', "Please Select a Record To Delete.", 'Warning');
    } else if (this.liqdtyMangParamTable.rows(".selected").data().length > 1) {
      // this.toastr.warning("Multiple Record You Cannot Delete.", "Liquidity Management Parameter",
      //   { positionClass: "toast-bottom-right" }
      // );
      this.commonServiceProvider.ShowToasts('', '', "Multiple Record You Cannot Delete.", 'Warning');
    } else {
      let status = this.liqdtyMangParamTable.rows(".selected").data()[0].status;
      if (status == "DELETED" || status == "DELETE") {
        this.commonServiceProvider.ShowToasts("", "", "Liquidity Management Parameter Details Already Deleted!", "Info");
      } else {
        this.selectedForDelete.bankId = this.liqdtyMangParamTable.rows('.selected').data()[0].bankId;
        this.selectedForDelete.productType = this.liqdtyMangParamTable.rows('.selected').data()[0].productType;
        this.selectedForDelete.currencyCode = this.liqdtyMangParamTable.rows('.selected').data()[0].currencyCode;
        $("#delete-LiqManParam-modal").modal("show");
      }
    }
  }

  deleteConfirm() {
    this.liqdtyMangParamService.delete(this.selectedForDelete).subscribe((item: any) => {
      this.selectedForDelete = new liquidityModelPk();
      $("#delete-LiqManParam-modal").modal("hide");
      if (item.code.toLowerCase() == "success") {
        this.commonServiceProvider.ShowToasts("", "", item.message, "Success");
      } else {
        this.commonServiceProvider.ShowToasts("", "", item.message, "Danger");
      }
      this.liqdtyMangParamTable.draw();
    }, error => {
      this.commonServiceProvider.ShowToasts("", "", error.message, "Danger");
    }, () => {
    });
  }

  deleteCancel() {
    this.selectedForDelete = new liquidityModelPk();
    $("#delete-LiqManParam-modal").modal("hide");
  }

}

export class HeaderConfig {
  name: string;
  isSelected: boolean;
}
