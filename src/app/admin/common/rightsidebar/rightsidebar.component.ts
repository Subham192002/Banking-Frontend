import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { AuthService } from 'src/app/auth/services/auth.service';
import { AppConfigurationServiceProvider } from 'src/app/shared/services/app.configuration.service';
import { CommonServiceProvider } from 'src/app/shared/services/common.service';
//import { UserService } from '../services/user.service';
import * as moment from 'moment';

import { ThemeConfig } from '../models/theme-config.model';
import *  as  data from './themeconfig.json';

import { UserIdleService } from 'angular-user-idle';
import { HttpParams } from '@angular/common/http';
import { browserRefresh } from 'src/app/app.component';
import { interval } from 'rxjs';

declare var $: any;
declare var SockJS: any;
declare var Stomp: any;


@Component({
    selector: 'app-rightsidebar',
    templateUrl: './rightsidebar.component.html',
    styleUrls: ['./rightsidebar.component.css']
})
export class RightSidebarComponent implements OnInit {
    menuObj: any = [];
    menuSelected = 0;
    themeConfigObj: ThemeConfig = new ThemeConfig();
    tempThemeConfigObj: ThemeConfig = new ThemeConfig();
    loggedinUserInfo: any = {};
    taskList: any = [];
    selectedNotificationObj: any = {};
    taskListLength = 0;
    activities: any = [];
    activitiesLength: number = 0;
    stompClient: any;
    colorTheme: any = (data as any).default;
    token:any = {};

    idleTimer: number = 0;
    onTimerStart: any;
    browserRefresh: boolean;
    subscription: any;

    constructor(private router: Router, public translate: TranslateService, private commonServiceProvider: CommonServiceProvider,
        private _authService: AuthService, private _app_config_service: AppConfigurationServiceProvider, private userIdle: UserIdleService) {
            this.token = this.commonServiceProvider.getUserDetailsWithToken();
            this.commonServiceProvider.LoadActivity.subscribe((screenid) => {
              if (screenid != "") {
                this.getActivity(screenid);
              }

            });
    }

    ngOnInit() {
        this.browserRefresh = browserRefresh;
        console.log('refreshed?:', browserRefresh);
        if(browserRefresh){
            this.logout()
          }
      // value of timeOut given for UserIdleModule in app.module
      let timeOut = 20;

      //Start watching for user inactivity.
      this.userIdle.startWatching();
      this.callRefreshTokenInInterval();

      // Start watching when user idle is starting.
      this.onTimerStart = this.userIdle.onTimerStart().subscribe(count => {
        this.idleLogout();
        // if (count && count <= timeOut) {
        //   if (!$("#idleTimeoutModal").hasClass('show')) {
        //     $("#idleTimeoutModal").modal("show");
        //   }
        //   this.idleTimer = (timeOut - count) + 1;
        // } else if (count > timeOut) {
        //   this.idleLogout();
        // }
      });
    }

    public ngOnDestroy() {
      this.onTimerStart.unsubscribe();
      this.userIdle.stopWatching();
      this.subscription.unsubscribe();
    }

    callRefreshTokenInInterval() {
        const source = interval(165000);
        this.subscription = source.subscribe(val => {
            this.refreshToken();

        });
      }
    refreshToken() {
        var token = this.token;
        // const body = new HttpParams()
        //     .set('grant_type', "refresh_token")
        //     .set('client_id', "alfaris-web")
        //     .set('refresh_token', token.refresh_token)
        //     .set('client_secret', "123");
        const body = JSON.stringify(
          {
            refreshToken : token.refresh_token
          }
        );
        this._authService.RefreshToken(body).subscribe((item: any) => {
          // localStorage.setItem(this._app_config_service.getAppName() + "-" + "tokendetails", JSON.stringify(item));
          this.commonServiceProvider.setUserDetailsWithToken(item);
        },error => {
          this.idleLogout();
        },() => {
        });
    }

    stayConnected() {
      this.userIdle.stopTimer();
      var token = this.token;
      // const body = new HttpParams()
      //     .set('grant_type', "refresh_token")
      //     .set('client_id', "alfaris-web")
      //     .set('refresh_token', token.refresh_token)
      //     .set('client_secret', "123");
      const body = JSON.stringify(
        {
          refreshToken : token.refresh_token
        }
      );
      this._authService.RefreshToken(body).subscribe((item: any) => {
        // localStorage.setItem(this._app_config_service.getAppName() + "-" + "tokendetails", JSON.stringify(item));
        this.commonServiceProvider.setUserDetailsWithToken(item);
        $("#idleTimeoutModal").modal("hide");
      },error => {
        this.idleLogout();
      },() => {
      });
    }

