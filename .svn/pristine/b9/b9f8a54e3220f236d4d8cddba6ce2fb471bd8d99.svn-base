import { Component, OnInit } from '@angular/core';
import { CommonServiceProvider } from 'src/app/shared/services/common.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AppConfigurationServiceProvider } from 'src/app/shared/services/app.configuration.service';
import { Moment } from 'moment';
import * as fileSaver from 'file-saver';
import { securityUserLogSearch } from '../../model/securityUserLogSearch';
import { UserLogService } from '../../services/user-log.service';
import { ScreenIdService } from 'src/app/shared/handler/screen.constant';
import { TableConfig } from 'src/app/admin/common/models/table-config.model';

declare var $: any;
declare var jQuery: any;

@Component({
  selector: 'app-security-user-log-landing',
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.css']
})
export class SecurityUserLogLandingComponent implements OnInit {


  static obj: SecurityUserLogLandingComponent;
  screenPermissions: any = {};

  fileUrl: any;
  slect2: string = '' ;
  selected: {start: Moment, end: Moment};
  userLogDatatable: any;
  coloumDropdown: boolean = false;
  searchObj: securityUserLogSearch = new securityUserLogSearch();
  dataTableUrl: string;
  dataTableOrder: string ="0,1,2,3,4,5";
  initialHead: HeaderConfig[] = [
    { name: 'USER_ID', isSelected: false },
    { name: 'LOG_TIME', isSelected: false },
    { name: 'REASON', isSelected: false },
    { name: 'LOG_STATUS', isSelected: false },
    { name: 'SYSTEM_DATE', isSelected: false },
    { name: 'IP_ADDRESS', isSelected: false }];

    tabdata = {pageName:"TABNAME.SECURITY_USR_LOG",url:"/home/user/securityUserLogLanding",isPinned:false,isActive:true};
    tableConfigOb: TableConfig = new TableConfig();
    currentTabbedMenu: any = [];
    currentTab: boolean = false;
    // token: any = {};

  constructor(private _app_config_service: AppConfigurationServiceProvider,private toastr: ToastrService, private router: Router,private commonServiceProvider: CommonServiceProvider, private userLogService: UserLogService) {
    this.dataTableUrl =this._app_config_service.getRemoteServiceBaseUrl()+ this._app_config_service.getApiService("getSecurityUserLogTable").toString();
    this.tableConfigOb.columnOrder = "0,1,2,3,4,5";
    this.tableConfigOb.columnVisibility = "0,1,2,3,4,5";
    // this.token = this.commonServiceProvider.getUserDetailsWithToken();
  }

  ngOnInit(): void {
    SecurityUserLogLandingComponent.obj = this;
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
     this.commonServiceProvider.clearPageDataFromLocalStorage(ScreenIdService.screen_list.securityUserLog, "List");
     // localStorage.setItem(ScreenIdService.screen_list.securityUser + "-List-" + "Data", null);
   }

 }

 getPageDataFromLocal() {
  let decryptedData: any = {};
  decryptedData = this.commonServiceProvider.getPageDataWithDecryption(ScreenIdService.screen_list.securityUserLog, "List");
  if (!jQuery.isEmptyObject(decryptedData)) {
    $('#idUserId').val(decryptedData.userId);
    $('#idStatusLog').val(decryptedData.logStatus).trigger("change");
    $('#idAddressForUserLog').val(decryptedData.ipAddress);
    $('#idDateRange').val(decryptedData.logTime);
  }
 }

 savePageDataToLocal() {
  let saveData =
  {
    userId: $('#idUserId').val(),
    logStatus: $('#idStatusLog').val(),
    ipAddress: $('#idAddressForUserLog').val(),
    logTime: $('#idDateRange').val()
  }

  this.commonServiceProvider.savePageDataWithencryption(saveData, ScreenIdService.screen_list.securityUserLog, "List");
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
  this.commonServiceProvider.GetsecurityScreenPermission(item.groupId, ScreenIdService.screen_list.securityUserLog).subscribe((item: any) => {
    this.screenPermissions = item;
    if (item.dspFl == "Y") {
      setTimeout(() => {
        $('[data-toggle="tooltip"]').tooltip();
        $(".select2").select2();
        this. getPageDataFromLocal();
        this.getTableConfig();
      }, 100);
    }
  }, error => {
    console.log(error.message);

  }, () => {
  });
}

getTableConfig() {
  this.commonServiceProvider.GetTableConfig("SECUSRLG").subscribe((item: any) => {
      if (item.code == undefined) {
          this.tableConfigOb = item;
      }
      this.getSecurityUserLog();
  }, error => {

  }, () => {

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
          this.userLogDatatable.column(index).visible(false);
      } else {
          this.userLogDatatable.column(index).visible(true);
      }
  }
}

