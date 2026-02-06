import { Component, OnInit } from '@angular/core';
import { CommonServiceProvider } from 'src/app/shared/services/common.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { SecurityGroup } from '../../model/security-group';
import { SecurityPermissionService } from '../../services/security-permission.service';
import { ScreenIdService } from 'src/app/shared/handler/screen.constant';

declare var $: any;
declare var jQuery: any;
@Component({
  selector: 'app-security-group-create',
  templateUrl: './create.component.html',
  styleUrls: ['./create.component.css']
})
export class SecurityGroupCreateComponent implements OnInit {
  securityGroup: SecurityGroup = new SecurityGroup();
  groupTypeSlider: boolean = true;
  validationMessage: any;
  homeScreenUrlList: any = [];
  screenPermissions: any = {};
  tabdata = {pageName:"SECURITY_GROUP.CREATE.LABEL",url:"/home/user/securityGroupCreate",isPinned:false,isActive:true};
  currentTabbedMenu: any = [];
  currentTab: boolean = false;
  constructor(private securityPermissionService: SecurityPermissionService,private toastr: ToastrService,private router: Router,private commonServiceProvider: CommonServiceProvider) { }

  ngOnInit(): void {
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
      this.commonServiceProvider.clearPageDataFromLocalStorage(ScreenIdService.screen_list.securityPermission, "Create");
    }
  }

  getPageDataFromLocal() {
    let decryptedData: any = {};
    decryptedData = this.commonServiceProvider.getPageDataWithDecryption(ScreenIdService.screen_list.securityPermission, "Create");
    if (!jQuery.isEmptyObject(decryptedData)) {
      this.groupTypeSlider = decryptedData.groupType;
      $('#idGroupId').val(decryptedData.groupId);
      $('#idGroupName').val(decryptedData.groupName);
      $('#idHomeScreen').val(decryptedData.homeUrl).trigger("change");
    }
  }

  savePageDataToLocal() {
    let saveData = {
      groupType: this.groupTypeSlider,
      groupId: $('#idGroupId').val(),
      groupName: $('#idGroupName').val(),
      homeUrl: $('#idHomeScreen').val()
    };
    this.commonServiceProvider.savePageDataWithencryption(saveData, ScreenIdService.screen_list.securityPermission, "Create");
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
    this.commonServiceProvider.GetsecurityScreenPermission(item.groupId, ScreenIdService.screen_list.securityGroup).subscribe((item: any) => {
      this.screenPermissions = item;
      if (item.addFl == "Y") {
        setTimeout(() => {
          $(".select2").select2();
          this.getHomeScreenUrlDropDown();
          setTimeout(() => {
            this.getPageDataFromLocal();
          }, 50);
        }, 100);
      }
    }, error => {
      console.log(error.message);
    }, () => {
    });
  }

  addGroup(){
    this.validationMessage = {};
    var groupType =this.groupTypeSlider ? '1' : '2';
    var groupId = $('#idGroupId').val();
		var groupName = $('#idGroupName').val();
    var homeUrl = $('#idHomeScreen').val();
    //var groupType = $("input[name='groupType']:checked").val();

		// if(groupId==""){
    //       this.commonServiceProvider.ShowToasts('Group Creation','Group',"Group ID shouldn't be Left Blank",'Warning');
    //     }else if(groupName==""){
    //       this.commonServiceProvider.ShowToasts('Group Creation','Group',"Group Name shouldn't be Left Blank",'Warning');
    //     }else if(homeUrl==""){
    //       this.commonServiceProvider.ShowToasts('Group Creation','Group',"Home Url shouldn't be Left Blank",'Warning');
    //     }else if(groupId.length<=2){
    //       this.commonServiceProvider.ShowToasts('Group Creation','Group',"Group ID min legth must be 3",'Warning');
 //       }else{
          this.securityGroup.groupId = groupId;
          this.securityGroup.groupName = groupName;
          this.securityGroup.groupType = groupType;
          this.securityGroup.homeScreenUrl = homeUrl;
          this.securityPermissionService.AddGroup(this.securityGroup).subscribe((item: any) => {
            if(item.code.toLowerCase() == "success"){
              this.commonServiceProvider.ShowToasts('Group Creation','Group',item.message,'Success');
              this.clear();
            }else{
              this.commonServiceProvider.ShowToasts('Group Creation','Group',item.message,'Danger');
            }
            item.details.forEach(element => {
              var key = Object.keys(element)[0];
              this.validationMessage[key] = element[key];
          });
        }, error => {
          this.commonServiceProvider.ShowToasts('Group Creation','Group',error.message,'Danger');
        }, () => {
        });
 //       }
  }

  backToGroup(){
    this.validationMessage = {};
    this.router.navigate(['./home/user/securityGroupLanding']);
  }

  clear(){
    this.validationMessage = {};
    $("#idGroupId").val("");
    $("#idGroupName").val("");
    // $("#idHomeScreen").val("").change();
    $("#idHomeScreen").val("").trigger("change");
    // $("input[name='groupType'][value='1']").prop('checked', true);
    this.groupTypeSlider=true;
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