    idleLogout() {
      this.onTimerStart.unsubscribe();
      this.userIdle.stopWatching();
      this.subscription.unsubscribe();
    //   $("#idleTimeoutModal").removeClass("fade");
    //   $("#idleTimeoutModal").modal("hide");
      setTimeout(() => {
        $('body').removeClass('modal-open');
        $('.modal-backdrop').remove();
        this.logout();
      }, 100);
    }

    ngAfterViewInit() {
        this.getThemeConfig();
        this.GetLoggedInUser();
        // $(".main-sidebar .sidebar").overlayScrollbars({
        //     className: "os-theme-light",
        //     sizeAutoCapable: true,
        //     scrollbars: {
        //       autoHide: 1,
        //       clickScrolling: true
        //     }
        //   });
    }

    initializeWebSocketConnection(item: any) {
        // var token = JSON.parse(localStorage.getItem(this._app_config_service.getAppName() + "-" +"tokendetails"));
        var token =  this.token;
        const serverUrl = this._app_config_service.getNotificationRemoteServiceBaseUrl() + 'socket?access_token=' + token.access_token;
        // console.log(serverUrl);
        let ws = new SockJS(serverUrl);
        this.stompClient = Stomp.over(ws);
        let that = this;
        this.stompClient.connect({}, (frame) => {
            that.stompClient.subscribe("/chat", (message) => {
                if (message.body) {
                    console.log(message.body);
                    this.GetNotifications(item);
                }
            });
            this.commonServiceProvider.setCustomStompClient(this.stompClient);
        });

    }

    GetLoggedInUser() {
        this.commonServiceProvider.GetLoggedInUser().subscribe((item: any) => {
            this.commonServiceProvider.SetUserInfo(item);
            this.loggedinUserInfo = item;
            this.GetNotifications(item);
            this.initializeWebSocketConnection(item);
        }, error => {
            console.log(error.message);

        }, () => {
        });
    }

    GetNotifications(item) {
        this.commonServiceProvider.GetNotifications(item.groupId, item.department).subscribe((item: any) => {
            this.taskListLength = item.length;
            this.taskList = [];
            item.forEach((element, pos) => {
                element.createdOn = moment(element.createdOn).format('DD MMM YYYY, HH:mm:ss');

                // if (pos == 0) {
                //     this.taskList.push({ groupName: element.serviceType, items: [element] })
                // } else {
                //     this.taskList.forEach(innerelement => {
                //         if (element.serviceType == innerelement.groupName) {
                //             innerelement.items.push(element);
                //         } else {
                //            // this.taskList.push({ groupName: element.serviceType, items: [element] })
                //         }
                //     });

                // }

            });

            this.taskList = this.groupBy(item,
                (inneritem: any) => inneritem.serviceType);

        }, error => {
            console.log(error.message);

        }, () => {
        });
    }

    groupBy<T, K>(list: T[], getKey: (item: T) => K) {
        const map = new Map<K, T[]>();
        list.forEach((item) => {
            const key = getKey(item);
            const collection = map.get(key);
            if (!collection) {
                map.set(key, [item]);
            } else {
                collection.push(item);
            }
        });
        return Array.from(map.values());
    }

