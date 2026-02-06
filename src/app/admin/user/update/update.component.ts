import { Component, OnInit, AfterViewInit } from '@angular/core';
import { UserService } from '../services/user.service';
import { ToastrService } from 'ngx-toastr';
import { Router, ActivatedRoute } from '@angular/router';
import { User } from '../model/user.model';
import { CommonServiceProvider } from 'src/app/shared/services/common.service';
import { ScreenIdService } from 'src/app/shared/handler/screen.constant';
import * as CryptoJS from 'crypto-js';
import { AppConfigurationServiceProvider } from 'src/app/shared/services/app.configuration.service';


declare var $: any;
declare var jQuery: any;
@Component({
  selector: 'app-update',
  templateUrl: './update.component.html',
  styleUrls: ['./update.component.css']
})
export class UpdateUserComponent implements OnInit {
  //userObj: any = {};
  validationMessage: any;
  userObj: User = new User();
  selectedUserId: string = "";
  groupDropdown: any = [
    { id: "ADMINV", name: "Admin User Processor" },
    { id: "CORVER", name: "Corporate Verifier" },
    { id: "CORPRO", name: "Corporate Processor" }
  ];
  bankId: any = {};
  tabdata = { pageName: "SECUSER.UPDATE.LABEL", url: "/home/user/update", isPinned: false, isActive: true };
  currentTabbedMenu: any = [];
  currentTab: boolean = false;
  departmentList:any = [];

  constructor(private userService: UserService, private toastr: ToastrService, private router: Router,
    private route: ActivatedRoute, private commonServiceProvider: CommonServiceProvider, private _app_config_service: AppConfigurationServiceProvider) {
    // this.userObj = this.router.getCurrentNavigation().extras.state.user;
    this.selectedUserId = window.atob(this.route.snapshot.paramMap.get('id'));
    this.tabdata.url = this.tabdata.url + "/" + this.route.snapshot.paramMap.get('id');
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
      this.commonServiceProvider.clearPageDataFromLocalStorage(ScreenIdService.screen_list.securityUser, "Update");
    }
  }



  getPageDataFromLocal() {
    let decryptedData: any = {};
    decryptedData = this.commonServiceProvider.getPageDataWithDecryption(ScreenIdService.screen_list.securityUser, "Update");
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
    this.commonServiceProvider.savePageDataWithencryption(saveData, ScreenIdService.screen_list.securityUser, "Update");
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
          // $('#user_resistration_user_group_id').trigger('change');
          $(".select2").select2();
          this.getGroupList();
          this.getBankId();
          this.getDepartmentDropdown();
          this.getUser();
        }, 300);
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
    }, e => {
      console.log("error")
    }, () => {
      console.log("finally")
    });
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

  getBankId(){
    this.commonServiceProvider.getBankIdDropDown().subscribe((item: any)=>{
      this.bankId=item.bankId;
    }, e => {
      console.log("error")
    }, () => {
      console.log("finally")
    })
  }

  restore(){
    this.userService.GetUser(this.selectedUserId).subscribe((item: any) => {
      this.userObj = item;
      $('#user_resistration_user_group_id').val(this.userObj.group.groupId).trigger('change');
    }, error => {
      console.log("error")
    }, () => {
    });
  }

  getUser() {
    setTimeout(() => {
      this.userService.GetUser(this.selectedUserId).subscribe((item: any) => {
        this.userObj = item;
        // let confirmPassword = this.userObj.password
        // this.userObj.confirmPassword=confirmPassword;
        //  $("#user_resistration_user_group_id").val(this.userObj.group.groupId);
        $('#user_resistration_user_group_id').val(this.userObj.group.groupId).trigger('change');
        $('#user_registration_user_bank_id').val(this.userObj.bankId).trigger('change');
        $("#idDepartment").val(this.userObj.orgDept).trigger('change');
        // $("#confirmSecret").val(this.userObj.password).trigger('change');

        // $("input[name='userType'][value='"+this.userObj.userType+"']").prop('checked', true);
       // $('#user_registration_user_bank_id').val(this.userObj.bankId).trigger('change');
          this.getPageDataFromLocal();

      }, error => {
        console.log("error")
      }, () => {
        // console.log("finally")
      });
    }, 300);

  }

  updateUser() {
    this.validationMessage = {};
    let groupId = $("#user_resistration_user_group_id").val();
    this.userObj.group.groupId = groupId != 0 ? groupId : "";

    // this duplicate property is used for the validation
    this.userObj.groupId = this.userObj.group.groupId;

    this.userObj.bankId = $("#user_registration_user_bank_id").val();
    this.userObj.orgDept=$("#idDepartment").val();
    // this.userObj.userType = $("input[name='userType']:checked").val();
    this.userService.UpdateUser(this.userObj).subscribe((item: any) => {

      if (item.code.toLowerCase() == "success") {
        this.router.navigate(['./home/user']);
        this.commonServiceProvider.ShowToasts('User', 'Update', item.message, 'Success');
        // this.savePageDataWithencryption();
      } else {
        item.details.forEach(element => {
            var key = Object.keys(element)[0];
            this.validationMessage[key] = element[key];
        });
        // console.log(this.validationMessage);
        this.commonServiceProvider.ShowToasts('User', 'Update', item.message, 'Danger');
      }
    }, error => {
      if (error.status == "400") {
        let msg = "";
        error.error.details.forEach(element => {
          msg = msg + element + "<br>"
        });
        this.commonServiceProvider.ShowToasts('User', '', msg, 'Danger');
      }
    }, () => {
      //console.log("finally")
    });
  }
  backToUser() {
    this.router.navigate(['./home/user']);
  }
  clear() {
    this.validationMessage={}
    let userid = this.userObj.userId;
    this.userObj = new User();
    this.userObj.userId = userid;
    this.userObj.userType = "1";
    $("#user_resistration_user_group_id").val("0");
    $('#user_resistration_user_group_id').trigger('change');
    $("#user_registration_user_bank_id").val("").trigger('change');
    $("#idDepartment").val("").trigger('change');
    // this.userObj.orgDept=$("#idDepartment").val().trigger('change');
    //this.savePageDataWithencryption();
  }


}