getSecurityUserLog() {

  // var token = JSON.parse(localStorage.getItem(this._app_config_service.getAppName() + "-" +"tokendetails"));
  // var token = this.token;
  this.userLogDatatable = $('#uselLogTable').DataTable({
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
        var dataString = SecurityUserLogLandingComponent.obj.getSearchInputs();
        aoData.push({ name: "searchParam", value: dataString });
    },
      'fnServerData': (sSource, aoData, fnCallback, oSettings) => {
          oSettings.jqXHR = $.ajax({
              'dataType': 'json',
              'type': 'GET',
              'url': sSource,
              'data': aoData,
              'beforeSend': (xhr) => {
                let token: any = this.commonServiceProvider.getUserDetailsWithToken();
                  xhr.setRequestHeader('Authorization', 'Bearer ' + token.access_token)
              },
              'success': fnCallback,
              "error": (e) => {
                if (e.status == "403" || e.status == "401") {
                  this.commonServiceProvider.GoToErrorHandling(e);
                }
              }
              // 'error': function (e) {
              //     console.log(e.message);
              // }
          });
      },
       'sDom': "<rt><'row border-top pt-2'<'col-sm-12 col-md-5'l><'col-sm-12 col-md-7'p>>",
       'buttons': [
         'excel', 'pdf'
    ],
      'aoColumns': [
          { 'mDataProp': 'userId', 'bSortable': false },
          { 'mDataProp': 'logTime', 'bSortable': false },
          { 'mDataProp': 'reason', 'bSortable': false, },
          { 'mDataProp': 'logStatus', 'bSortable': false },
          { 'mDataProp': 'sysDate', 'bSortable': false },
          { 'mDataProp': 'ipAddress', 'bSortable': false, }
         ]
  });


  this.getCheckBoxesModal();
  $('#channelList tbody').on('click', 'tr', (event) => {
      $(event.currentTarget).toggleClass('selected');
  });


}

  search(){
    this.slect2 = $("#idUserId").val();
    this.userLogDatatable.draw();
  }

  clear(){
    $('#idUserId').val('');
    $('#idStatusLog').val('');
    $(".select2").select2();
    $('#idAddressForUserLog').val('');
    $('#idDateRange').val('');
    this.userLogDatatable.draw();
  }
  saveChanges(val) {
    var newOrder = this.userLogDatatable.colReorder.order();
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
        this.tableConfigOb.id.screenId = "SECUSRLG";
        this.tableConfigOb.id.userId = userInfo.userId;
        this.tableConfigOb.columnVisibility = visibilityValues.toString();
        this.tableConfigOb.columnOrder = newOrder.toString();
        this.commonServiceProvider.SaveTableConfig("SECUSRLG", this.tableConfigOb).subscribe((item: any) => {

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

  showHideColoum(values: any, data) {
    var newOrder = this.userLogDatatable.colReorder.order();
    var col = parseInt(values.currentTarget.value);
    var index = jQuery.inArray(col, newOrder);

    if (data.isSelected == true) {
        this.userLogDatatable.column(index).visible(true);
    } else {
        this.userLogDatatable.column(index).visible(false);
    }

}
getSearchInputs(){
  let secUserForSearch: securityUserLogSearch = new securityUserLogSearch();
  secUserForSearch.userId = $('#idUserId').val();
  secUserForSearch.logStatus = $('#idStatusLog').val();
  secUserForSearch.ipAddress = $('#idAddressForUserLog').val();
  secUserForSearch.logTime = $('#idDateRange').val();

  if (secUserForSearch.userId == null || secUserForSearch.userId == undefined) {
    secUserForSearch.userId = '';
  }

  if (secUserForSearch.ipAddress == null || secUserForSearch.ipAddress == undefined) {
    secUserForSearch.ipAddress = '';
  }
  if (status == null || status == undefined) {
    status = '';
}
  if (Object.keys(secUserForSearch).length > 0) {
    return JSON.stringify(secUserForSearch);
  }
  return "";
}
addColumn() {
  this.coloumDropdown = !this.coloumDropdown;
}
excel(){
  this.searchObj.userId = $('#idUserId').val();
  this.searchObj.logStatus = $('#idStatusLog').val();
  this.searchObj.logTime = $('#idDateRange').val();
  this.searchObj.ipAddress = $('#idAddressForUserLog').val();
  this.userLogService.excelDownload(this.searchObj).subscribe((item: any) => {

    //window.open("data:"+item.type+";base64,"+item.data+"");
    this.saveToFileSystem(item);

    this.commonServiceProvider.ShowToasts('User','Sub',"Downloading.",'Success');
}, error => {
    console.log(error)
}, () => {
    console.log("finally")
});

}
// private saveToFileSystem(response) {
//   const contentType: string = response.type;
//   const filename =  response.fileName;
//   const blob = new Blob([atob(response.data)], { type: contentType });
//   fileSaver.saveAs(blob, filename);

// }
private saveToFileSystem(response) {
  const contentType: string = response.type;
  const filename =  response.fileName;
  var byteString = atob(response.data);
  var ab = new ArrayBuffer(byteString.length);
  var ia = new Uint8Array(ab);
  for (var i = 0; i < byteString.length; i++) {
    ia[i] = byteString.charCodeAt(i);
   }
  const blob = new Blob([ab], { type: contentType });
  fileSaver.saveAs(blob, filename);
}


pdf(){
  this.searchObj.userId = $('#idUserId').val();
  this.searchObj.logStatus = $('#idStatusLog').val();
  this.searchObj.logTime = $('#idDateRange').val();
  this.searchObj.ipAddress = $('#idAddressForUserLog').val();
  console.log(this.searchObj);
  this.userLogService.pdfDownload(this.searchObj).subscribe((item: any) => {

    //window.open("data:"+item.type+";base64,"+item.data+"");
    this.saveToFileSystem(item);

    this.commonServiceProvider.ShowToasts('User log Report','User Log',"Downloading PDF.",'Success');
  }, error => {
    this.commonServiceProvider.ShowToasts('User log Report','User Log',error.message,'Danger');
}, () => {
    //console.log("finally")
});

}

  get(label) {
    return 'SECURITY_USR_LOG.TABLE.' + label;
  }

}
export class HeaderConfig {
  name: string;
  isSelected: boolean;
}
