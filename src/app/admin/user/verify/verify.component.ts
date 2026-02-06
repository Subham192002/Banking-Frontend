import { Component, OnInit } from '@angular/core';
import { UserService } from '../services/user.service';
import { ToastrService } from 'ngx-toastr';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonServiceProvider } from 'src/app/shared/services/common.service';
import { User } from '../model/user.model';
import { ScreenIdService } from 'src/app/shared/handler/screen.constant';
import * as CryptoJS from 'crypto-js';
import { AppConfigurationServiceProvider } from 'src/app/shared/services/app.configuration.service';

declare var $: any;

@Component({
  selector: 'app-verify',
  templateUrl: './verify.component.html',
  styleUrls: ['./verify.component.css']
})
export class VerifyComponent implements OnInit {

  userObj: User = new User();
  selectedUserId: string = "";
  tabdata = { pageName: "SECUSER.VERIFY.LABEL", url: "/home/user/verify", isPinned: false, isActive: true };
  currentTabbedMenu: any = [];
  currentTab: boolean = false;

  // constructor(private userService: UserService, private toastr: ToastrService, private router: Router,
  //   private route: ActivatedRoute, private commonServiceProvider: CommonServiceProvider) {
    constructor(private userService: UserService, private toastr: ToastrService, private router: Router,
      private route: ActivatedRoute, private commonServiceProvider: CommonServiceProvider,private _app_config_service: AppConfigurationServiceProvider) {
      this.selectedUserId = window.atob(this.route.snapshot.paramMap.get('id'));
      this.tabdata.url = this.tabdata.url + "/" + this.route.snapshot.paramMap.get('id');
    }

  ngOnInit(): void {
    this.checkAndGetScreenPermission();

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
      if (item.verFl == "Y") {
        setTimeout(() => {
          this.getUser();
        }, 100);
      }
    }, error => {
      console.log(error.message);

    }, () => {
    });
  }

  getUser() {
    this.userService.GetUser(this.selectedUserId).subscribe((item: any) => {
        this.userObj = item;
        $("#user_resistration_user_group_id").val(this.userObj.group.groupId);
        $('#user_resistration_user_group_id').trigger('change');
        if(this.userObj.userType == "1"){
          this.userObj.userType = "Admin"
        } else if (this.userObj.userType == "2") {
          this.userObj.userType = "General";
        }

    }, error => {
        console.log("error")
    }, () => {
        // console.log("finally")
    });
}

VerifyUser(){
 $('#userVerify-confirmation-modal').modal('show');
}

verify(){

  this.userService.verifyUser(this.selectedUserId).subscribe((item: any) => {
    $('#userVerify-confirmation-modal').modal('hide');
    if (item.code.toLowerCase() == "success") {
        this.router.navigate(['./home/user']);
        this.commonServiceProvider.ShowToasts('User', 'Update', item.message, 'Success');
    } else {
        this.commonServiceProvider.ShowToasts('User', 'Update', item.message, 'Danger');
    }
}, error => {

}, () => {
    //console.log("finally")
});

}

backToUser() {
  this.router.navigate(['./home/user']);

}

cancelConfirmation() {
  $('#userVerify-confirmation-modal').modal('hide');
}
}