    redirect(item) {
        // console.log(item);
        this.commonServiceProvider.GetNotificationsByCategory(item).subscribe((data: any) => {
            // console.log(data);
            this.selectedNotificationObj = data;

            switch (item.serviceType) {
                case "DEPARTMENT":
                    let slectedBic = window.btoa(data.id.bic);
                    let selectedVersion = window.btoa(data.id.versionNumber);
                    let selectedDep = window.btoa(data.id.dep);
                    this.router.navigate(['./home/parameter/verifyDepartment/' + slectedBic + '/' + selectedDep + '/' + selectedVersion]);
                    break;
                case "WEB SERVICE":
                    let serviceId = window.btoa(data.id.serviceId);
                    let selectedVersionWebService = window.btoa(data.id.versionNumber);
                    this.router.navigate(['./home/parameter/webServiceVerify/' + serviceId + '/' + selectedVersionWebService]);
                    break;
                case "MQM Definition":
                    let connectionId = window.btoa(data.mqmDefinitionEntityPk.connectionId);
                    let selectedVersionMqmDefinition = window.btoa(data.mqmDefinitionEntityPk.versionNumber);
                    this.router.navigate(['./home/parameter/mqmVerify/' + connectionId + '/' + selectedVersionMqmDefinition]);
                    break;
                case "SIGNATURE":
                    let selectedBic_Signature = window.btoa(data.id.bic);
                    let selectedDep_Signature = window.btoa(data.id.dep);
                    let slectedVersionNumber_Signature = window.btoa(data.id.versionNumber);
                    let selectedSequenceNumber_Signature = window.btoa(data.id.sequenceNumber);
                    this.router.navigate(['./home/parameter/verifySignatureLimit/' + selectedBic_Signature + '/' + selectedDep_Signature + '/' + slectedVersionNumber_Signature + '/' + selectedSequenceNumber_Signature]);
                    break;
                case "COUNTRY":
                    let selectedBic_Country = window.btoa(data.id.bic);
                    let slectedVersionNumber_Country = window.btoa(data.id.versionNumber);
                    this.router.navigate(['./home/parameter/verifyCountryDetail/' + selectedBic_Country + '/' + slectedVersionNumber_Country]);
                    break;
                case "PRODUCT":
                    let selectedCountryCode_Product = window.btoa(data.id.countryCode);
                    let selectedProductCode_Product = window.btoa(data.id.productCode);
                    let slectedRecordVersion_Product = window.btoa(data.id.versionNumber);
                    this.router.navigate(['./home/parameter/verifyProductCodeDetail/' + selectedCountryCode_Product + '/' + selectedProductCode_Product + '/' + slectedRecordVersion_Product]);
                    break;
               
                case "IBAN CHECK":
                    let IBANBic = window.btoa(data.id.bic);
                    let IBANVersion = window.btoa(data.id.versionNumber);
                    this.router.navigate(['./home/parameter/verifyIBANCheck/' + IBANBic + '/' + IBANVersion]);
                    break;
                case "CHANNEL DEF":
                    let channelDef_BankId = window.btoa(data.id.bankId);
                    let channelDef_ChannelId = window.btoa(data.id.channelId);
                    let channelDef_Version = window.btoa(data.id.versionNumber);
                    this.router.navigate(['./home/parameter/verifyChannelDefinition/' + channelDef_BankId + '/' + channelDef_ChannelId + '/' + channelDef_Version]);
                    break;
                case "TCP IP DEF":
                    let TCPIP_connectionId = window.btoa(data.id.connectionId);
                    let TCPIP_Version = window.btoa(data.id.versionNumber);
                    this.router.navigate(['./home/parameter/verifyTcpIpDefinition/' + TCPIP_connectionId + '/' + TCPIP_Version]);
                    break;
                case "Bank Code":
                    let bankCodeBic = window.btoa(data.id.bic);
                    let bankCodeDomesticId = window.btoa(data.id.domesticId);
                    let alternateId = window.btoa(data.id.alternateId);
                    this.router.navigate(['./home/parameter/verifyBicDetail/' + bankCodeBic + '/' + bankCodeDomesticId + '/' + alternateId]);
                    break;
                case "Security Group":
                    let secGroupId = window.btoa(data.groupId);
                    this.router.navigate(['./home/user/securityGroupVerify', secGroupId]);
                    break;
                case "NETWORK DEFINITION":
                    let selNetworkId = window.btoa(data.networkId);
                    this.router.navigate(['./home/parameter/verifyNwDeftnDetail/' + selNetworkId]);
                    break;
                case "ERROR NOTIFICATION":
                    console.log("inside");
                    let slectedBankId = window.btoa(data.id.bankId);
                    let slectedServiceId = window.btoa(data.id.serviceId);
                    let slectedProductId = window.btoa(data.id.productId);
                    let slectedErrorValue = window.btoa(data.id.errorValue);
                    let slectedErrorTag = window.btoa(data.id.errorTag);
                    let slectedVersionNumebr = window.btoa(data.id.versionNumber);
                    this.router.navigate(['./home/instantPayment/verifyNotificationDefinition/' + slectedBankId + '/' + slectedServiceId + '/' + slectedProductId + '/' + slectedErrorValue + '/' + slectedErrorTag + '/' + slectedVersionNumebr]);
                    break;

                case "EXTERNAL ERROR CODE":
                    let extErrBankId = window.btoa(data.id.bankId);
                    let extErrServiceId = window.btoa(data.id.serviceId);
                    let extErrProductId = window.btoa(data.id.productId);
                    let extErrErrorCode = window.btoa(data.id.errorCode);
                    let extErrVersionNumebr = window.btoa(data.id.versionNumber);
                    this.router.navigate(['./home/parameter/verifyExternalErrorCode/' + extErrBankId + '/' + extErrServiceId + '/' + extErrProductId + '/' + extErrErrorCode + '/' + extErrVersionNumebr]);
                    break;
                case "Currency Spread":
                    let slectedClientId = window.btoa(data.id.clientId);
                    let selectedChannelId = window.btoa(data.id.channelId);
                    let selectedCurCode = window.btoa(data.id.curCode);
                    let versionNumber = window.btoa(data.id.versionNumber);
                    this.router.navigate(['./home/parameter/verifyCurrencySpread/' + slectedClientId + '/' + selectedChannelId + '/' + selectedCurCode + '/' + versionNumber]);
                    break;
                case "Notification Definition":
                    let mappingId = window.btoa(data.notificationDefinitionPk.mappingId);
                    let selectedVersionNOTDefinition = window.btoa(data.notificationDefinitionPk.versionNumber);
                    this.router.navigate(['./home/parameter/verifyNotDef/' + mappingId + '/' + selectedVersionNOTDefinition]);
                    break;
                case "SADADMOI":
                    let uniqueRef = window.btoa(data.id.uniqueRefernce);
                    let benefRef = window.btoa(data.id.field1);
                    this.router.navigate(['./home/sadad/verifySadadMoi/' + uniqueRef + '/' + benefRef]);
                    break;
                case "Currency Cut-off Definition":
                    let currObj = {
                        bankId: data.id.bankId,
                        productId: data.id.productId,
                        currencyCode: data.id.currencyCode,
                        cutType: data.id.cutOfType,
                        versionNumber: data.id.versionNumber
                    }
                    let currUrl = "./home/parameter/currencyCutOffDefVerify/"
                    this.router.navigate([currUrl, window.btoa(JSON.stringify(currObj))]);
                    break;
                case "Business Date":
                    let businessObj = {
                        bankId: data.bankId,
                        productId: data.productId,
                        businessDate: data.businessDate,
                        versionNumber: data.versionNumber
                    }
                    let businessUrl = "./home/parameter/verifyBusinessDate/"
                    this.router.navigate([businessUrl, window.btoa(JSON.stringify(businessObj))]);
                    break;
                case "Account Definition":
                    let accountObj = {
                        bankId: data.id.bankId,
                        productId: data.id.productId,
                        direction: data.id.direction,
                        accountType: data.id.accountType,
                        versionNumber: data.id.versionNumber
                    }
                    let accountUrl = './home/parameter/verifyAccountDefinition/'
                    this.router.navigate([accountUrl, window.btoa(JSON.stringify(accountObj))]);
                    break;
                case "One Time Payment":
                    let transactionId = window.btoa(data.transactionId);
                    this.router.navigate(['./home/sadad/verify-transaction/' + transactionId]);
                    break;
                case "BILL MAINTENANCE":
                    let billerId = window.btoa(data.id.billerId);
                    let billReference = window.btoa(data.id.billReference);
                    this.router.navigate(['./home/sadad/verifyBiller/' + billerId + '/' + billReference]);
                    break;
                case "StandingInstruction":
                    let selectedstandingInsId = window.btoa(data.standingInstructionId);
                    this.router.navigate(['./home/sadad/verifyStandingInst/' + selectedstandingInsId]);
                    break;
                case "HOLIDAYS":
                    let bankId = window.btoa(data.bankId);
                    let holiday = window.btoa(data.holiday);
                    this.router.navigate([`./home/parameter/holidays/verify/${bankId}/${holiday}`]);
                    break;
                case "Channel Onboarding":
                    let chaOnbBankId = window.btoa(data.bankId);
                    let chanOnbChammelId = window.btoa(data.channelId);
                    let chanOnbVersionNumber = window.btoa(data.versionNumber);
                    this.router.navigate(['./home/parameter/verifyChaOnb/' + chaOnbBankId + '/' + chanOnbChammelId + '/' + chanOnbVersionNumber]);
                    break;

                case "Interbank Payment":
                    let selectedtransReferenceIntPay = window.btoa(data.pshReference);
                    this.router.navigate(["./home/sarie/verifyInterbankPayment/" + selectedtransReferenceIntPay,
                    ]);
                    break;
                case "Outgoing Customer Payment":
                    let selectedtransReferenceCustPay = window.btoa(data.pshReference);
                    this.router.navigate(["./home/sarie/verifyOutgoingCustPayment/" + selectedtransReferenceCustPay,
                    ]);
                    break;
                case "TSM Message":
                   let tsmMessageObj = {
                    bankidId : data.id.bankidId,
                    channelId: data.id.channelId,
                    pshReference:data.id.pshReference
                   }
                   let verifyTsmObj = window.btoa(JSON.stringify(tsmMessageObj));
                    this.router.navigate(["./home/sarie/verifyTsmMessage", verifyTsmObj,
                    ]);
                    break;
                case "Duplicate Check":
                    let selectedPro = window.btoa(data.productId);
                    let selectedSer = window.btoa(data.serviceId);
                    this.router.navigate(["./home/parameter/almVerify/" + selectedPro + '/' + selectedSer,
                    ]);
                    break;
                case "SADAD BILLER DATA":
                  let slectedBillerId = window.btoa(data.billerId);
                  this.router.navigate(['./home/parameter/verifySadadBillerData', slectedBillerId]);
                  break;
                default:
                    break;
            }

        }, error => {
            console.log(error.message);

        }, () => {
        });
    }

