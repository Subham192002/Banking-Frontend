import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CommonServiceProvider } from 'src/app/shared/services/common.service';
import { SecurityGroup } from '../../model/security-group';
import { SecurityGroupService } from '../../services/security-group.service';
import { ScreenIdService } from 'src/app/shared/handler/screen.constant';

declare var $: any;
declare var jQuery: any;
@Component({
  selector: 'app-security-group-update',
  templateUrl: './update.component.html',
  styleUrls: ['./update.component.css']
})
export class SecurityGroupUpdateComponent implements OnInit {
  tempObj: any;
  groupObj1: SecurityGroup = new SecurityGroup();
  validationMessage: any;
  groupTypeSlider: boolean = true;
  homeScreenUrlList: any = [];
  tabdata = { pageName: "SECURITY_GROUP.UPDATE.LABEL", url: "/home/user/securityGroupUpdate", isPinned: false, isActive: true };
  currentTabbedMenu: any = [];
  currentTab: boolean = false;
  constructor(private securityGroupService: SecurityGroupService, private toastr: ToastrService, private router: Router,
    private route: ActivatedRoute, private commonServiceProvider: CommonServiceProvider) {
       // this.userObj = this.router.getCurrentNavigation().extras.state.user;
    this.tempObj = window.atob(this.route.snapshot.paramMap.get('id'));
    this.tabdata.url = this.tabdata.url + "/" + this.route.snapshot.paramMap.get('id');
    //this.getUpdateDataById();
    //this.groupObj1 = JSON.parse(this.tempObj);
    }

  ngOnInit(){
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
      this.commonServiceProvider.clearPageDataFromLocalStorage(ScreenIdService.screen_list.securityGroup, "Update");
    }
  }

  getPageDataFromLocal() {
    let decryptedData: any = {};
    decryptedData = this.commonServiceProvider.getPageDataWithDecryption(ScreenIdService.screen_list.securityGroup, "Update");
    if (!jQuery.isEmptyObject(decryptedData)) {
      console.log(decryptedData)
      this.groupObj1 = decryptedData.groupObj;
      this.groupTypeSlider = decryptedData.groupType;
      $("#idHomeScreenUpdate").val(this.groupObj1.homeScreenUrl).trigger("change");
    }
  }

  savePageDataToLocal() {
    this.groupObj1.homeScreenUrl = $("#idHomeScreenUpdate").val();
    let saveData = {
      groupObj: this.groupObj1,
      groupType: this.groupTypeSlider
    };
    console.log(saveData)
    this.commonServiceProvider.savePageDataWithencryption(saveData, ScreenIdService.screen_list.securityGroup, "Update");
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
      if (item.updFl == 'Y') {
        setTimeout(() => {
          $(".select2").select2();
          this.getHomeScreenUrlDropDown();
          this.getUpdateDataById();
          setTimeout(() => {
            this.getPageDataFromLocal();
          }, 100);
        }, 100);
      }
    }, error => {
      console.log(error.message);

    }, () => {
    });
  }

  clear() {
    this.validationMessage = {};
    var grpId = this.groupObj1.groupId;
    this.groupObj1 = new SecurityGroup();
    this.groupObj1.groupId = grpId;
    this.groupTypeSlider=true;
    $("#idHomeScreenUpdate").val("").trigger("change");
    //$("input[name='groupTypeUpdate']").prop('checked', false);
    // $("#homeScreenUrl").val("0");
    // $('#homeScreenUrl').trigger('change');
  }
  backToGroup() {
    this.validationMessage = {};
    this.router.navigate(['./home/user/securityGroupLanding']);
  }

  getUpdateDataById(){
    this.validationMessage = {};
    this.securityGroupService.getUpdateDataById(this.tempObj).subscribe((item: any) => {
      if (item) {
        this.groupObj1 = item;
        if(this.groupObj1.groupType=="1"){
          this.groupTypeSlider=true;
        }else{
          this.groupTypeSlider=false;
        }
        $("#idHomeScreenUpdate").val(this.groupObj1.homeScreenUrl).change();
       // $("input[name='connectionType'][value='"+this.mqmObject1.connectionType+"']").prop('checked', true);
       // $("input[name='queueType'][value='"+this.mqmObject1.queueType+"']").prop('checked', true);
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

  updateGroup() {
        this.validationMessage = {};
        this.groupObj1.homeScreenUrl = $("#idHomeScreenUpdate").val();
        this.groupObj1.groupType = this.groupTypeSlider ? '1' : '2';
        //$('input[name="groupTypeUpdate"]:checked').val();
        //console.log(this.groupObj1);
        this.securityGroupService.updateGroup(this.groupObj1).subscribe((item: any) => {

            //console.log(item);
            if(item.code.toLowerCase() == "success"){
            this.commonServiceProvider.ShowToasts('Security Group','Group',item.message,'Success');
            }else{
              this.commonServiceProvider.ShowToasts('Security Group','Group',item.message,'Danger');
            }
            item.details.forEach(element => {
              var key = Object.keys(element)[0];
              this.validationMessage[key] = element[key];
          });
            //this.router.navigate(['./home/user']);
        }, error => {
          this.commonServiceProvider.ShowToasts('Security Group','Group',error.message,'Danger');
        }, () => {
            //console.log("finally")
        });
    }

    getHomeScreenUrlDropDown(){
      this.commonServiceProvider.getHomeScreenUrlDropDown().subscribe((item: any)=>{
        this.homeScreenUrlList=item;
      }, e => {
        console.log("error")
      }, () => {
       // console.log("finally")
      })
    }

}
