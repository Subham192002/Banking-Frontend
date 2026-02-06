import { Component, OnInit, AfterViewInit } from '@angular/core';
import { UserService } from '../services/user.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { User } from '../model/user.model';
import { CommonServiceProvider } from 'src/app/shared/services/common.service';
import { AppConfigurationServiceProvider } from 'src/app/shared/services/app.configuration.service';
import { TableConfig } from '../../common/models/table-config.model';
import { ScreenIdService } from 'src/app/shared/handler/screen.constant';
import * as CryptoJS from 'crypto-js';

declare var $: any;
declare var jQuery: any;
@Component({
  selector: 'app-landing',
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.css']
})
export class LandingComponent implements OnInit {
  static obj: LandingComponent;
  slect2: string = "";
  username: string = "";
  userObj: User = new User();
  selectedUserIdForDelete: any;
  userDatatable: any;
  dataTableUrl: string;
  coloumDropdown: boolean = false;
  securityUser: any = {};
  initialHead: HeaderConfig[] = [


    { name: "USER_ID", isSelected: false },
    { name: "USER_NAME", isSelected: false },
    { name: "GROUP_ID", isSelected: false },
    { name: "GROUP_NAME", isSelected: false },
    { name: "EMAIL_ID", isSelected: false },
    { name: "CELL_PHONE", isSelected: false },
    { name: "STATUS", isSelected: false }];

  tabdata = { pageName: "TABNAME.SECURITY_USER", url: "/home/user/landing", isPinned: false, isActive: true };
  tableConfigOb: TableConfig = new TableConfig();
  currentTabbedMenu: any = [];
  currentTab: boolean = false;
  statusCountList: StatusCountModel = new StatusCountModel();
  // token: any = {};
  constructor(private userService: UserService, private toastr: ToastrService, private router: Router,
    private commonServiceProvider: CommonServiceProvider, private _app_config_service: AppConfigurationServiceProvider) {
    this.dataTableUrl = this._app_config_service.getRemoteServiceBaseUrl() + this._app_config_service.getApiService("getSecUserTable").toString();
    this.tableConfigOb.columnOrder = "1,2,3,4,5,6";
    this.tableConfigOb.columnVisibility = "1,2,3,4,5,6";


    // this.token = this.commonServiceProvider.getUserDetailsWithToken();

  }


  ngOnInit() {

    LandingComponent.obj = this;
    this.userObj.group.groupId = $("#user_resistration_user_group_id").val();
    this.checkAndGetScreenPermission();
  }



