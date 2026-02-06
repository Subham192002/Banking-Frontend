import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonServiceProvider } from 'src/app/shared/services/common.service';
import { ScreenIdService } from 'src/app/shared/handler/screen.constant';
import { FitnessManagement } from '../../model/fitness-management';
import { FitnessManagementService } from '../../services/fitness-management.service';
declare var $: any;
declare var jQuery: any;
@Component({
  selector: 'app-update-fitness-management',
  templateUrl: './update-fitness-management.component.html',
  styleUrls: ['./update-fitness-management.component.css']
})
export class UpdateFitnessManagementComponent implements OnInit {

  tabdata = { pageName: "FITNESS_MANAGEMENT_PARAMETER.LABEL.UPDATE", url: "/home/fitness/updateFitnessManagement", isPinned: false, isActive: true };
  currentTabbedMenu: any = [];
  currentTab: boolean = false;
  screenPermissions: any = {};
  validationMessage: any = {};
  membershipTypes:any=[];
  payHoldFlag:boolean;
  dataObj : FitnessManagement;
  
  constructor(private router: Router, private commonServiceProvider: CommonServiceProvider,  private route: ActivatedRoute,
    private fitnessManagementService: FitnessManagementService) {
      this.dataObj = new FitnessManagement();
      let memberId = this.route.snapshot.paramMap.get('memberId');
      let gymId = this.route.snapshot.paramMap.get('gymId');

      this.tabdata.url = this.tabdata.url + "/" + memberId + "/" + gymId ;

      this.dataObj.memberId = Number(window.atob(memberId));
      this.dataObj.gymId = Number(window.atob(gymId));

    }

  
    ngOnInit(): void {
      this.checkAndGetScreenPermission();
      this.getMembershipTypes();
    }

    getMembershipTypes(){
      this.fitnessManagementService.getMembershipTypes().subscribe(data=>{
        this.membershipTypes=data;
      })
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
        this.commonServiceProvider.clearPageDataFromLocalStorage(ScreenIdService.screen_list.fitnessManagement, "update");
      }
    }

    savePageDataToLocal() {
      let saveData = this.dataObj;
      this.commonServiceProvider.savePageDataWithencryption(saveData, ScreenIdService.screen_list.fitnessManagement, "update");
    }

    getPageDataFromLocal() {
      let decryptedData: any = {};
      decryptedData = this.commonServiceProvider.getPageDataWithDecryption(ScreenIdService.screen_list.fitnessManagement, "update");
      if (!jQuery.isEmptyObject(decryptedData)) {
        this.dataObj = decryptedData;
      }
    }

    checkAndGetScreenPermission() {
      let userDetails = this.commonServiceProvider.userInfo;
      if (Object.keys(userDetails).length === 0) {
        this.commonServiceProvider.GetLoggedInUser().subscribe((item: any) => {
          this.getscreenButtonsActions(item);
        }, error => { },
        () => { });
      } else {
        this.getscreenButtonsActions(userDetails)
      }
    }

    getscreenButtonsActions(item) {
      this.commonServiceProvider.GetsecurityScreenPermission(item.groupId, ScreenIdService.screen_list.paymentManagement).subscribe((item: any) => {
        this.screenPermissions = item;
        if (item.updFl == "Y") {
          setTimeout(() => {
            this.getData();
          }, 100);
        }
      }, error => { },
      () => { });
    }

    getData() {
      this.fitnessManagementService.getById(this.dataObj.memberId,this.dataObj.gymId).subscribe((item) => {
        if (item) {
          this.dataObj = item;
        }
        this.getPageDataFromLocal();
        if (item.code && item.code.toLowerCase != 'success') {
          this.commonServiceProvider.ShowToasts('', '', item.message, 'Danger');
        }
      }, (err) => {
        this.commonServiceProvider.ShowToasts('', '', "An Error Occurred.", 'Danger')
      });
    }

    update() {
      this.validationMessage = {};
      this.fitnessManagementService.updateFitness(this.dataObj).subscribe((item: any) => {
        if (item.code.toLowerCase() == "success") {
          this.commonServiceProvider.ShowToasts('', '', item.message, 'Success');
          this.backToList();
        } else {
          if (item.details) {
            item.details.forEach(element => {
              var key = Object.keys(element)[0];
              this.validationMessage[key] = element[key];
            });
          }
          this.commonServiceProvider.ShowToasts('', '', item.message, 'Danger');
        }
      }, error => {
        this.commonServiceProvider.ShowToasts("", "", error.message, "Danger");
      },
      () => { });
    }

    backToList() {
      this.router.navigate(['./home/fitness/fitnessManagement']);
    }

    clear() {
      const { memberId, gymId} = this.dataObj;
      this.validationMessage = {};
      this.dataObj = new FitnessManagement();
      this.dataObj.memberId = memberId;
      this.dataObj.gymId = gymId;
    }

}
