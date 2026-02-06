import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { ToastrService } from 'ngx-toastr';
import { CommonServiceProvider } from "src/app/shared/services/common.service";
import { TableConfig } from "../../common/models/table-config.model";
import { StatusCountModel } from "../../common/models/status-count-model";

import { AppConfigurationServiceProvider } from "src/app/shared/services/app.configuration.service";
import { ScreenIdService } from "src/app/shared/handler/screen.constant";
import { FitnessManagementService } from "../services/fitness-management.service";
import { FitnessManagementParaSearch } from "../model/fitness-management-para-search";
import { FitnessManagement } from "../model/fitness-management";



declare var $: any;
declare var jQuery: any;

@Component({
  selector: 'app-fitness-management',
  templateUrl: './fitness-management.component.html',
  styleUrls: ['./fitness-management.component.css']
})
export class FitnessManagementComponent implements OnInit {

  dataTableUrl: string;
  tabdata = {
    pageName: "TABNAME.FITNESS_MANAGEMENT_PARAMETER",
    url: "/home/fitness/fitnessManagement",
    isPinned: false,
    isActive: true,
  };
  currentTabbedMenu: any = [];
  currentTab: boolean = false;
  tableConfigOb: TableConfig = new TableConfig();
  screenPermissions: any = {};
  coloumDropdown: boolean = false
  statusCountList: StatusCountModel = new StatusCountModel();
  statusList: any;
  selectedForDelete: FitnessManagement = new FitnessManagement();
  fitnessTable :any;
  valueDate: any;
  membershipTypes:any[]=[];
  searchObj: FitnessManagementParaSearch = new FitnessManagementParaSearch();
  
  initialHead: HeaderConfig[] = [
    { name: "MEMBER_ID", isSelected: false },
    { name: "GYM_ID", isSelected: false },
    { name: "NAME", isSelected: false },
    { name: "DATE_OF_BIRTH", isSelected: false },
    { name: "GENDER", isSelected: false },
    { name: "CONTACT_NUMBER", isSelected: false },
    { name: "EMAIL", isSelected: false },
    { name: "MEMBERSHIP", isSelected: false },
    { name: "START_DATE", isSelected: false },
    { name: "END_DATE", isSelected: false },
    { name: "STATUS", isSelected: false },
    { name: "MODIFIED_BY", isSelected: false },
    { name: "MODIFIED_TIME", isSelected: false },
  ];
  

  constructor(
    private toastr: ToastrService,
    private router: Router,
    private commonServiceProvider: CommonServiceProvider,
    private _app_config_service: AppConfigurationServiceProvider,
    private fitnessManagementService: FitnessManagementService
  ) {
    this.dataTableUrl =
      this._app_config_service.getRemoteServiceBaseUrl() +
      this._app_config_service.getApiService("searchFitness").toString();
  }

