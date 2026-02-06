import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ScreenIdService } from 'src/app/shared/handler/screen.constant';
import { AppConfigurationServiceProvider } from 'src/app/shared/services/app.configuration.service';
import { CommonServiceProvider } from 'src/app/shared/services/common.service';
import { TableConfig } from '../../common/models/table-config.model';
import { HeaderConfig } from '../liquidity-management-parameter/liquidity-management-parameter.component';


declare var $: any;
declare var jQuery: any;
@Component({
  selector: 'app-transaction-details',
  templateUrl: './transaction-details.component.html',
  styleUrls: ['./transaction-details.component.css']
})
export class TransactionDetailsComponent implements OnInit {

  incDatatable: any;
  outDatatable: any;
  coloumDropdownInc: boolean = false;
  coloumDropdownOut: boolean = false;
  incTableConfigOb: TableConfig = new TableConfig();
  outTableConfigOb: TableConfig = new TableConfig();

  initialHeadInc: HeaderConfig[] = [

    { name: "EXT_REF", isSelected: false },
    { name: "FROM_BANK", isSelected: false },
    { name: "RELATED_REF", isSelected: false },
    { name: "VAL_DATE", isSelected: false },
    { name: "TO_BANK", isSelected: false },
    { name: "TR_AMOUNT", isSelected: false },
    { name: "SERVICE_ID", isSelected: false },
    { name: "CREATED_ON", isSelected: false },
    { name: "STATUS", isSelected: false },
    { name: "STATUS_DCR", isSelected: false },
    { name: "ORDERING_CUST_ACC", isSelected: false },
    { name: "BEN_CUST_ACC", isSelected: false }

  ];

  initialHeadOut: HeaderConfig[] = [
    { name: "EXT_REF", isSelected: false },
    { name: "CUST_REF", isSelected: false },
    { name: "VAL_DATE", isSelected: false },
    { name: "TO_BANK", isSelected: false },
    { name: "TR_AMOUNT", isSelected: false },
    { name: "SERVICE_ID", isSelected: false },
    { name: "STATUS", isSelected: false },
    { name: "STATUS_DCR", isSelected: false },
    { name: "TRN_REF", isSelected: false },
    { name: "RELATED_REF", isSelected: false },
    { name: "CREATED_ON", isSelected: false }

  ];


  tabdata = {
    pageName: "TABNAME.TRN_DET",
    url: "/home/liquidity/transactionDetails",
    isPinned: false,
    isActive: true,
  };

  screenPermissions: any = {};
  currentTabbedMenu: any = [];

  currentTab: boolean = false;
  searchObj: any = {};
  isPreserve: boolean = false;
  startPoint: any;
  endPoint: any;


  constructor(
    private _app_config_service: AppConfigurationServiceProvider,
    private toastr: ToastrService,
    private router: Router,
    private route: ActivatedRoute,
    private commonServiceProvider: CommonServiceProvider,
  ) {
    this.incTableConfigOb.columnOrder = "0,1,2,3,4,5,6,7,8,9,10,11";
    this.incTableConfigOb.columnVisibility = "0,1,2,3,4,5,6,7,8,9,10,11";

    this.outTableConfigOb.columnOrder = "0,1,2,3,4,5,6,7,8,9,10";
    this.outTableConfigOb.columnVisibility = "0,1,2,3,4,5,6,7,8,9,10";


    this.startPoint = window.atob(this.route.snapshot.paramMap.get("startPoint"));
    this.endPoint = window.atob(this.route.snapshot.paramMap.get("endPoint"));

    this.tabdata.url =
      this.tabdata.url  +
      "/" +
      this.route.snapshot.paramMap.get("startPoint") +
      "/" +
      this.route.snapshot.paramMap.get("endPoint");



  }
  ngOnInit(): void {

    this.searchObj.createdDateFrom = this.startPoint;
    this.searchObj.createdDateTo = this.endPoint;

    this.checkAndGetScreenPermission();
  }

