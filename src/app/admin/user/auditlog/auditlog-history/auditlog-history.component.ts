import { Component, OnInit, AfterViewInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonServiceProvider } from 'src/app/shared/services/common.service';
import { AppConfigurationServiceProvider } from 'src/app/shared/services/app.configuration.service';
import { UserService } from '../../services/user.service';
import * as moment from 'moment';
import { ScreenIdService } from 'src/app/shared/handler/screen.constant';
declare var $: any;
declare var jQuery: any;
@Component({
    selector: 'app-auditlog-history',
    templateUrl: './auditlog-history.component.html',
    styleUrls: ['./auditlog-history.component.css']
})
export class AuditLogHistoryComponent implements OnInit {
    param: any = {
        dateTime: "1585594122603",
        userId: "s99000962",
        screenId: "COUNTR",
        functionId: "C"
    }
    dataExist: boolean = false;
    objectKeys = Object.keys;
    auditLogObj : any ={id:{},curData:{},prevData:{}};
    tabdata = { pageName: "View Audit Log", url: "/home/user/auditloghistory", isPinned: false, isActive: true };

    screenPermissions: any = {};
    constructor(private userService: UserService, private route: ActivatedRoute, private toastr: ToastrService, private router: Router,
        private commonServiceProvider: CommonServiceProvider) {
        this.tabdata.url = this.tabdata.url + "/" + this.route.snapshot.paramMap.get('sid') +
        "/" + this.route.snapshot.paramMap.get('fid') + "/" + this.route.snapshot.paramMap.get('uid') +
        "/" + this.route.snapshot.paramMap.get('time');
    }

    ngOnInit() {
      this.checkAndGetScreenPermission();
    }
    ngAfterViewInit() {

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
        this.commonServiceProvider.GetsecurityScreenPermission(item.groupId, ScreenIdService.screen_list.auditLog).subscribe((item: any) => {
          this.screenPermissions = item;
          if (item.dspFl == "Y") {
            setTimeout(() => {
                $('[data-toggle="tooltip"]').tooltip();
                $(".select2").select2();
                this.param.screenId = window.atob(this.route.snapshot.paramMap.get('sid'));
                this.param.functionId = window.atob(this.route.snapshot.paramMap.get('fid'));
                this.param.userId = window.atob(this.route.snapshot.paramMap.get('uid'));
                this.param.dateTime = window.atob(this.route.snapshot.paramMap.get('time'));
                this.getAuditLogDetail();
            }, 100);
          }
        }, error => {
          console.log(error.message);

        }, () => {
        });
      }

    getAuditLogDetail() {
        this.userService.GetAuditLogDetail(this.param).subscribe((item: any) => {
            item.id.dateTime= moment(item.id.dateTime).format('DD-MM-YYYY, HH:mm:ss');
            item.curData = JSON.parse(item.curData);
            item.id.functionId = this.getValue(item);

            if(item.curData != null && item.curData != undefined){
                let curIds = this.objectKeys(item.curData);
                curIds.forEach(curId => {
                    if(item.curData[curId]!=null){
                        if(item.curData[curId].length==undefined){
                            let curPkIds = this.objectKeys(item.curData[curId]);
                            curPkIds.forEach(curPkId => {
                                item.curData[curPkId] = item.curData[curId][curPkId];
                            });
                            delete item.curData[curId];
                        }
                    }
                });
                this.dataExist = true;
            }

            if(item.prevData != null && item.prevData != undefined){
                item.prevData = JSON.parse(item.prevData);
                let prevIds = this.objectKeys(item.prevData);
                prevIds.forEach(prevId => {
                    if(item.prevData[prevId]!=null){
                        if(item.prevData[prevId].length==undefined){
                            let prevPkIds = this.objectKeys(item.prevData[prevId]);
                            prevPkIds.forEach(prevPkId => {
                                item.prevData[prevPkId] = item.prevData[prevId][prevPkId];
                            });
                            delete item.prevData[prevId];
                        }
                    }
                });
            }else{
                item.prevData = {};
            }
            this.auditLogObj = item;
        }, error => {

        }, () => {
        });
    }
    getValue(item){
        if ( item.id.functionId == 'C') {
            return "CREATE";
        } else if ( item.id.functionId == 'D') {
            return "DELETE";
        } else if ( item.id.functionId == 'V') {
            return "VERIFY";
        }else if ( item.id.functionId == 'M') {
            return "MODIFY";
        }else{
            return "NA";
        }
    }
    goBack(){
        this.router.navigate(['./home/user/auditlog']);
    }
}


export class HeaderConfig {
    name: string;
    isSelected: boolean;
}
