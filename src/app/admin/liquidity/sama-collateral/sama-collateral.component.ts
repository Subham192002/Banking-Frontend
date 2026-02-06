import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ScreenIdService } from 'src/app/shared/handler/screen.constant';
import { AppConfigurationServiceProvider } from 'src/app/shared/services/app.configuration.service';
import { CommonServiceProvider } from 'src/app/shared/services/common.service';
import { StatusCountModel } from '../../common/models/status-count-model';
import { TableConfig } from '../../common/models/table-config.model';
import { samaCollateralPk } from '../model/sama-collateral-pk.model';
import { samaCollateral } from '../model/sama-collateral.model';
import { SamaCollateralService } from '../services/sama-collateral.service';

declare var $: any;
declare var jQuery: any;
@Component({
  selector: 'app-sama-collateral',
  templateUrl: './sama-collateral.component.html',
  styleUrls: ['./sama-collateral.component.css']
})
export class SamaCollateralComponent implements OnInit {
  static obj: SamaCollateralComponent;
  coloumDropdown: boolean = false;
    initialHead: HeaderConfig[] = [
      { name: 'BANK_ID', isSelected: false },
      { name: 'PRODUCT_ID', isSelected: false },
      { name: 'DATE', isSelected: false },
      { name: 'SAMA_RESERVE', isSelected: false },
      { name: 'STATUS', isSelected: false },
      { name: 'COL_PLDG_SAMA', isSelected: false },
      { name: 'COL_PLDS_ANCI', isSelected: false },
      { name: 'UN_LIQUID_ASSETS', isSelected: false },
      { name: 'SECURED_CRLINE', isSelected: false },
      { name: 'COMMITTED_CRLINE', isSelected: false },
      { name: 'OTHERS', isSelected: false },
      { name: 'TOTAL', isSelected: false }
    ];
    valueDate: any;
    userDepartment: any;
    selectedPshReference: any;
    selectedBankId: any;
    selectedChannelId: any;
    selectedProductId: any;
    samaCollateralPK:samaCollateralPk = new samaCollateralPk();
    samaCollateralSearch: samaCollateral = new samaCollateral();

    selectedValueDate: any;
    selectedTimeStamp: any;
    sortBy: string;
    token: any = {};
    dataTable: any;
    dataTableUrl: String;
    screenPermissions: any = {};
    tableConfigOb: TableConfig = new TableConfig();
    tabdata = { pageName: "SAMACOL.DISPLAY.TABNAME", url: "/home/liquidity/samaCollateral", isPinned: false, isActive: true };
    currentTabbedMenu: any = [];
    currentTab: boolean = false;
    isPreserve: boolean = false;
    statusCountList: StatusCountModel = new StatusCountModel();
    productIds: any = [];

  constructor( private samaCollateralService: SamaCollateralService, private _app_config_service: AppConfigurationServiceProvider, private toastr: ToastrService, private router: Router, private commonServiceProvider: CommonServiceProvider,private route: ActivatedRoute ) {
    this.selectedBankId = this.route.snapshot.paramMap.get('bankId');
    this.selectedChannelId = this.route.snapshot.paramMap.get('channelId');

    this.dataTableUrl = this._app_config_service.getRemoteServiceBaseUrl() + this._app_config_service.getApiService("getSAMACollateralTable").toString();
    console.log(">>>>>>"+this.dataTableUrl)
    this.tableConfigOb.columnOrder = "0,1,2,3,4,5,6,7,8,9,10,11";
    this.tableConfigOb.columnVisibility = "0,1,2,3,4,5,6,7,8,9,10,11";
   }

  ngOnInit(): void {
    this.sortBy = "1";
    SamaCollateralComponent.obj = this;
    this.checkAndGetScreenPermission();

  }