  ngOnInit(): void {
    this.tableConfigOb.columnOrder = "0,1,2,3,4,5,6,7";
    this.tableConfigOb.columnVisibility = "0,1,2,3,4,5,6,7";
    this.checkAndGetScreenPermission();
    this.getMembershipTypes();
  }
  getMembershipTypes(){
    this.fitnessManagementService.getMembershipTypes().subscribe(data=>{
      this.membershipTypes=data;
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
        ScreenIdService.screen_list.fitnessManagement,
        "List"
      );
    }
  }
  savePageDataToLocal() {
    let saveData = this.searchObj;
    this.commonServiceProvider.savePageDataWithencryption(
      saveData,
      ScreenIdService.screen_list.fitnessManagement,
      "List"
    );
  }
  getPageDataFromLocal() {
    let decryptedData: any = {};
    decryptedData = this.commonServiceProvider.getPageDataWithDecryption(
      ScreenIdService.screen_list.fitnessManagement,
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
        ScreenIdService.screen_list.fitnessManagement
      )
      .subscribe(
        (item: any) => {
          this.screenPermissions = item;
          if (item.dspFl == "Y") {
            setTimeout(() => {
              this.getStatusList();
              this.getPageDataFromLocal();
              this.getTableConfig();
            }, 100);
          }
        },
        (error) => {},
        () => {}
      );
  }
  getStatusList() {
    this.statusList = this.commonServiceProvider.getStatusListPaymentMangement();
  }
  getTableConfig() {
    this.commonServiceProvider.GetTableConfig(ScreenIdService.screen_list.fitnessManagement).subscribe((item: any) => {
      if (item.code == undefined) {
        this.tableConfigOb = item;
      }
      this.getTableDetails();
    }, error => { },
    () => { });
  }
  getTableDetails() {
    this.fitnessTable = $('#fitnessTable').DataTable({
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
						}}
        });
      },
      "dom": "<rt><'row border-top pt-2'<'col-sm-12 col-md-5'l><'col-sm-12 col-md-7'p>>",
      "aoColumns": [
        { "mDataProp": "memberId", "bSortable": false },
        { "mDataProp": "gymId", "bSortable": false },
        { "mDataProp": "name", "bSortable": false },
        { "mDataProp": "dob", "bSortable": false },
        { "mDataProp": "gender", "bSortable": false },
        { "mDataProp": "contactNumber", "bSortable": false },
        { "mDataProp": "email", "bSortable": false },
        { "mDataProp": "membership", "bSortable": false },
        {"mDataProp": "startDate", "bSortable": false},
        { "mDataProp": "endDate", "bSortable": false},
        {
          "mDataProp": "status", "bSortable": false,
          "mRender": function (data) {
            if (data == 'PROCESSD') {
              return '<span class="badge badge-primary ipsh-badge-pending">Pending Approval</span>';
            } else if (data == 'VERIFIED') {
              return '<span class="badge badge-primary ipsh-badge-approve">Approved</span>';
            } else if (data == 'DELETED') {
              return '<span class="badge badge-primary ipsh-badge-delete">Deleted</span>';
            }
            return data;
          }
        },
        { "mDataProp": "modifiedBy", "bSortable": false },
        { "mDataProp": "modifiedTime", "bSortable": false }
     ]
    });

    this.getCheckBoxesModal();

    // $('#paymtMangParamTable tbody').on('click', 'tr', (event) => {
    //   if (!$(event.currentTarget).hasClass('selected')) {
    //     $('#paymtMangParamTable tbody tr').removeClass("selected");
    //     $(event.currentTarget).addClass('selected');
    //   } else {
    //     $(event.currentTarget).removeClass("selected");
    //   }
    // });

    $('#fitnessTable tbody').on('click', 'tr', (event) => {
      $(event.currentTarget).toggleClass('selected');
    });

    $(document).on('click', (event) => {
      if (!$(event.target).closest('#fitnessTable').length) {
        $('#fitnessTable tbody tr').removeClass('selected');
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
        this.fitnessTable.column(index).visible(false);
      } else {
        this.fitnessTable.column(index).visible(true);
      }
    }
  }
  clear() {
    this.searchObj = new FitnessManagementParaSearch();
    $('#idValueDateRange').val('');
    this.fitnessTable.draw();
  }

  search() {
    this.fitnessTable.draw();
  }

  get(label) {
    return 'FITNESS_MANAGEMENT_PARAMETER.FIELD.' + label;
  }

  addColumn() {
    this.coloumDropdown = !this.coloumDropdown;
  }

  showHideColoum(values: any, data) {
    var newOrder = this.fitnessTable.colReorder.order();
    var col = parseInt(values.currentTarget.value);
    var index = jQuery.inArray(col, newOrder);
    if (data.isSelected == true) {
      this.fitnessTable.column(index).visible(true);
    } else {
      this.fitnessTable.column(index).visible(false);
    }
  }
  saveChanges(val) {
    var newOrder = this.fitnessTable.colReorder.order();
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
    this.tableConfigOb.id.screenId = ScreenIdService.screen_list.fitnessManagement;
    this.tableConfigOb.id.userId = userInfo.userId;
    this.tableConfigOb.columnVisibility = visibilityValues.toString();
    this.tableConfigOb.columnOrder = newOrder.toString();
    this.commonServiceProvider.SaveTableConfig(ScreenIdService.screen_list.fitnessManagement,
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
    this.router.navigate(['./home/fitness/createFitnessManagement']);
  }

  update() {
    if (this.fitnessTable.rows('.selected').data().length == 0) {
      // this.toastr.info("Please Select a Record To Update.", "Payment Management Parameter", {
      //   positionClass: "toast-bottom-right",
      // });
      this.commonServiceProvider.ShowToasts('', '', "Please Select a Record To Update.", 'Warning');
    } else if (this.fitnessTable.rows('.selected').data().length > 1) {
      // this.toastr.info("Multiple Record You Cannot Update.", "Payment Management Parameter", {
      //   positionClass: "toast-bottom-right",
      // });
      this.commonServiceProvider.ShowToasts('', '', "Multiple Record You Cannot Update.", 'Warning');
    } else {
      let isPinned = this.checkTabPinAndRedirect("/home/payment/updatePaymentManagement");
      if (isPinned) {
        this.commonServiceProvider.ShowToasts('', '', "Cannot Open Multiple Tab For Update.", 'Warning');
      } else{
        var memberId = this.fitnessTable.rows('.selected').data()[0].memberId;
        var gymId = this.fitnessTable.rows('.selected').data()[0].gymId;
        let selectedMemberId = window.btoa(memberId);
        let selectedGymId = window.btoa(gymId);
        this.router.navigate(['./home/fitness/updateFitnessManagement/' + selectedMemberId + '/' + selectedGymId ]);
      }
    }
  }

  verify() {
    if (this.fitnessTable.rows(".selected").data().length == 0) {
      // this.toastr.info("Please Select a Record To Verify.", "Liquidity Management Parameter", {
      //   positionClass: "toast-bottom-right",
      // });
      this.commonServiceProvider.ShowToasts('', '', "Please Select a Record To Verify.", 'Warning');

    } else if (this.fitnessTable.rows(".selected").data().length > 1) {
      // this.toastr.warning("Multiple Record  Cannot Verified.", "Liquidity Management Parameter", {
      //   positionClass: "toast-bottom-right",
      // });
      this.commonServiceProvider.ShowToasts('', '', "Multiple Record You Cannot Verify.", 'Warning');
    } else {
        let isPinned = this.checkTabPinAndRedirect("home/payment/verifyPaymentManagement/");
        if (isPinned) {
          this.commonServiceProvider.ShowToasts('', '', "Cannot Open Multiple Tab For Verify.", 'Warning');
        } else{
          var status = this.fitnessTable.rows(".selected").data()[0].status;
          if (status == "VERIFIED") {
            this.commonServiceProvider.ShowToasts("", "", "Payment Management Parameter Details Already Verified!", "Info");
          } else {
            var memberId = this.fitnessTable.rows('.selected').data()[0].memberId;
            var gymId = this.fitnessTable.rows('.selected').data()[0].gymId;
            let selectedMemberId = window.btoa(memberId);
            let selectedGymId = window.btoa(gymId);
            this.router.navigate(['./home/fitness/verifyFitnessManagement/' + selectedMemberId + '/' + selectedGymId ]);
          }
        }
    }
  }

  deleteModal() {
    if (this.fitnessTable.rows(".selected").data().length == 0) {
      // this.toastr.info("Please Select a Record To Delete.", "Liquidity Management Parameter",
      //   { positionClass: "toast-bottom-right" }
      // );
      this.commonServiceProvider.ShowToasts('', '', "Please Select a Record To Delete.", 'Warning');
    } else if (this.fitnessTable.rows(".selected").data().length > 1) {
      // this.toastr.warning("Multiple Record You Cannot Delete.", "Liquidity Management Parameter",
      //   { positionClass: "toast-bottom-right" }
      // );
      this.commonServiceProvider.ShowToasts('', '', "Multiple Record You Cannot Delete.", 'Warning');
    } else {
      let status = this.fitnessTable.rows(".selected").data()[0].status;
      if (status == "DELETED" || status == "DELETE") {
        this.commonServiceProvider.ShowToasts("", "", "Payment Management Parameter Details Already Deleted!", "Info");
      } else {
        this.selectedForDelete.memberId = this.fitnessTable.rows('.selected').data()[0].memberId;
        this.selectedForDelete.gymId = this.fitnessTable.rows('.selected').data()[0].gymId;
        $("#delete-LiqManParam-modal").modal("show");
      }
    }
  }

  deleteConfirm() {
    this.fitnessManagementService.deleteFitness(this.selectedForDelete).subscribe((item: any) => {
      this.selectedForDelete = new FitnessManagement();
      $("#delete-LiqManParam-modal").modal("hide");
      if (item.code.toLowerCase() == "success") {
        this.commonServiceProvider.ShowToasts("", "", item.message, "Success");
      } else {
        this.commonServiceProvider.ShowToasts("", "", item.message, "Danger");
      }
      this.fitnessTable.draw();
    }, error => {
      this.commonServiceProvider.ShowToasts("", "", error.message, "Danger");
    }, () => {
    });
  }

  deleteCancel() {
    this.selectedForDelete = new FitnessManagement();
    $("#delete-LiqManParam-modal").modal("hide");
  }


}

export class HeaderConfig {
  name: string;
  isSelected: boolean;
}
