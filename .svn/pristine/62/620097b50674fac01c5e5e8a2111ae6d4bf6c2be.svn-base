import { Component, OnInit } from '@angular/core';
import { SecurityGroup } from '../../model/security-group';
import { SecurityGroupService } from '../../services/security-group.service';
import { ToastrService } from 'ngx-toastr';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonServiceProvider } from 'src/app/shared/services/common.service';
import { ScreenIdService } from 'src/app/shared/handler/screen.constant';

declare var $: any;
declare var jQuery: any;
@Component({
  selector: 'app-verify',
  templateUrl: './verify.component.html',
  styleUrls: ['./verify.component.css']
})
export class SecurityGroupVerifyComponent implements OnInit {

  tempObj: any;
  groupObj2: SecurityGroup = new SecurityGroup();
  newGrpObj: any;
  tabdata = { pageName: "SECURITY_GROUP.VERIFY.LABEL", url: "/home/user/securityGroupVerify", isPinned: false, isActive: true };
  currentTabbedMenu: any = [];
  currentTab: boolean = false;
  constructor(private securityGroupService: SecurityGroupService, private toastr: ToastrService, private router: Router,
    private route: ActivatedRoute, private commonServiceProvider: CommonServiceProvider) {
    this.tempObj = window.atob(this.route.snapshot.paramMap.get('id'));
    this.tabdata.url = this.tabdata.url + "/" + this.route.snapshot.paramMap.get('id');
    // this.groupObj2 = JSON.parse(this.tempObj);
    // this.newGrpObj = Object.assign({}, this.groupObj2);
    }

  ngOnInit() {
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
    this.commonServiceProvider.GetsecurityScreenPermission(item.groupId, ScreenIdService.screen_list.securityGroup).subscribe((item: any) => {
        this.screenPermissions = item;
        if (item.verFl == "Y") {
          setTimeout(() => {
            this.getUpdateDataById();
        }, 100);
        }
    }, error => {
        console.log(error.message);

    }, () => {
    });
}

getUpdateDataById(){
  this.securityGroupService.getUpdateDataById(this.tempObj).subscribe((item: any) => {
    if (item) {
      this.groupObj2 = item;
      if(this.groupObj2.groupType=="1"){
        this.groupObj2.groupType = "bank";
        }else{
          this.groupObj2.groupType = "Corporate";
        }
      this.newGrpObj = Object.assign({}, this.groupObj2);
    }
    if (item.code && item.code.toLowerCase != 'success') {
        this.commonServiceProvider.ShowToasts('Security Group', 'Group', item.message, 'Danger');
    }
}, error => {
    console.log("error");
    this.commonServiceProvider.ShowToasts('Security Group', 'Group', error.message, 'Danger');
}, () => {
        // console.log("finally")
    });
}

  backToGroup() {
    this.router.navigate(['./home/user/securityGroupLanding']);
  }
  verifyModal(){
    $("#idVerifyGroupmodal").modal("show");
  }
  rejectModal(){
    $("#idRejectGroupModal").modal("show");
  }
  cancelConfirmation() {
    $("#verify-confirmation-modal").modal("hide");
    $("#reject-confirmation-modal").modal("hide");
  }
  verifyGroupDetail(){
    $("#idVerifyGroupmodal").modal("hide");
    if(this.newGrpObj.groupType == "bank"){
      this.newGrpObj.groupType = "1";
    }else{
      this.newGrpObj.groupType = "2";
    }
    this.securityGroupService.verifySecurityGroup(this.newGrpObj).subscribe((item: any) => {
      if(item.code.toLowerCase() == "success"){
        this.commonServiceProvider.ShowToasts('Security Group','Verify',item.message,'Success');
      }else{
        this.commonServiceProvider.ShowToasts('Security Group','Verify',item.message,'Danger');
      }
  }, error => {
    this.commonServiceProvider.ShowToasts('Security Group','Verify',error.message,'Danger');
  }, () => {
  });
  }

  rejectGroupDetail(){

  }
}