    changeTheme(item, themeitem) {
        this.colorTheme.forEach(element => {

            element.themes.forEach(element1 => {
                $("body").removeClass(element1.themeType);
                $("body").removeClass(element1.className);

            });


        });
        $("body").addClass(themeitem.className);
        $("body").addClass(themeitem.themeType);

        this.themeConfigObj.className = themeitem.className;

        this.themeConfigObj.themeName = themeitem.themeName;
    }

    getActivity(screenid) {
      this.commonServiceProvider.GetActivities(screenid).subscribe((data: any) => {
        this.activities = [];
        this.activities = data;
        this.activitiesLength = 0;
        this.activities.forEach(element => {
          element.items.forEach(element => {
            this.activitiesLength++;
          });
        });

      }, error => {
        console.log(error.message);

      }, () => {
      });
    }

    getThemeConfig() {
        this._authService.GetThemeConfig().subscribe((item: any) => {
            //console.log(item);
            if (item.code == undefined) {
                this.themeConfigObj = item;
                this.tempThemeConfigObj = item;
                // console.log(this.themeConfigObj);
            } else {
                this.saveThemeConfig();
            }
            this.applyTheme();
        }, error => {
            console.log(error.message);

        }, () => {
        });
    }

    saveThemeConfig() {
        this._authService.SaveThemeConfig(this.themeConfigObj).subscribe((item: any) => {

            // this.saveThemeConfig();

        }, error => {

        }, () => {
            //console.log("finally")
        });
    }



