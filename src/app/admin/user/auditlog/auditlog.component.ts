import { Component, OnInit, AfterViewInit } from '@angular/core';
import { UserService } from '../services/user.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { User } from '../model/user.model';
import { CommonServiceProvider } from 'src/app/shared/services/common.service';
import { AppConfigurationServiceProvider } from 'src/app/shared/services/app.configuration.service';
import { AuditLog } from '../model/auditlog.model';
import { AuditLogHelper } from '../model/auditlog-helper.model';
import { SecurityPermissionService } from '../services/security-permission.service';
import { ScreenIdService } from 'src/app/shared/handler/screen.constant';
import { TableConfig } from '../../common/models/table-config.model';

declare var $: any;
declare var jQuery: any;
@Component({
    selector: 'app-auditlog',
    templateUrl: './auditlog.component.html',
    styleUrls: ['./auditlog.component.css']
})
export class AuditLogComponent implements OnInit {
    slect2: string = "";
    username: string = "";
    userObj: User = new User();
    tableConfigOb: TableConfig = new TableConfig();
    selectedUserIdForDelete: any;
    auditLogDatatable: any;
    coloumDropdown: boolean = false;
    initialHead: HeaderConfig[] = [
        { name: "USER_ID", isSelected: false },
        { name: "SCREEN_ID", isSelected: false },
        { name: "FUNCTION_ID", isSelected: false },
        { name: "DATE_TIME", isSelected: false },
        { name: "CODE", isSelected: false },
        { name: "DESCRIPTION", isSelected: false },
        // { name: "LONG_TIME", isSelected: false }

    ];
    auditLogDetailForSearch: AuditLog = new AuditLog();
    auditLogDetailIdForSearch: AuditLogHelper = new AuditLogHelper();
    tabdata = { pageName: "TABNAME.AUDIT_LOG", url: "/home/user/auditlog", isPinned: false, isActive: true };

    screenPermissions: any = {};
    dataTableUrl: string;

    // token: any = {};
    currentTabbedMenu: any = [];
    currentTab: boolean = false;
    constructor(private userService: UserService, private toastr: ToastrService, private router: Router,
        private securityPermissionService: SecurityPermissionService,
        private commonServiceProvider: CommonServiceProvider, private _app_config_service: AppConfigurationServiceProvider) {
            this.dataTableUrl = this._app_config_service.getRemoteServiceBaseUrl() + this._app_config_service.getApiService("auditLogDataTableUrl").toString();
            // this.token = this.commonServiceProvider.getUserDetailsWithToken();

        }

