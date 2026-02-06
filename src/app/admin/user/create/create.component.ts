import { Component, OnInit, AfterViewInit } from '@angular/core';
import { UserService } from '../services/user.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { User } from '../model/user.model';
import { CommonServiceProvider } from 'src/app/shared/services/common.service';
import { ScreenIdService } from 'src/app/shared/handler/screen.constant';
import { AppConfigurationServiceProvider } from 'src/app/shared/services/app.configuration.service';
import * as CryptoJS from 'crypto-js';

declare var $: any;
declare var jQuery: any;
@Component({
  selector: 'app-create',
  templateUrl: './create.component.html',
  styleUrls: ['./create.component.css']
})
export class CreateUserComponent implements OnInit {
  tabdata = { pageName: "SECUSER.CREATE.LABEL", url: "/home/user/create", isPinned: false, isActive: true };
  userObj: User = new User();
  groupDropdown: any = [];
  bankId:any ={};
  validationMessage: any;
  currentTabbedMenu: any = [];
  departmentList: any = [];
  currentTab: boolean = false;
  constructor(private userService: UserService, private toastr: ToastrService,
    private router: Router, private commonServiceProvider: CommonServiceProvider, private _app_config_service: AppConfigurationServiceProvider) {
    // this.userObj.password = "Dh5B24r1/ZM=";
    // this.userObj.status = "VERIFIED";

   // this.checkCurrentTabPinnedOrNot();
   this.userObj.userType = "1";
  }


  ngOnInit() {
    this.validationMessage = {};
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
      this.commonServiceProvider.clearPageDataFromLocalStorage(ScreenIdService.screen_list.securityUser, "Create");
    }
  }



  getPageDataFromLocal() {
    let decryptedData: any = {};
    decryptedData = this.commonServiceProvider.getPageDataWithDecryption(ScreenIdService.screen_list.securityUser, "Create");
    if (!jQuery.isEmptyObject(decryptedData)) {
      this.userObj = decryptedData;
      $("#user_resistration_user_group_id").val(decryptedData.group.groupId).trigger("change");
      $("#user_registration_user_bank_id").val(decryptedData.bankId).trigger("change");
      $("#idDepartment").val(decryptedData.orgDept).trigger("change");
    }
  }

  savePageDataToLocal() {
    this.userObj.group.groupId = $("#user_resistration_user_group_id").val();
    this.userObj.bankId = $("#user_registration_user_bank_id").val();
    this.userObj.orgDept = $("#idDepartment").val();
    let saveData = this.userObj;
    this.commonServiceProvider.savePageDataWithencryption(saveData, ScreenIdService.screen_list.securityUser, "Create");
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
  getscreenButtonsActions(userinfo) {
    this.commonServiceProvider.GetsecurityScreenPermission(userinfo.groupId, ScreenIdService.screen_list.securityUser).subscribe((item: any) => {
      this.screenPermissions = item;
      if (item.addFl == 'Y') {
        setTimeout(() => {
          $('#user_resistration_user_group_id').val('0');
          $('#user_resistration_user_group_id').trigger('change');
          $(".select2").select2();

          this.getGroupList();
          this.getBankId();
          this.getDepartmentDropdown();
        }, 100);
      }
    }, error => {
      console.log(error.message);

    }, () => {
    });
  }

  getGroupList() {
    this.userService.getGroupIdDropDown().subscribe((item: any) => {
      this.groupDropdown = item.groupId;
     // console.log(this.groupDropdown);
     setTimeout(() => {
      this.getPageDataFromLocal();
     }, 100);

    }, e => {
      console.log("error")
    }, () => {
     // console.log("finally")
    });
  }
  getBankId(){
    this.commonServiceProvider.getBankIdDropDown().subscribe((item: any)=>{
      this.bankId=item.bankId;
    }, e => {
      console.log("error")
    }, () => {
     // console.log("finally")
    })
  }

  addUser() {
    this.validationMessage = {};
    let groupId = $("#user_resistration_user_group_id").val();
    this.userObj.group.groupId = groupId != 0 ? groupId : "";
    // this duplicate property is used for the validation
    this.userObj.groupId = this.userObj.group.groupId;

    this.userObj.bankId=$("#user_registration_user_bank_id").val();
    this.userObj.orgDept=$("#idDepartment").val();
   // this.userObj.userType = $("input[name='userType']:checked").val();
   // console.log(this.userObj);
    this.userService.CreateUser(this.userObj).subscribe((item: any) => {

     // console.log(item);
      //this.toastr.success(item.message, 'User', { positionClass: 'toast-bottom-right' });
      //this.router.navigate(['./home/user']);
      if (item.code.toLowerCase() == "success") {
        this.clear();
        this.commonServiceProvider.ShowToasts('User', 'Create', item.message, 'Success');
       // this.savePageDataWithencryption();
      } else {
        if (item.details) {
          item.details.forEach(element => {
            var key = Object.keys(element)[0];
            this.validationMessage[key] = element[key];
          });
        // console.log(this.validationMessage);
        }
        this.commonServiceProvider.ShowToasts('User', 'Create', item.message, 'Danger');
      }
    }, error => {
      /* if(error.status == "400"){
          let msg = "";
          error.error.details.forEach(element => {
              msg = msg + element + "<br>"
          });
          this.commonServiceProvider.ShowToasts('User','',msg,'Danger');
      }
*/
      //console.log("error")
    }, () => {
      console.log("finally")
    });
  }
  backToUser() {
    this.router.navigate(['./home/user']);
  }
  clear() {
    this.userObj = new User();
    // this.userObj.password = "Dh5B24r1/ZM=";
    // this.userObj.status = "VERIFIED";
    this.userObj.userType = "1";
    $("#user_resistration_user_group_id").val("0");
    $('#user_resistration_user_group_id').trigger('change');
    $("#user_registration_user_bank_id").val("").trigger('change');
    $("#idDepartment").val("").trigger('change');
    this.validationMessage={}
  //  this.savePageDataWithencryption();
  }

  getDepartmentDropdown(){
    this.commonServiceProvider.getDepartmentDropdown().subscribe((item: any)=>{
      this.departmentList=item;
    }, e => {
      console.log("error")
    }, () => {
     // console.log("finally")
    })
  }

}