    applyTheme() {
        this.commonServiceProvider.show();
        this.colorTheme.forEach(element => {

            element.themes.forEach(element1 => {
                $("body").removeClass(element1.themeType);
                $("body").removeClass(element1.className);

            });


        });
        console.log(this.themeConfigObj.className);
        $("body").addClass(this.themeConfigObj.className);


        this.commonServiceProvider.hide();
    }

    updateThemeConfig() {
        this._authService.UpdateThemeConfig(this.themeConfigObj).subscribe((item: any) => {
            if (item.code == "SUCCESS") {
                this.commonServiceProvider.ShowToasts('', 'Create', item.message, 'Success');
            }
            // this.saveThemeConfig();

        }, error => {

        }, () => {
            //console.log("finally")
        });
    }

    hideRightSidebar() {


        if ($("body").hasClass("ltr")) {
            $(".rightsidebar").css("width", "0px");
            $(".content-wrapper").css("margin-right", "0px");
            $(".ipsh-topbar").css("margin-right", "1px");
            $(".content-header").css("margin-right", "1px");

            $(".ipsh-footer").css("margin-right", "1px");
            $(".leftarrow").css("display", "block")
        } else {
            // $(".ipsh-topbar").css("margin-right", "1px");
            //  margin-left: 0px;
            // margin-right: 125px;

            $(".rightsidebar").css("width", "0px");
            $(".content-wrapper").css("margin-left", "0px");
            $(".ipsh-topbar").css("margin-left", "1px");
            $(".content-header").css("margin-left", "1px");
            $(".ipsh-footer").css("margin-left", "1px");
            $(".leftarrow").css("display", "block")
        }


    }

    logout() {
      this._authService.Logout().subscribe((data: any) => {
        if (data.code == "SUCCESS") {
          localStorage.removeItem("userDetails");
          localStorage.removeItem(this._app_config_service.getAppName() + "-" + "tokendetails");

          this.router.navigate(['./auth/login']).then(() => {
            setTimeout(() => {
              this.commonServiceProvider.ShowToasts('', '', data.message, 'Success');
            }, 1);
          });
        }
      }, error => {
      }, () => {
      });
    }
}