    ngOnInit(): void {
      this.tableConfigOb.columnOrder = "0,1,2,3,4,5";
      this.tableConfigOb.columnVisibility = "0,1,2,3,4,5";
      this.checkAndGetScreenPermission();
    }
    ngAfterViewInit() {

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
       this.commonServiceProvider.clearPageDataFromLocalStorage(ScreenIdService.screen_list.auditLog, "List");
       // localStorage.setItem(ScreenIdService.screen_list.securityUser + "-List-" + "Data", null);
     }

   }

   getPageDataFromLocal() {
    let decryptedData: any = {};
    decryptedData = this.commonServiceProvider.getPageDataWithDecryption(ScreenIdService.screen_list.auditLog, "List");
    if (!jQuery.isEmptyObject(decryptedData)) {
      $('#idUserId').val(decryptedData.userId);
      $('#idScreenId').val(decryptedData.screenId);
      $('#idFunctionId').val(decryptedData.functionId).trigger("change");
      $('#idStatus').val(decryptedData.status);
      $('#idDescription').val(decryptedData.description);
    }
   }

   savePageDataToLocal() {
    let saveData =
    {
      userId: $('#idUserId').val(),
      screenId: $('#idScreenId').val(),
      functionId: $('#idFunctionId').val(),
      status: $('#idStatus').val(),
      description: $('#idDescription').val()
    }

    this.commonServiceProvider.savePageDataWithencryption(saveData, ScreenIdService.screen_list.auditLog, "List");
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

      getscreenButtonsActions(item) {
        this.commonServiceProvider.GetsecurityScreenPermission(item.groupId, ScreenIdService.screen_list.auditLog).subscribe((item: any) => {
          this.screenPermissions = item;
          if (item.dspFl == "Y") {
            setTimeout(() => {
                $('[data-toggle="tooltip"]').tooltip();
                $(".select2").select2();
                this.getTableConfig();
                this.getPageDataFromLocal();
            }, 100);
          }
        }, error => {
          console.log(error.message);

        }, () => {
        });
      }

      getTableConfig() {
        this.commonServiceProvider.GetTableConfig(ScreenIdService.screen_list.auditLog).subscribe((item: any) => {
          if (item.code == undefined) {
            this.tableConfigOb = item;
          }

          this.getAuditLog();
        }, error => { },
        () => { });
      }

    getAuditLog() {
        $('input').on('keypress', function (event) {
            var regex = new RegExp("^[a-zA-Z0-9]+$");
            var key = String.fromCharCode(!event.charCode ? event.which : event.charCode);
            if (!regex.test(key)) {
               event.preventDefault();
               return false;
            }
          });
        // var token = this.token;
        this.auditLogDatatable = $('#auditList').DataTable({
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
                var dataString = "";
                // var userIdEditText = $('.userIdSearch').val();
                // var userNameEditText = $('.userNameSearch').val();
                // var statusEditText = $('.statusSearch').val();
                // var userType = $("#id-userType").val();
                // var userGroup = $("#user_group_search").val();
                dataString = JSON.stringify(this.auditLogDetailForSearch)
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
                    "success": fnCallback,
                    "error": (e) => {
                      if (e.status == "403" || e.status == "401") {
                        this.commonServiceProvider.GoToErrorHandling(e);
                      }
                    }
                    // "error": function (e) {
                    //     console.log(e.message);
                    // }
                });
            },
            "sDom": "<rt><'row border-top pt-2'<'col-sm-12 col-md-5'l><'col-sm-12 col-md-7'p>>",
            "aoColumns": [
                { "mDataProp": "userId", "bSortable": false },
                { "mDataProp": "screenId", "bSortable": false },
                {
                    "mDataProp": "functionId", "bSortable": false,
                    "mRender": function (data) {
                        if (data == 'C') {
                            return "CREATE";
                        } else if (data == 'D') {
                            return "DELETE";
                        } else if (data == 'V') {
                            return "VERIFY";
                        }else if (data == 'M') {
                            return "MODIFY";
                        }else{
                            return "NA";
                        }
                        return data;
                    }
                },
                { "mDataProp": "time", "bSortable": false },
                { "mDataProp": "status", "bSortable": false },
                { "mDataProp": "description", "bSortable": false },
                // { "mDataProp": "longTime", "bSortable": false }
              ]
        });

        this.getCheckBoxesModal();

        $('#auditList tbody').on('click', 'tr', (event) => {
            $(event.currentTarget).toggleClass('selected');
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
          this.auditLogDatatable.column(index).visible(false);
        } else {
          this.auditLogDatatable.column(index).visible(true);
        }
      }
    }

    addColumn() {
        this.coloumDropdown = !this.coloumDropdown;
    }

    showHideColoum(values: any, data) {
        var newOrder = this.auditLogDatatable.colReorder.order();
        var col = parseInt(values.currentTarget.value);
        var index = jQuery.inArray(col, newOrder);

        if (data.isSelected == true) {
            this.auditLogDatatable.column(index).visible(true);
        } else {
            this.auditLogDatatable.column(index).visible(false);
        }

    }

    saveChanges(val) {
        var newOrder = this.auditLogDatatable.colReorder.order();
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
        this.tableConfigOb.id.screenId = ScreenIdService.screen_list.auditLog;
        this.tableConfigOb.id.userId = userInfo.userId;
        this.tableConfigOb.columnVisibility = visibilityValues.toString();
        this.tableConfigOb.columnOrder = newOrder.toString();
        this.commonServiceProvider.SaveTableConfig(ScreenIdService.screen_list.auditLog,
          this.tableConfigOb).subscribe((item: any) => {

          if (item.code == "SUCCESS") {
            this.commonServiceProvider.ShowToasts('', '', item.message, 'Success');
          } else {
            this.commonServiceProvider.ShowToasts('', '', item.message, 'Danger');
          }
        }, error => { },
        () => { });
    }
    search() {
        this.slect2 = $("#idFunctionId").val();
        this.auditLogDetailIdForSearch.functionId = this.slect2;
        this.auditLogDetailForSearch.id = this.auditLogDetailIdForSearch;
        this.auditLogDatatable.draw();
    }
    clear() {
        $("#idFunctionId").val("").change();
        this.auditLogDetailForSearch = new AuditLog();
        this.auditLogDetailIdForSearch = new AuditLogHelper();
        this.auditLogDatatable.draw();
    }

    goToDetail() {
        if (this.auditLogDatatable.rows('.selected').data().length == 0) {
            this.commonServiceProvider.ShowToasts('', 'Create', "Please Select a Record To Show Detail.", 'Danger');
            //this.toastr.info("Please select a record to update.", 'User', { positionClass: 'toast-bottom-right' });
        } else if (this.auditLogDatatable.rows('.selected').data().length > 1) {
            this.commonServiceProvider.ShowToasts('', 'Create', "Multiple Record You Cannot Select To Show The Detail.", 'Danger');
            //  this.toastr.warning("Multiple record you can not update.", 'User', { positionClass: 'toast-bottom-right' });
        } else {
            let slectedlongTimeForUpdate = window.btoa(this.auditLogDatatable.rows('.selected').data()[0].longTime);
            let slectedfunctionIdForUpdate = window.btoa(this.auditLogDatatable.rows('.selected').data()[0].functionId);
            let slecteduserIdForUpdate = window.btoa(this.auditLogDatatable.rows('.selected').data()[0].userId);
            let slectedscreenIdForUpdate = window.btoa(this.auditLogDatatable.rows('.selected').data()[0].screenId);
            this.router.navigate(['./home/user/auditloghistory', slectedscreenIdForUpdate, slectedfunctionIdForUpdate, slecteduserIdForUpdate, slectedlongTimeForUpdate]);
        }
    }

    get(label) {
      return 'AUDIT_LOG.VIEW.' + label;
    }
}

export class HeaderConfig {
    name: string;
    isSelected: boolean;
}
