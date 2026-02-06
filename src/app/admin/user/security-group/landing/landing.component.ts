import { Component, OnInit } from '@angular/core';
import { CommonServiceProvider } from 'src/app/shared/services/common.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AppConfigurationServiceProvider } from 'src/app/shared/services/app.configuration.service';
import { SecurityGroup } from '../../model/security-group';
import { SecurityGroupService } from '../../services/security-group.service';
import { ScreenIdService } from 'src/app/shared/handler/screen.constant';
import { TableConfig } from 'src/app/admin/common/models/table-config.model';

declare var $: any;
declare var jQuery: any;
@Component({
  selector: 'app-security-group-landing',
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.css']
})
export class SecurityGroupLandingComponent implements OnInit {
  selectedUserIdForDelete: any;
  groupDatatable: any;
  dataTableUrl: string;
  coloumDropdown: boolean = false;
  groupObj: SecurityGroup = new SecurityGroup();
  dataTableOrder: string  = "6,3,0,2,1,4,5";
  initialHead: HeaderConfig[] = [
      { name: "HOME_SCREEN", isSelected: false },
      { name: "GROUP_ID", isSelected: false },
      { name: "GROUP_NAME", isSelected: false },
      { name: "GROUP_TYPE", isSelected: false },
      { name: "STATUS", isSelected: false },
      { name: "HOME_URL", isSelected: false }];


      tabdata = {pageName:"TABNAME.SECURITY_GROUP",url:"/home/user/securityGroupLanding",isPinned:false,isActive:true};
      tableConfigOb: TableConfig = new TableConfig();
      // token: any = {};
      currentTabbedMenu: any = [];
      currentTab: boolean = false;
  constructor(private _app_config_service: AppConfigurationServiceProvider,private securityGroupService: SecurityGroupService, private toastr: ToastrService, private router: Router,private commonServiceProvider: CommonServiceProvider) {
    this.dataTableUrl =this._app_config_service.getRemoteServiceBaseUrl()+ this._app_config_service.getApiService("getSecurityGroupTable").toString();
    this.tableConfigOb.columnOrder = "0,1,2,3,4,5";
    this.tableConfigOb.columnVisibility = "0,1,2,3,4,5";

    // this.token = this.commonServiceProvider.getUserDetailsWithToken();
  }