  ngAfterViewInit() {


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
    if (this.currentTab || this.isPreserve) {
    } else {
      this.commonServiceProvider.clearPageDataFromLocalStorage(
        ScreenIdService.screen_list.dashBoard,
        "List"
      );
      // localStorage.setItem(ScreenIdService.screen_list.securityUser + "-List-" + "Data", null);
    }
  }




  checkAndGetScreenPermission() {
    let userDetails = this.commonServiceProvider.userInfo;
    if (Object.keys(userDetails).length === 0) {
      this.commonServiceProvider.GetLoggedInUser().subscribe(
        (item: any) => {
          this.getscreenButtonsActions(item);
        },
        (error) => {
          console.log(error.message);
        },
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
        ScreenIdService.screen_list.dashBoard
      )
      .subscribe(
        (item: any) => {
          this.screenPermissions = item;
          if (item.dspFl == "Y") {
            setTimeout(() => {
              this.getIncomingTableConfig();
              this.getOutgoingTableConfig();
            }, 100);
          }
        },
        (error) => {
          console.log(error.message);
        },
        () => { }
      );
  }

  get(label) {
    return "TRN_DET.DISPLAY." + label;
  }

  //Datatable  config for Incoming transaction Details

  getIncomingTableConfig() {
    this.commonServiceProvider.GetTableConfig("LITRDT_INC").subscribe(
      (item: any) => {
        if (item.code == undefined) {
          this.incTableConfigOb = item;
        }
        this.getIncomingDatatable();
      },
      (error) => { },
      () => { }
    );
  }

  getIncomingDatatable() {


    // var token = this.token;
    this.incDatatable = $("#incTrnDetTable").DataTable({
      bProcessing: true,
      bDeferRender: true,
      ordering: false,
      bAutoWidth: false,
      bServerSide: true,
      colReorder: {
        realtime: false,
        order: this.incTableConfigOb.columnOrder.split(",").map(Number),
      },
      sAjaxSource:
        this._app_config_service.getRemoteServiceBaseUrl() +
        this._app_config_service.getApiService(
          "getIncomingTransactionDetails"
        ),
      fnServerParams: (aoData) => {

        var dataString = JSON.stringify(this.searchObj);
        aoData.push({ name: "searchParam", value: dataString });
      },
      fnServerData: (sSource, aoData, fnCallback, oSettings) => {
        oSettings.jqXHR = $.ajax({
          dataType: "json",
          type: "GET",
          url: sSource,
          data: aoData,
          beforeSend: (xhr) => {
            let token: any = this.commonServiceProvider.getUserDetailsWithToken();
            xhr.setRequestHeader(
              "Authorization",
              "Bearer " + token.access_token
            );
          },
          "success": (data) => {

            fnCallback(data);
          },
          "error": (e) => {
            if (e.status == "403" || e.status == "401") {
              this.commonServiceProvider.GoToErrorHandling(e);
            }
          }
        });
      },

      // "bSort": false,
      sDom: "<rt><'row border-top pt-2'<'col-sm-12 col-md-5'l><'col-sm-12 col-md-7'p>>",
      aoColumns: [
        { mDataProp: "externalRef", bSortable: false },
        { mDataProp: "fromBank", bSortable: false },
        { mDataProp: "customerReference", bSortable: false },
        { mDataProp: "valueDate", bSortable: false },
        { mDataProp: "beneficiaryBankCode", bSortable: false },
        {
          mDataProp: "transactionAmount",
          bSortable: false,
          mRender: function (data) {
            return Number(parseFloat(data).toFixed(2)).toLocaleString("en", {
              minimumFractionDigits: 2,
            });
          },
        },
        { mDataProp: "serviceId", bSortable: false },
        { mDataProp: "createdOn", bSortable: false },

        {
          mDataProp: "status",
          bSortable: false,
          mRender: (data) => {


            if (data == 'PROCESSED') {
              return '<span class="badge badge-primary ipsh-badge-pending">PROCESSED</span>';
            }
            else if (data == 'VERIFIED') {
              return '<span class="badge badge-primary ipsh-badge-approval">VERIFIED</span>';
            }
            else if (data == 'APPLIED') {
              return '<span class="badge badge-primary ipsh-badge-success">APPLIED</span>';
            }
            else if (data == 'REJECTED') {
              return '<span class="badge badge-primary ipsh-badge-reject">REJECTED</span>'
            }
            else if (data == 'SENT') {
              return '<span class="badge badge-primary ipsh-badge-repair">SENT</span>'
            }
            else if (data == 'TO BE CANCEL') {
              return '<span class="badge badge-primary ipsh-badge-to-cancel">TO BE CANCEL</span>'
            }
            else if (data == 'CANCELLED') {
              return '<span class="badge badge-primary ipsh-badge-cancel">CANCELLED</span>'
            }
            else if (data == 'ACCEPT') {
              return '<span class="badge badge-primary ipsh-badge-delete-approval">ACCEPT</span>'
            }
            else if (data == 'PENDING') {
              return '<span class="badge badge-primary ipsh-badge-pending-status">PENDING</span>'
            }
            else if (data == 'FAILED') {
              return '<span class="badge badge-primary ipsh-badge-failed">FAILED</span>'
            }
            else if (data == 'AMENDED') {
              return '<span class="badge badge-primary ipsh-badge-amended">AMENDED</span>'
            }
          },
        },
        { mDataProp: "statusDcr", bSortable: false },
        { mDataProp: "orderingCustomerAccount", bSortable: false },
        { mDataProp: "beneficiaryCustomerAccount", bSortable: false }
      ]
    });
    this.getIncomingCheckBoxesModal();

  }

  getIncomingCheckBoxesModal() {
    let visibilityValues = [];
    visibilityValues = this.incTableConfigOb.columnVisibility.split(",");
    for (let index = 0; index < visibilityValues.length; index++) {
      this.initialHeadInc[visibilityValues[index]].isSelected = true;

    }
    for (let index = 0; index < this.initialHeadInc.length; index++) {

      if (!this.initialHeadInc[index].isSelected) {
        this.incDatatable.column(index).visible(false);
      } else {
        this.incDatatable.column(index).visible(true);
      }
    }
  }

  showHideColoumIncoming(values: any, data) {
    var newOrder = this.incDatatable.colReorder.order();
    var col = parseInt(values.currentTarget.value);
    var index = jQuery.inArray(col, newOrder);

    if (data.isSelected == true) {
      this.incDatatable.column(index).visible(true);
    } else {
      this.incDatatable.column(index).visible(false);
    }
  }


  saveChangesIncoming(val) {
    var newOrder = this.incDatatable.colReorder.order();
    let visibilityValues = [];
    for (let index = 0; index < this.initialHeadInc.length; index++) {
      if (this.initialHeadInc[index].isSelected) {
        visibilityValues.push(index);
      }
    }

    if (val == 0) {
      $(".add-dropdown-menu").removeClass("dropdown-menu-show");
    }
    if (visibilityValues.length == 0) {
      this.commonServiceProvider.ShowToasts(
        "",
        "",
        "Please Select At Least One Column In Table.",
        "Warning"
      );
    } else {
      let userInfo = this.commonServiceProvider.GetUserInfo();
      this.incTableConfigOb.id.screenId = "LITRDT_INC";
      this.incTableConfigOb.id.userId = userInfo.userId;
      this.incTableConfigOb.columnVisibility = visibilityValues.toString();
      this.incTableConfigOb.columnOrder = newOrder.toString();
      this.commonServiceProvider
        .SaveTableConfig("LITRDT_INC", this.incTableConfigOb)
        .subscribe(
          (item: any) => {
            if (item.code == "SUCCESS") {
              this.commonServiceProvider.ShowToasts(
                "",
                "",
                item.message,
                "Success"
              );
            } else {
              this.commonServiceProvider.ShowToasts(
                "",
                "",
                item.message,
                "Danger"
              );
            }
          },
          (error) => { },
          () => { }
        );
    }
  }

  addColumnIncoming() {
    this.coloumDropdownInc = !this.coloumDropdownInc;
  }


  //Datatable  config for Outgoing transaction Details
  getOutgoingTableConfig() {
    this.commonServiceProvider.GetTableConfig("LITRDT_OUT").subscribe(
      (item: any) => {
        if (item.code == undefined) {
          this.outTableConfigOb = item;
        }
        this.getOutgoingDatatable();
      },
      (error) => { },
      () => { }
    );
  }

  getOutgoingDatatable() {
    // var token = this.token;
    this.outDatatable = $("#outTrnDetTable").DataTable({
      bProcessing: true,
      bDeferRender: true,
      ordering: false,
      bAutoWidth: false,
      bServerSide: true,
      colReorder: {
        realtime: false,
        order: this.outTableConfigOb.columnOrder.split(",").map(Number),
      },
      sAjaxSource:
        this._app_config_service.getRemoteServiceBaseUrl() +
        this._app_config_service.getApiService(
          "getOutgoingTransactionDetails"
        ),
      fnServerParams: (aoData) => {

        var dataString = JSON.stringify(this.searchObj);
        aoData.push({ name: "searchParam", value: dataString });
      },
      fnServerData: (sSource, aoData, fnCallback, oSettings) => {
        oSettings.jqXHR = $.ajax({
          dataType: "json",
          type: "GET",
          url: sSource,
          data: aoData,
          beforeSend: (xhr) => {
            let token: any = this.commonServiceProvider.getUserDetailsWithToken();
            xhr.setRequestHeader(
              "Authorization",
              "Bearer " + token.access_token
            );
          },
          "success": (data) => {

            fnCallback(data);
          },
          "error": (e) => {
            if (e.status == "403" || e.status == "401") {
              this.commonServiceProvider.GoToErrorHandling(e);
            }
          }
        });
      },
      // "bSort": false,
      sDom: "<rt><'row border-top pt-2'<'col-sm-12 col-md-5'l><'col-sm-12 col-md-7'p>>",
      aoColumns: [
        { mDataProp: "externalRef", bSortable: false },
        { mDataProp: "customerReference", bSortable: false },
        { mDataProp: "valueDate", bSortable: false },
        { mDataProp: "beneficiaryBankCode", bSortable: false },
        {
          mDataProp: "transactionAmount",
          bSortable: false,
          mRender: function (data) {
            return Number(parseFloat(data).toFixed(2)).toLocaleString("en", {
              minimumFractionDigits: 2,
            });
          },
        },
        { mDataProp: "serviceId", bSortable: false },
        {
          mDataProp: "status",
          bSortable: false,
          mRender: (data) => {

            if (data == 'PROCESSED') {
              return '<span class="badge badge-primary ipsh-badge-pending">PROCESSED</span>';
            }
            else if (data == 'VERIFIED') {
              return '<span class="badge badge-primary ipsh-badge-approval">VERIFIED</span>';
            }
            else if (data == 'APPLIED') {
              return '<span class="badge badge-primary ipsh-badge-success">APPLIED</span>';
            }
            else if (data == 'REJECTED') {
              return '<span class="badge badge-primary ipsh-badge-reject">REJECTED</span>'
            }
            else if (data == 'SENT') {
              return '<span class="badge badge-primary ipsh-badge-repair">SENT</span>'
            }
            else if (data == 'TO BE CANCEL') {
              return '<span class="badge badge-primary ipsh-badge-to-cancel">TO BE CANCEL</span>'
            }
            else if (data == 'CANCELLED') {
              return '<span class="badge badge-primary ipsh-badge-cancel">CANCELLED</span>'
            }
            else if (data == 'ACCEPT') {
              return '<span class="badge badge-primary ipsh-badge-delete-approval">ACCEPT</span>'
            }
            else if (data == 'PENDING') {
              return '<span class="badge badge-primary ipsh-badge-pending-status">PENDING</span>'
            }
            else if (data == 'FAILED') {
              return '<span class="badge badge-primary ipsh-badge-failed">FAILED</span>'
            }
            else if (data == 'AMENDED') {
              return '<span class="badge badge-primary ipsh-badge-amended">AMENDED</span>'
            }

            else return data;
          },
        },
        { mDataProp: "statusDcr", bSortable: false },
        { mDataProp: "transactionReference", bSortable: false },
        { mDataProp: "relatedReference", bSortable: false },
        { mDataProp: "createdOn", bSortable: false }
      ],
    });
    this.getOutgoingCheckBoxesModal();


  }

  getOutgoingCheckBoxesModal() {
    let visibilityValues = [];
    visibilityValues = this.outTableConfigOb.columnVisibility.split(",");
    for (let index = 0; index < visibilityValues.length; index++) {
      this.initialHeadOut[visibilityValues[index]].isSelected = true;
    }

    for (let index = 0; index < this.initialHeadOut.length; index++) {

      if (!this.initialHeadOut[index].isSelected) {
        this.outDatatable.column(index).visible(false);
      } else {
        this.outDatatable.column(index).visible(true);
      }
    }
  }

  showHideColoumOutgoing(values: any, data) {
    var newOrder = this.outDatatable.colReorder.order();
    var col = parseInt(values.currentTarget.value);
    var index = jQuery.inArray(col, newOrder);

    if (data.isSelected == true) {
      this.outDatatable.column(index).visible(true);
    } else {
      this.outDatatable.column(index).visible(false);
    }
  }


  saveChangesOutgoing(val) {
    var newOrder = this.outDatatable.colReorder.order();
    let visibilityValues = [];
    for (let index = 0; index < this.initialHeadOut.length; index++) {
      if (this.initialHeadOut[index].isSelected) {
        visibilityValues.push(index);
      }
    }

    if (val == 0) {
      $(".add-dropdown-menu").removeClass("dropdown-menu-show");
    }
    if (visibilityValues.length == 0) {
      this.commonServiceProvider.ShowToasts(
        "",
        "",
        "Please Select At Least One Column In Table.",
        "Warning"
      );
    } else {
      let userInfo = this.commonServiceProvider.GetUserInfo();
      this.outTableConfigOb.id.screenId = "LITRDT_OUT";
      this.outTableConfigOb.id.userId = userInfo.userId;
      this.outTableConfigOb.columnVisibility = visibilityValues.toString();
      this.outTableConfigOb.columnOrder = newOrder.toString();
      this.commonServiceProvider
        .SaveTableConfig("LITRDT_OUT", this.outTableConfigOb)
        .subscribe(
          (item: any) => {
            if (item.code == "SUCCESS") {
              this.commonServiceProvider.ShowToasts(
                "",
                "",
                item.message,
                "Success"
              );
            } else {
              this.commonServiceProvider.ShowToasts(
                "",
                "",
                item.message,
                "Danger"
              );
            }
          },
          (error) => { },
          () => { }
        );
    }
  }

  addColumnOutgoing() {
    this.coloumDropdownOut = !this.coloumDropdownOut;
  }

  back(){
    this.router.navigate(['./home/liquidity/dashBoard']);
  }

  refreshOutgoingDatatable(){
      setTimeout(() => {
        this.outDatatable.draw();
      }, 150);
  }

  refreshIncomingDatatable(){

      setTimeout(() => {
       this.incDatatable.draw();
      }, 150);
  }

}