  public ngOnDestroy() {
   // this.currentTabbedMenu = this.commonServiceProvider.getTabDetails();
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
      this.commonServiceProvider.clearPageDataFromLocalStorage(ScreenIdService.screen_list.securityUser, "List");
      // localStorage.setItem(ScreenIdService.screen_list.securityUser + "-List-" + "Data", null);
    }

  }


  // clearPageDataFromLocalStorage() {
  //   localStorage.removeItem(this._app_config_service.getAppName() + "-" + ScreenIdService.screen_list.securityUser + "-List-" + "Data")
  // }

  getPageDataFromLocal() {
    // let localStorageEncryptedData = localStorage.getItem(this._app_config_service.getAppName() + "-" + ScreenIdService.screen_list.securityUser + "-List-" + "Data");

    let decryptedData: any = {};
    decryptedData = this.commonServiceProvider.getPageDataWithDecryption(ScreenIdService.screen_list.securityUser, "List");
    if (!jQuery.isEmptyObject(decryptedData)) {


      $('#idUserId').val(decryptedData.userId);
      $('#idUserName').val(decryptedData.userName);
      $("#idStatus").val(decryptedData.status).trigger("change");
      $("#idUserType").val(decryptedData.userType).trigger("change");
    }


  }

  savePageDataToLocal() {
    let saveData =
    {
      userId: $('#idUserId').val(),
      status: $('#idStatus').val(),
      userType: $('#idUserType').val(),
      userName: $('#idUserName').val()
    }

    this.commonServiceProvider.savePageDataWithencryption(saveData, ScreenIdService.screen_list.securityUser, "List");
  }

  checkTabPinAndRedirectForUpdate(url) {
    let flag = false;
  //  let currentTabbedMenu = this.commonServiceProvider.getTabDetails();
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
    if (Object.keys(userDetails).length === 0) {
      this.commonServiceProvider.GetLoggedInUser().subscribe((item: any) => {
        this.getscreenButtonsActions(item);
      }, error => {
        console.log(error.message);

      }, () => {
      });
    } else {
      this.getscreenButtonsActions(userDetails)
    }
  }
  screenPermissions: any = {};
  getscreenButtonsActions(item) {
    this.commonServiceProvider.GetsecurityScreenPermission(item.groupId, ScreenIdService.screen_list.securityUser).subscribe((item: any) => {
      this.screenPermissions = item;
      if (item.dspFl == "Y") {
        setTimeout(() => {
          $('[data-toggle="tooltip"]').tooltip();
          $(".select2").select2();

          this.getPageDataFromLocal();

          this.getTableConfig();
        }, 100);
      }
    }, error => {
      console.log(error.message);
    }, () => {
    });
  }


  ngAfterViewInit() {
    $('[data-toggle="tooltip"]').tooltip();
    $(".select2").select2();
    $("#idUserType").val("").trigger("change");

  }

  getTableConfig() {
    this.commonServiceProvider.GetTableConfig("SECACUSR").subscribe((item: any) => {
      if (item.code == undefined) {
        this.tableConfigOb = item;
      }

      this.getUsers();
    }, error => {

    }, () => {

    });
  }

  getUsers() {
    // var token = this.token;//JSON.parse(localStorage.getItem(this._app_config_service.getAppName() + "-" + "tokendetails"));

    this.userDatatable = $('#userList').DataTable({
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
      // "iDisplayLength": 10,
      // "aLengthMenu": [[10, 25, 50, 100], [10, 25, 50, 100]],
      // "sPaginationType": "full_numbers",
      // "paging": true,
      "fnServerParams": function (aoData) {
        var dataString = LandingComponent.obj.getSearchInputs();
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
          // "success": fnCallback,
          "error": (e) => {
            if (e.status == "403" || e.status == "401") {
              this.commonServiceProvider.GoToErrorHandling(e);
            }
          }
          // "error": function (e) {
          //   LandingComponent.obj.commonServiceProvider.ShowToasts('User Details', 'Search', e.responseJSON.message, 'Danger');
          // }
        });
      },
      // "bSort": false,
      "sDom": "<rt><'row border-top pt-2'<'col-sm-12 col-md-5'l><'col-sm-12 col-md-7'p>>",
      "aoColumns": [/*{"mDataProp": "userId", "bSortable":  false,
                         "mRender": function(data){
                             return '<input type="checkbox">  ' ;
                         }
                     },*/
        { "mDataProp": "userId", "bSortable": false },
        { "mDataProp": "userName", "bSortable": false },
        { "mDataProp": "groupId", "bSortable": false, },
        { "mDataProp": "groupName", "bSortable": false },
        { "mDataProp": "emailId", "bSortable": false },
        { "mDataProp": "cellPhone", "bSortable": false },
        {
          "mDataProp": "status", "bSortable": false,
          "mRender": function (data) {
            // if (data == 'PROCESSD') {
            //   return "Pending Approval";
            // } else if (data == 'DELETE') {
            //   return "Deleted";
            // } else if (data == 'VERIFIED') {
            //   return "Approved";
            // }
            // return data;

            if (data == 'PROCESSD') {
              return '<span class="badge badge-primary ipsh-badge-pending">Pending Approval</span>';
            } else if (data == 'DELETE') {
              return '<span class="badge badge-primary ipsh-badge-delete-approval">Delete Approval</span>';
            } else if (data == 'VERIFIED') {
              return '<span class="badge badge-primary ipsh-badge-approve">Approved</span>'
            } else if (data == 'REJECT') {
              return '<span class="badge badge-primary ipsh-badge-reject">Rejected</span>'
            } else if (data == 'DELETED') {
              return '<span class="badge badge-primary ipsh-badge-delete">Deleted</span>'
            } else if (data == 'RECEIVED') {
              return '<span class="badge badge-primary ipsh-badge-approve">Processed</span>'
            }
            return data;
          }
        }]
    });

    this.getCheckBoxesModal();

    $('#userList tbody').on('click', 'tr', (event) => {
      // console.log(event);
      $(event.currentTarget).toggleClass('selected');
    });
  }

  addColumn() {
    this.coloumDropdown = !this.coloumDropdown;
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
        this.userDatatable.column(index).visible(false);
      } else {
        this.userDatatable.column(index).visible(true);
      }
    }
  }

  getSearchInputs() {
    let userSearch: User = new User();
    userSearch.userId = $('#idUserId').val();
    userSearch.status = $('#idStatus').val();
    userSearch.userType = $('#idUserType').val();
    userSearch.userName = $('#idUserName').val();
    if (userSearch.userId == null || userSearch.userId == undefined) {
      userSearch.userId = '';
    }
    if (userSearch.status == null || userSearch.status == undefined) {
      userSearch.status = '';
    }
    if (userSearch.userType == null || userSearch.userType == undefined) {
      userSearch.userType = '';
    }
    if (userSearch.userName == null || userSearch.userName == undefined) {
      userSearch.userName = '';
    }
    if (Object.keys(userSearch).length > 0) {
      return JSON.stringify(userSearch);
    }
    return "";
  }

  search() {
    this.slect2 = $("#id-userType").val();
    this.userDatatable.draw();
  }
  clear() {
    $('#idUserId').val('');
    $('#idUserType').val('');
    $('#idStatus').val('');
    $('#idUserName').val('');
    $("#idStatus").val("").trigger("change");
    $("#idUserType").val("").trigger("change");
    this.userDatatable.draw();
    //  this.savePageDataWithencryption();

  }
  createUser() {
    this.router.navigate(['./home/user/create']);
  }
  updateUser() {
    if (this.userDatatable.rows('.selected').data().length == 0) {
      this.commonServiceProvider.ShowToasts('', '', "Please Select a Record To Update.", 'Warning');
    } else if (this.userDatatable.rows('.selected').data().length > 1) {
      this.commonServiceProvider.ShowToasts('', '', "Multiple Record You Cannot Update.", 'Warning');
    } else {

      let isPinned = this.checkTabPinAndRedirectForUpdate("/home/user/update");
      if (isPinned) {
        this.commonServiceProvider.ShowToasts('', '', "Cannot Open Multiple Tab For Update.", 'Warning');
      } else {
        let slectedIdForUpdate = window.btoa(this.userDatatable.rows('.selected').data()[0].userId);
        this.router.navigate(['./home/user/update', slectedIdForUpdate]);
      }

    }

  }

  deleteUser() {
    if (this.userDatatable.rows('.selected').data().length == 0) {
      this.commonServiceProvider.ShowToasts('', '', "Please Select a Record To Delete.", 'Warning');
      //this.toastr.info("Please select a record to delete.", 'User', { positionClass: 'toast-bottom-right' });
    } else if (this.userDatatable.rows('.selected').data().length > 1) {
      this.commonServiceProvider.ShowToasts('', '', "Multiple Record You Cannot Delete.", 'Warning');
      //  this.toastr.warning("Multiple record you can not delete.", 'User', { positionClass: 'toast-bottom-right' });
    } else {
      let status = this.userDatatable.rows('.selected').data()[0].status;
      if (status && status.toLowerCase() == "processd" || status.toLowerCase() == "verified") {
        this.selectedUserIdForDelete = this.userDatatable.rows('.selected').data()[0].userId;
      //console.log(this.selectedUserIdForDelete);
      $("#delete-user-modal").modal("show");
    // }
      } else if (status && status.toLowerCase() == "deleted") {
        this.commonServiceProvider.ShowToasts('', '', "Record Already Deleted !", 'Danger');
      }
     else if (status && status.toLowerCase() == "delete") {
      this.commonServiceProvider.ShowToasts('', '', "User pending delete approval !", 'Danger');
     }


    }


  }

  confirmDeleteUser() {
    this.userService.DeleteUser(this.selectedUserIdForDelete).subscribe((item: any) => {
      this.selectedUserIdForDelete = "";
      $("#delete-user-modal").modal("hide");
      console.log(item);
      this.commonServiceProvider.ShowToasts('User', 'Sub', item.message, 'Success');
      this.userDatatable.draw();
      // this.toastr.success(item.message, 'User', { positionClass: 'toast-bottom-right' });
    }, error => {
      console.log("error")
    }, () => {
      console.log("finally")
    });
  }

  cancelDeleteUser() {
    this.selectedUserIdForDelete = "";
    $("#delete-user-modal").modal("hide");
  }

  showHideColoum(values: any, data) {
    var newOrder = this.userDatatable.colReorder.order();
    var col = parseInt(values.currentTarget.value);
    var index = jQuery.inArray(col, newOrder);

    if (data.isSelected == true) {
      this.userDatatable.column(index).visible(true);
    } else {
      this.userDatatable.column(index).visible(false);
    }

  }
  get(label) {
    return "SECUSER.DISPLAY." + label;
  }


  saveChanges(val) {
    var newOrder = this.userDatatable.colReorder.order();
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
      this.tableConfigOb.id.screenId = "SECACUSR";
      this.tableConfigOb.id.userId = userInfo.userId;
      this.tableConfigOb.columnVisibility = visibilityValues.toString();
      this.tableConfigOb.columnOrder = newOrder.toString();
      this.commonServiceProvider.SaveTableConfig("SECACUSR", this.tableConfigOb).subscribe((item: any) => {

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
  Verify() {
    if (this.userDatatable.rows('.selected').data().length == 0) {
      this.commonServiceProvider.ShowToasts('', '', "Please Select a Record To Verify.", 'Warning');
      // this.toastr.info("Please select a record to Verify.", 'User Details', { positionClass: 'toast-bottom-right' });
    } else if (this.userDatatable.rows('.selected').data().length > 1) {
      this.commonServiceProvider.ShowToasts('', '', "Multiple Record Cannot Verify.", 'Warning');
      // this.toastr.warning("Multiple record  can not verified.", 'User Details', { positionClass: 'toast-bottom-right' });
    } else {




      let isPinned = this.checkTabPinAndRedirectForUpdate("/home/user/verify");
      if (isPinned) {
        this.commonServiceProvider.ShowToasts('', '', "Cannot Open Multiple Tab For Verify.", 'Warning');
      } else {
        var status: any;
        var userId: any;
        status = this.userDatatable.rows('.selected').data()[0].status;
        userId = this.userDatatable.rows('.selected').data()[0].userId;
        if (status == "VERIFIED") {
          this.commonServiceProvider.ShowToasts('User Details', 'Verify', 'User Details Already Verified !', 'Info');
        } else {
          let id = window.btoa(userId);
          this.router.navigate(['./home/user/verify', id]);
        }
      }
    }
  }
  uploadModalOpen() {
    $(".sortable").sortable();
    $("#upload-con").removeClass("uploading");
    $("#upload-con").removeClass("uploaded");
    $("#upload-file-modal").modal("show")
  }
  getFileContent(event) {
    setTimeout(() => {
      $("#upload-con").addClass("uploading");
    }, 200);
    setTimeout(() => {
      $("#upload-con").addClass("uploaded");
    }, 3000);


  }

  refreshByStatus(status: string) {
    $("#idStatus").val(status).trigger("change");
    this.search();
  }
}

export class HeaderConfig {
  name: string;
  isSelected: boolean;
}

export class StatusCountModel {
  delete: number;
  deleted: number;
  processd: number;
  totalStatus: number;
  verified: number;
  constructor() {
      this.delete = 0;
      this.deleted = 0;
      this.processd = 0;
      this.totalStatus = 0;
      this.verified = 0;
  }
}