  ngOnInit(): void {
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
     this.commonServiceProvider.clearPageDataFromLocalStorage(ScreenIdService.screen_list.securityGroup, "List");
     // localStorage.setItem(ScreenIdService.screen_list.securityUser + "-List-" + "Data", null);
   }

 }

 getPageDataFromLocal() {
  let decryptedData: any = {};
  decryptedData = this.commonServiceProvider.getPageDataWithDecryption(ScreenIdService.screen_list.securityGroup, "List");
  if (!jQuery.isEmptyObject(decryptedData)) {
    $('#idGroupId').val(decryptedData.groupId);
    $('#idGroupName').val(decryptedData.groupName)
    $("#idGroupType").val(decryptedData.groupType).trigger("change");
    $("#idGroupStatus").val(decryptedData.groupStatus).trigger("change");
  }
 }

 savePageDataToLocal() {
  let saveData =
  {
    groupId: $('#idGroupId').val(),
    groupName: $('#idGroupName').val(),
    groupType: $("#idGroupType").val(),
    groupStatus: $("#idGroupStatus").val()
  }

  this.commonServiceProvider.savePageDataWithencryption(saveData, ScreenIdService.screen_list.securityGroup, "List");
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
  this.commonServiceProvider.GetsecurityScreenPermission(item.groupId, ScreenIdService.screen_list.securityGroup).subscribe((item: any) => {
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

getTableConfig() {
  this.commonServiceProvider.GetTableConfig("SECACGRP").subscribe((item: any) => {
      if (item.code == undefined) {
          this.tableConfigOb = item;
      }
      this.getGroups();
  }, error => {

  }, () => {

  });
}

getGroups(){
  // $('[data-toggle="tooltip"]').tooltip();
  // $(".select2").select2();
      // var token = JSON.parse(localStorage.getItem(this._app_config_service.getAppName() + "-" +"tokendetails"));
      // var token = this.token;
      this.groupDatatable = $('#idGroupList').DataTable({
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
              var dataString = "";
              var groupIdEditText = $('#idGroupId').val();
              var groupNameEditText = $('#idGroupName').val();
              var groupType = $("#idGroupType").val();
              var groupStatus = $("#idGroupStatus").val();
              dataString = JSON.stringify({
              groupId: groupIdEditText,
              groupName: groupNameEditText,
              groupType: groupType,
              status: groupStatus});
              // }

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
          // "bSort": false,
           "sDom": "<rt><'row border-top pt-2'<'col-sm-12 col-md-5'l><'col-sm-12 col-md-7'p>>",
          "aoColumns": [
              { "mDataProp": "homeScreen", "bSortable": false },
              { "mDataProp": "groupId", "bSortable": false },
              { "mDataProp": "groupName", "bSortable": false, },
              {"mDataProp": "groupType", "bSortable": false,
              "mRender": function(data) {
                  if(data == 1){
                    return "Bank User";
                  }else if(data==2){
                    return "Corporate User";
                  }
                  return data;
              }
            },

              {
                  "mDataProp": "status", "bSortable": false,
                  "mRender": function (data) {
                      if (data == 'PROCESSD') {
                          return "Pending Approval";
                      } else if (data == 'DELETE') {
                          return "Delete";
                      } else if (data == 'VERIFIED') {
                          return "Approved";
                      }else if (data == 'DELETED') {
                        return "Deleted";
                    }
                      return data;
                  }
              },
              { "mDataProp": "homeUrl", "bSortable": false }
            ]
      });

      this.getCheckBoxesModal();

      $('#idGroupList tbody').on('click', 'tr', (event) => {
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
          this.groupDatatable.column(index).visible(false);
      } else {
          this.groupDatatable.column(index).visible(true);
      }
  }
}

search() {
  this.groupDatatable.draw();
}
createUser() {
  this.router.navigate(['./home/user/securityGroupCreate']);
}
updateUser() {
  if (this.groupDatatable.rows('.selected').data().length == 0) {
    this.commonServiceProvider.ShowToasts('', '', "Please Select a Record To Update.", 'Warning');
      // this.toastr.info("Please select a record to update.", 'Security Group', { positionClass: 'toast-bottom-right' });
  } else if (this.groupDatatable.rows('.selected').data().length > 1) {
    this.commonServiceProvider.ShowToasts('', '', "Multiple Record You Cannot Update.", 'Warning');
      // this.toastr.warning("Multiple record you can not update.", 'Security Group', { positionClass: 'toast-bottom-right' });
  } else {

  var groupId = this.groupDatatable.rows('.selected').data()[0].groupId;
  let grp = window.btoa(groupId);
  this.router.navigate(['./home/user/securityGroupUpdate', grp]);

  }

}
deleteGroup() {
  if (this.groupDatatable.rows('.selected').data().length == 0) {
    this.commonServiceProvider.ShowToasts('', '', "Please Select a Record To Delete.", 'Warning');
      // this.toastr.info("Please select a record to delete.", 'Security Group', { positionClass: 'toast-bottom-right' });
  } else if (this.groupDatatable.rows('.selected').data().length > 1) {
    this.commonServiceProvider.ShowToasts('', '', "Multiple Record You Cannot Delete.", 'Warning');
      // this.toastr.warning("Multiple record you can not delete.", 'Security Group', { positionClass: 'toast-bottom-right' });
  } else {

      this.groupObj.groupId = this.groupDatatable.rows('.selected').data()[0].groupId;
      //console.log(this.groupObj.groupId);
      let status = this.groupDatatable.rows('.selected').data()[0].status;
      if(status =="DELETED" || status=="DELETE"){
        this.commonServiceProvider.ShowToasts('', '', "Selected Row Cannot Be Deleted.", 'Warning');
        // this.toastr.info("Selected row cant be deleted.", 'Security Group', { positionClass: 'toast-bottom-right' });
      }else{
        $("#idDeleteGroupModal").modal("show");
      }

  }

}
confirmDeleteGroup() {
  this.securityGroupService.deleteGroup(this.groupObj).subscribe((item: any) => {
      this.selectedUserIdForDelete = "";
      $("#idDeleteGroupModal").modal("hide");
      //console.log(item);
      if(item.code.toLowerCase() == "success"){
      this.commonServiceProvider.ShowToasts('Security Group','Sub',item.message,'Success');
      this.groupDatatable.draw();
      }else{
        this.commonServiceProvider.ShowToasts('Security Group','Sub',item.message,'Danger');
      this.groupDatatable.draw();
      }
  }, error => {
    this.commonServiceProvider.ShowToasts('Security Group','Group',error.message,'Danger');
  }, () => {
     // console.log("finally")
  });
}
cancelDeleteGroup() {
  this.selectedUserIdForDelete = "";
  $("#idDeleteGroupModal").modal("hide");
}


showHideColoum(values: any, data) {
  var newOrder = this.groupDatatable.colReorder.order();
  var col = parseInt(values.currentTarget.value);
  var index = jQuery.inArray(col, newOrder);

  if (data.isSelected == true) {
      this.groupDatatable.column(index).visible(true);
  } else {
      this.groupDatatable.column(index).visible(false);
  }

}

saveChanges(val) {
  var newOrder = this.groupDatatable.colReorder.order();
  let visibilityValues = [];
  for (let index = 0; index < this.initialHead.length; index++) {
      if (this.initialHead[index].isSelected) {
          visibilityValues.push(index);
      }
  }

  if (val == 0) {
      $(".add-dropdown-menu").removeClass("dropdown-menu-show");
  }
  if(visibilityValues.length == 0){
      this.commonServiceProvider.ShowToasts('', '', "Please Select At Least One Column In Table.", 'Warning');
  }
  else{
      let userInfo = this.commonServiceProvider.GetUserInfo();
      this.tableConfigOb.id.screenId = "SECACGRP";
      this.tableConfigOb.id.userId = userInfo.userId;
      this.tableConfigOb.columnVisibility = visibilityValues.toString();
      this.tableConfigOb.columnOrder = newOrder.toString();
      this.commonServiceProvider.SaveTableConfig("SECACGRP", this.tableConfigOb).subscribe((item: any) => {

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

reActivate(){
if (this.groupDatatable.rows('.selected').data().length == 0) {
  this.commonServiceProvider.ShowToasts('', '', "Please Select a Record To Re-Activate.", 'Warning');
  // this.toastr.info("Please select a record to Re-Activate.", 'Security Group', { positionClass: 'toast-bottom-right' });
} else if (this.groupDatatable.rows('.selected').data().length > 1) {
  this.commonServiceProvider.ShowToasts('', '', "Multiple Record You Cannot Re-Activate.", 'Warning');
  // this.toastr.warning("Multiple record you can not Re-Activate.", 'Security Group', { positionClass: 'toast-bottom-right' });
} else {

  this.groupObj.groupId = this.groupDatatable.rows('.selected').data()[0].groupId;
  console.log(this.groupObj.groupId);
  this.securityGroupService.reActivateGroup(this.groupObj).subscribe((item: any) => {
    this.selectedUserIdForDelete = "";
    //console.log(item);
    if(item.code.toLowerCase() == "success"){
    this.commonServiceProvider.ShowToasts('Security Group','Sub',item.message,'Success');
    this.groupDatatable.draw();
    }else{
      this.commonServiceProvider.ShowToasts('Security Group','Sub',item.message,'Danger');
      this.groupDatatable.draw();
    }
}, error => {
  this.commonServiceProvider.ShowToasts('Security Group','Group',error.message,'Danger');
}, () => {
   // console.log("finally")
});

}
}



Verify() {

  if (this.groupDatatable.rows('.selected').data().length == 0) {
    this.commonServiceProvider.ShowToasts('', '', "Please Select a Record To Verify.", 'Warning');
    // this.toastr.info("Please select a record to Verify.", 'Security Group', { positionClass: 'toast-bottom-right' });
} else if (this.groupDatatable.rows('.selected').data().length > 1) {
  this.commonServiceProvider.ShowToasts('', '', "Multiple Record You Cannot Verified.", 'Warning');
    // this.toastr.warning("Multiple record you can not verified.", 'Security Group', { positionClass: 'toast-bottom-right' });
} else {

  var status: any;
  var groupType: any;
  status = this.groupDatatable.rows('.selected').data()[0].status;
  var groupId = this.groupDatatable.rows('.selected').data()[0].groupId;
  if(status == "VERIFIED"){
    this.commonServiceProvider.ShowToasts('Security Group', 'Verify', 'Already Verified !', 'Info');
  }else if(status == "DELETED"){
    this.commonServiceProvider.ShowToasts('Security Group', 'Verify', 'Cannot Verify a Deleted Record', 'Info');
  }
  else{
    let grp = window.btoa(groupId);
    this.router.navigate(['./home/user/securityGroupVerify', grp]);
  }
}
}
clear(){
  $("#idGroupStatus").val("").change();
  $("#idGroupType").val("").change();
  $("#idGroupName").val("");
  $("#idGroupId").val("");
  this.groupDatatable.draw();
}

  get(label) {
    return 'SECURITY_GROUP.CREATE.' + label;
  }

}
export class HeaderConfig {
  name: string;
  isSelected: boolean;
}