  ngAfterViewInit() {
    $('[data-toggle="tooltip"]').tooltip();
    $(".select2").select2();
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
      this.savePageDataToLocal();
    } else {
      this.commonServiceProvider.clearPageDataFromLocalStorage(ScreenIdService.screen_list.samaCollateral, "List");
      // localStorage.setItem(ScreenIdService.screen_list.securityUser + "-List-" + "Data", null);
    }
  }

  getPageDataFromLocal() {
    // let localStorageEncryptedData = localStorage.getItem(this._app_config_service.getAppName() + "-" + ScreenIdService.screen_list.securityUser + "-List-" + "Data");
    let decryptedData: any = {};
    decryptedData = this.commonServiceProvider.getPageDataWithDecryption(ScreenIdService.screen_list.samaCollateral, "List");
    if (!jQuery.isEmptyObject(decryptedData)) {
      $('#idChannelId').val(decryptedData.channelId);
      $('#idStatus').val(decryptedData.status).trigger("change");
      $('#idBankId').val(decryptedData.bankId);
      $('#idAmount').val(decryptedData.amount);

      this.sortBy = decryptedData.sortBy;
      this.selectedPshReference = decryptedData.selectedPshReference;

      // $('#idProductId').val(decryptedData.productId).trigger("change");

    }

  }

  get(label) {
    return "SAMACOL.DISPLAY." + label;
  }

  savePageDataToLocal() {
    let saveData =
    {

      status: $('#idStatus').val(),
      bankId: $('#idBankId').val(),
      channelId: $('#idChannelId').val(),
      amount: $('#idAmount').val(),
    }
    this.commonServiceProvider.savePageDataWithencryption(saveData, ScreenIdService.screen_list.samaCollateral, "List");
  }

  checkTabPinAndRedirectForUpdate(url) {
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
  checkAndGetScreenPermission() {
    let userDetails = this.commonServiceProvider.userInfo;
    console.log(userDetails.department)
    if (Object.keys(userDetails).length === 0) {
      this.commonServiceProvider.GetLoggedInUser().subscribe((item: any) => {
        console.log(item.department)
        // this.userDepartment = item.department;
        if(item.userType=="1"){
          // this.userTypeAdmin = true;
          // this.getDepartmentDropdown();
        }
        this.getscreenButtonsActions(item);
      }, error => {
        console.log(error.message);

      }, () => {
      });
    } else {
      // this.userDepartment = userDetails.department;
      if(userDetails.userType=="1"){
        // this.userTypeAdmin = true;
        // this.getDepartmentDropdown();
      }
      this.getscreenButtonsActions(userDetails)
    }
  }
  getscreenButtonsActions(item) {
    this.commonServiceProvider.GetsecurityScreenPermission(item.groupId, ScreenIdService.screen_list.samaCollateral).subscribe((item: any) => {
      this.screenPermissions = item;
      if (item.dspFl == "Y") {
        window.scrollTo(0, 0);
        setTimeout(() => {
        // $("#idStatus").val("APPLIED").attr("selected", "selected");
        // $('#idStatus').trigger('change');
        // $("#idDepartment").val(this.userDepartment).attr("selected", "selected");
        // $('#idDepartment').trigger('change');
        this.getProductIds();

        this.getTableConfig();
        // this.valueDate = { startDate: moment(), endDate: moment() };
        },100);

        setTimeout(() => {
          $('[data-toggle="tooltip"]').tooltip();
          $(".select2").select2();

        }, 200);

      }
    }, error => {
      console.log(error.message);

    }, () => {
    });
  }
  getTableConfig() {
    this.commonServiceProvider.GetTableConfig("SAMACOL").subscribe((item: any) => {
      if (item.code == undefined) {
        this.tableConfigOb = item;
      }
      // this.getPageDataFromLocal();
      this.getOutgoingCustomer();
    }, error => {

    }, () => {

    });
  }

  getOutgoingCustomer() {

    var token = this.token;
    this.dataTable = $('#samaCollateralTable').DataTable({
      'bProcessing': true,
      'bDeferRender': true,
      'ordering': false,
      colReorder: {
        realtime: false,
        order: (this.tableConfigOb.columnOrder).split(',').map(Number)
      },
      bAutoWidth: false,
      bServerSide: true,
      sAjaxSource: this.dataTableUrl,
      "iDisplayLength": 10,
      "aLengthMenu": [[10, 25, 50, 100], [10, 25, 50, 100]],
      "sPaginationType": "full_numbers",
      "paging": true,
      'fnServerParams': function (aoData) {

        var dataString = SamaCollateralComponent.obj.getSearchInputs();
        aoData.push({ name: "searchParam", value: dataString });

      },
      'fnServerData': (sSource, aoData, fnCallback, oSettings) => {
        oSettings.jqXHR = $.ajax({
          'dataType': 'json',
          'type': 'GET',
          'url': sSource,
          'data': aoData,
          beforeSend: (xhr) => {
            let token: any = this.commonServiceProvider.getUserDetailsWithToken()
            xhr.setRequestHeader(
              "Authorization",
              "Bearer " + token.access_token
            );
          },
          'success': (data)=> {
            this.commonServiceProvider.setStatusCount(this.statusCountList, data.countByStatus);
            fnCallback(data);
          },
          // 'error': function (e) {
          //   OutgoingCustomerPaymentComponent.obj.commonServiceProvider.ShowToasts('Event Code', 'Search', e.responseJSON.message, 'Danger');
          // }
          "error": (e) => {
						if (e.status == "403" || e.status == "401") {
						  this.commonServiceProvider.GoToErrorHandling(e);
						}}
        });
      },
      'sDom': "<rt><'row border-top pt-2'<'col-sm-12 col-md-5'l><'col-sm-12 col-md-7'p>>",
      'buttons': [
        'excel', 'pdf'
      ],
      'aoColumns': [
        { 'mDataProp': 'bankidId', 'bSortable': true },
        { 'mDataProp': 'productId', 'bSortable': false },
        { 'mDataProp': 'valueDate', 'bSortable': false },
        { 'mDataProp': 'samaReserve', 'bSortable': false,
        mRender: function (data) {
          return Number(parseFloat(data).toFixed(2)).toLocaleString("en", {
            minimumFractionDigits: 2,
          });
        }, },

        {
          'mDataProp': 'status', 'bSortable': false,
          "mRender": function (data) {
            if (data.toLowerCase() == 'processd') {
              return '<span class="badge badge-primary ipsh-badge-pending">Pending Approval</span>';
            }
            else if (data.toLowerCase() == 'delete') {
              return '<span class="badge badge-primary ipsh-badge-delete">Delete Approval</span>';
            }
            else if (data.toLowerCase() == 'verified') {
              return '<span class="badge badge-primary ipsh-badge-approve">Approved</span>';
            }
            else if (data.toLowerCase() == 'cancelled') {
              return '<span class="badge badge-primary ipsh-badge-reject">Cancelled</span>';
            }
            else if (data.toLowerCase() == 'applied') {
              return '<span class="badge badge-primary ipsh-badge-success">Applied</span>';
            }
            else if (data.toLowerCase() == 'deleted') {
              return '<span class="badge badge-primary ipsh-badge-repair">Deleted</span>';
            } else {
              return data;
            }
          },
        },
        { 'mDataProp': 'colPldgSama', 'bSortable': false,
        mRender: function (data) {
          return Number(parseFloat(data).toFixed(2)).toLocaleString("en", {
            minimumFractionDigits: 2,
          });
        }, },
        { 'mDataProp': 'colPldsAnci', 'bSortable': false,
        mRender: function (data) {
          return Number(parseFloat(data).toFixed(2)).toLocaleString("en", {
            minimumFractionDigits: 2,
          });
        }, },
        { 'mDataProp': 'unLiquidAssets', 'bSortable': false,
        mRender: function (data) {
          return Number(parseFloat(data).toFixed(2)).toLocaleString("en", {
            minimumFractionDigits: 2,
          });
        }, },
        { 'mDataProp': 'securedCrline', 'bSortable': false,
        mRender: function (data) {
          return Number(parseFloat(data).toFixed(2)).toLocaleString("en", {
            minimumFractionDigits: 2,
          });
        }, },
        { 'mDataProp': 'committedCrline', 'bSortable': false,
        mRender: function (data) {
          return Number(parseFloat(data).toFixed(2)).toLocaleString("en", {
            minimumFractionDigits: 2,
          });
        }, },
        { 'mDataProp': 'others', 'bSortable': false,
        mRender: function (data) {
          return Number(parseFloat(data).toFixed(2)).toLocaleString("en", {
            minimumFractionDigits: 2,
          });
        }, },
        { 'mDataProp': 'total', 'bSortable': false,
        mRender: function (data) {
          return Number(parseFloat(data).toFixed(2)).toLocaleString("en", {
            minimumFractionDigits: 2,
          });
        }, }
      ]
    });


    this.getCheckBoxesModal();
    $('#samaCollateralTable tbody').on('click', 'tr', (event) => {
      if (!$(event.currentTarget).hasClass("selected")) {
        $("#samaCollateralTable tbody tr").removeClass("selected");
        $(event.currentTarget).toggleClass("selected");
      } else {
        $(event.currentTarget).removeClass("selected");
      }
    });
  }

  getCheckBoxesModal() {
    let visibilityValues = [];
    visibilityValues = this.tableConfigOb.columnVisibility.split(",");
    for (let index = 0; index < visibilityValues.length; index++) {
      //const element = array[index];
      this.initialHead[visibilityValues[index]].isSelected = true;
    }
    for (let index = 0; index < this.initialHead.length; index++) {
      //const element = array[index];
      if (!this.initialHead[index].isSelected) {
        this.dataTable.column(index).visible(false);
      } else {
        this.dataTable.column(index).visible(true);
      }
    }
  }

  getProductIds() {
    this.samaCollateralService.getProductIds().subscribe((item) => {
      this.productIds = item;
    });
  }


  getSearchInputs() {
    // this.samaCollateralSearch.productId = $('#idProductId').val();
    console.log(this.samaCollateralSearch.productId);
    this.samaCollateralSearch.valueDate = $('#idValueDateRange').val();
   // outgoingCustPaySearch.fromDept = $('#idFromDep').val();
    if (Object.keys(this.samaCollateralSearch).length > 0) {
      console.log(this.samaCollateralSearch.productId);
      return JSON.stringify(this.samaCollateralSearch);
    }
    return "";
  }

  addColumn() {
    this.coloumDropdown = !this.coloumDropdown;
  }

  showHideColoum(values: any, data) {
    var newOrder = this.dataTable.colReorder.order();
    var col = parseInt(values.currentTarget.value);
    var index = jQuery.inArray(col, newOrder);

    if (data.isSelected == true) {
      this.dataTable.column(index).visible(true);
    } else {
      this.dataTable.column(index).visible(false);
    }

  }

  saveChanges(val) {
    var newOrder = this.dataTable.colReorder.order();
    let visibilityValues = [];
    for (let index = 0; index < this.initialHead.length; index++) {
      if (this.initialHead[index].isSelected) {
        visibilityValues.push(index);
      }
    }

    if (val == 0) {
      $(".add-dropdown-menu").removeClass("dropdown-menu-show");
    }
    if (visibilityValues.length == 0) {
      this.commonServiceProvider.ShowToasts('', '', "Please Select At Least One Column In Table.", 'Warning');
    }
    else {
      let userInfo = this.commonServiceProvider.GetUserInfo();
      this.tableConfigOb.id.screenId = "SAMACOL";
      this.tableConfigOb.id.userId = userInfo.userId;
      this.tableConfigOb.columnVisibility = visibilityValues.toString();
      this.tableConfigOb.columnOrder = newOrder.toString();
      this.commonServiceProvider.SaveTableConfig("SAMACOL", this.tableConfigOb).subscribe((item: any) => {

        if (item.code == "SUCCESS") {
          this.commonServiceProvider.ShowToasts('', '', item.message, 'Success');
        } else {
          this.commonServiceProvider.ShowToasts('', '', item.message, 'Danger');
        }
      }, error => {

      }, () => {

      });
    }
  }

  clear() {
    this.samaCollateralSearch= new samaCollateral();
    $('#idValueDateRange').val('');
    $(".select2").select2();
    $('#idAmount').val('');
    $('#idChannelId').val('');
    this.dataTable.draw();

  }

  deletePayment()
  {
    this.selectedBankId = null;
    this.selectedProductId = null;
    this.selectedValueDate = null;
    this.selectedTimeStamp = null;
    this.selectedChannelId = null;
    this.selectedBankId = null;
    if (this.dataTable.rows('.selected').data().length == 0) {
      // this.toastr.info("Please select a record to delete.", 'Outgoing Customer Payment', { positionClass: 'toast-bottom-right' });
      this.commonServiceProvider.ShowToasts('', '', "Please Select a Record To Delete.", 'Warning');
    } else if (this.dataTable.rows('.selected').data().length > 1) {
      // this.toastr.warning("Multiple record you can not delete.", 'Outgoing Customer Payment', { positionClass: 'toast-bottom-right' });
      this.commonServiceProvider.ShowToasts('', '', "Multiple Record You Cannot Delete.", 'Warning');
    } else {
      let status = this.dataTable.rows('.selected').data()[0].status;
      if (status == "DELETED" || status == "DELETE") {
        this.commonServiceProvider.ShowToasts('SAMA Collateral', 'Delete', 'SAMA Collateral  Already Deleted !', 'Info');
      } else {
        this.selectedBankId = this.dataTable.rows('.selected').data()[0].bankidId;
          this.selectedProductId = this.dataTable.rows('.selected').data()[0].productId;
          this.selectedValueDate = this.dataTable.rows('.selected').data()[0].valueDate;
          this.selectedTimeStamp = this.dataTable.rows('.selected').data()[0].timeStamp;

        $("#idDeleteGroupModal").modal("show");
      }
    }
  }

  verify()
  {
    this.selectedBankId = null;
    this.selectedProductId = null;
    this.selectedValueDate = null;
    this.selectedTimeStamp = null;
    if (this.dataTable.rows('.selected').data().length == 0) {
      this.commonServiceProvider.ShowToasts('', '', "Please Select a Record To Verify.", 'Warning');
      // this.toastr.info("Please select a record to verify.", 'Outgoing Customer Payment', { positionClass: 'toast-bottom-right' });
    } else if (this.dataTable.rows('.selected').data().length > 1) {
      this.commonServiceProvider.ShowToasts('', '', "Multiple Record You Cannot Verify.", 'Warning');
      // this.toastr.warning("Multiple record you can not verify.", 'Outgoing Customer Payment', { positionClass: 'toast-bottom-right' });
    } else {
      let status = this.dataTable.rows(".selected").data()[0].status;
      if (status != "PROCESSD" && status != "DELETE") {
        this.commonServiceProvider.ShowToasts('SAMA Collateral', 'Cancel', 'Verify Action Is Not Permitted !', 'Info');
      } else {

        let isPinned = this.checkTabPinAndRedirectForUpdate("/home/liquidity/verifySAMACollateral");
        if (isPinned) {
          this.commonServiceProvider.ShowToasts('SAMA Collateral', 'Verify', "Cannot Open Multiple Tab For Verify.", 'Warning');
        } else {
          this.selectedBankId = this.dataTable.rows('.selected').data()[0].bankidId;
          this.selectedProductId = this.dataTable.rows('.selected').data()[0].productId;
          this.selectedValueDate = this.dataTable.rows('.selected').data()[0].valueDate;
          this.selectedTimeStamp = this.dataTable.rows('.selected').data()[0].timeStamp;

          if (status == "VERIFIED") {
            this.commonServiceProvider.ShowToasts('Outgoing Customer Payment', 'Verify', 'Outgoing Customer Payment Already Verified !', 'Info');
          } else {
            this.isPreserve = true
            this.router.navigate(['./home/liquidity/verifySAMACollateral/' + this.selectedBankId +'/'+ this.selectedProductId +'/'+ this.selectedValueDate +'/'+ this.selectedTimeStamp ]);
          }
        }
      }
    }
  }

  update()
  {
    this.selectedChannelId = null;
    this.selectedBankId = null;
    this.selectedProductId = null;
    this.selectedValueDate = null;
    this.selectedTimeStamp = null;
    if (this.dataTable.rows('.selected').data().length == 0) {
      this.commonServiceProvider.ShowToasts('', '', "Please Select a Record To Update.", 'Warning');
      // this.toastr.info("Please select a record to update.", 'Outgoing Customer Payment', { positionClass: 'toast-bottom-right' });
    } else if (this.dataTable.rows('.selected').data().length > 1) {
      this.commonServiceProvider.ShowToasts('', '', "Multiple Record You Cannot Update.", 'Warning');
      // this.toastr.warning("Multiple record you can not update.", 'Outgoing Customer Payment', { positionClass: 'toast-bottom-right' });
    } else {
      let status = this.dataTable.rows(".selected").data()[0].status;
       if (status != "PROCESSD") {
        this.commonServiceProvider.ShowToasts('SAMA Collateral', 'Cancel', 'Update Action Is Not Permitted !', 'Info');
      } else {
        let isPinned = this.checkTabPinAndRedirectForUpdate("/home/liquidity/updateSAMACollateral");
        if (isPinned) {
          this.commonServiceProvider.ShowToasts('SAMA Collateral', 'Update', "Cannot Open Multiple Tab For Update.", 'Warning');
        } else {
          this.selectedBankId = this.dataTable.rows('.selected').data()[0].bankidId;
          this.selectedProductId = this.dataTable.rows('.selected').data()[0].productId;
          this.selectedValueDate = this.dataTable.rows('.selected').data()[0].valueDate;
          this.selectedTimeStamp = this.dataTable.rows('.selected').data()[0].timeStamp;
          this.isPreserve = true
          this.router.navigate(['./home/liquidity/updateSAMACollateral/' + this.selectedBankId +'/'+ this.selectedProductId +'/'+ this.selectedValueDate +'/'+ this.selectedTimeStamp ]);
        }
      }
    }
  }

  create()
  {
    this.isPreserve = true
    this.router.navigate(['./home/liquidity/createSAMACollateral']);
  }

  confirmDelete()
  {
    this.samaCollateralPK.bankidId=this.selectedBankId;
    this.samaCollateralPK.productId= this.selectedProductId;
    this.samaCollateralPK.valueDate=this.selectedValueDate;
    this.samaCollateralPK.timeStamp=this.selectedTimeStamp ;

    this.samaCollateralService.deleteSAMACollateral(this.samaCollateralPK).subscribe((item: any) => {
      this.selectedPshReference = null;
      this.selectedChannelId = null;
      this.selectedBankId = null;
      $("#idDeleteGroupModal").modal("hide");
      if (item.code.toLowerCase() == "success") {
        this.commonServiceProvider.LoadActivity.next(ScreenIdService.screen_list.samaCollateral);
        this.commonServiceProvider.ShowToasts('SAMA Collateral', 'Sub', item.message, 'Success');
      } else {
        this.commonServiceProvider.ShowToasts('SAMA Collateral', 'Sub', item.message, 'Danger');
      }

      this.dataTable.draw();
      // this.toastr.success(item.message, 'User', { positionClass: 'toast-bottom-right' });
    }, error => {
      this.commonServiceProvider.ShowToasts('SAMA Collateral', '', error.message, 'Danger');
    }, () => {

    });
  }

  search() {
    this.dataTable.draw();
  }

  cancelDelete() {
    $("#idDeleteGroupModal").modal("hide");
  }

  refreshByStatus(status: string) {
    $('#idStatus').val(status);
    this.search();

  }

  cancelCancel() {
    $("#idCancelGroupModal").modal("hide");
  }
}
export class HeaderConfig {
  name: string;
  isSelected: boolean;
}
