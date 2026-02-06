import { Component, OnInit } from '@angular/core';
import { CommonServiceProvider } from 'src/app/shared/services/common.service';
import { Router } from '@angular/router';
import { ScreenIdService } from 'src/app/shared/handler/screen.constant';
import { FitnessManagement } from '../../model/fitness-management';
import { FitnessManagementService } from '../../services/fitness-management.service';


declare var $: any;
declare var jQuery: any;

@Component({
  selector: 'app-create-fitness-management',
  templateUrl: './create-fitness-management.component.html',
  styleUrls: ['./create-fitness-management.component.css']
})
export class CreateFitnessManagementComponent implements OnInit {
  tabdata = { pageName: "FITNESS_MANAGEMENT_PARAMETER.LABEL.CREATE", url: "/home/fitness/createFitnessMangement", isPinned: false, isActive: true };
  currentTabbedMenu: any = [];
  currentTab: boolean = false;
  screenPermissions: any = {};
  validationMessage: any = {};
  membershipTypes:any=[];
  dataObj: FitnessManagement = new FitnessManagement();
  payHoldFlag:boolean


  constructor(private router: Router, private commonServiceProvider: CommonServiceProvider,
    private fitnessManagementService: FitnessManagementService) {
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
        this.commonServiceProvider.clearPageDataFromLocalStorage(
          ScreenIdService.screen_list.fitnessManagement,
          "create"
        );
      }
    }
    savePageDataToLocal() {
      let saveData = this.dataObj;
      this.commonServiceProvider.savePageDataWithencryption(
        saveData,
        ScreenIdService.screen_list.fitnessManagement,
        "create"
      );
    }
    getPageDataFromLocal() {
      let decryptedData: any = {};
      decryptedData = this.commonServiceProvider.getPageDataWithDecryption(
        ScreenIdService.screen_list.fitnessManagement,
        "create"
      );
      if (!jQuery.isEmptyObject(decryptedData)) {
        this.dataObj = decryptedData;
      }
    }
    checkAndGetScreenPermission() {
      let userDetails = this.commonServiceProvider.userInfo;
      if (Object.keys(userDetails).length === 0) {
        this.commonServiceProvider.GetLoggedInUser().subscribe(
          (item: any) => {
            this.getscreenButtonsActions(item);
          },
          (error) => {},
          () => {}
        );
      } else {
        this.getscreenButtonsActions(userDetails);
      }
    }
    getscreenButtonsActions(item) {
      this.commonServiceProvider
        .GetsecurityScreenPermission(
          item.groupId,
          ScreenIdService.screen_list.fitnessManagement
        )
        .subscribe(
          (item: any) => {
            this.screenPermissions = item;
            if (item.addFl == "Y") {
              setTimeout(() => {
                this.getPageDataFromLocal();
                this.payHoldFlag = false;
              }, 100);
            }
          },
          (error) => {},
          () => {}
        );
    }
    create() {
      this.validationMessage = {};
      this.fitnessManagementService.createFitness(this.dataObj).subscribe(
        (item: any) => {
          if (item.code.toLowerCase() == "success") {
            this.commonServiceProvider.ShowToasts('', '', item.message, 'Success');
            this.backToList();
          } else {
            if (item.details) {
              item.details.forEach((element) => {
                var key = Object.keys(element)[0];
                this.validationMessage[key] = element[key];
              });
            }
            this.commonServiceProvider.ShowToasts('', '', item.message, 'Danger');
          }
        },
        (error) => {
          this.commonServiceProvider.ShowToasts('', '', error.message, 'Danger');
        },
        () => {}
      );
    }
    backToList() {
      this.router.navigate(["./home/fitness/fitnessManagement"]);
    }
    clear() {
      this.validationMessage = {};
      this.dataObj = new FitnessManagement();
    }



}
