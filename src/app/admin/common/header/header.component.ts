import { Component, OnInit, EventEmitter, Output, HostListener } from '@angular/core';
import { Router, NavigationStart } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { HttpParams } from '@angular/common/http';
import { AuthService } from 'src/app/auth/services/auth.service';
//import { UserService } from '../services/user.service';
import *  as  data from './themeconfig.json';
import { CommonServiceProvider } from 'src/app/shared/services/common.service';
import { ThemeConfig } from '../models/theme-config.model';
import * as moment from 'moment';
import { Subject, ReplaySubject, Subscription } from 'rxjs';
import { AppConfigurationServiceProvider } from 'src/app/shared/services/app.configuration.service';



declare var $: any;
declare var SockJS: any;
declare var Stomp: any;
@Component({
    selector: 'app-header',
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
    @Output() buttonClick: EventEmitter<MouseEvent> = new EventEmitter<MouseEvent>();
    themedata: any = (data as any).default;
    sidebarTheme = [];
    navbarTheme = [];
    toastPosition = [];
    panelTheme = [];
    primaryButtonTheme = [];
    secondaryButtonTheme = [];
    gridTheme = [];
    tabTheme = [];
    seconds: any = 16;
    popupTimer: any;
    displayInnerTimer: any;
    isTimeout = false;
    themeConfigObj: ThemeConfig = new ThemeConfig();
    tempThemeConfigObj: ThemeConfig = new ThemeConfig();
    loggedinUserInfo: any = {};
    notificationList: any = [];
    selectedNotificationObj: any = {};
    notificationListLength = 0;
    stompClient: any;
    token:any={};
    constructor(private router: Router, public translate: TranslateService, private commonServiceProvider: CommonServiceProvider,
        private _authService: AuthService, private _app_config_service: AppConfigurationServiceProvider) {
        // this.popupTimerFn();  // Commented for demo
        this.sidebarTheme = this.themedata.sidebarTheme;
        this.navbarTheme = this.themedata.navbarTheme;
        this.toastPosition = this.themedata.toastPosition;
        this.panelTheme = this.themedata.panelTheme;
        this.primaryButtonTheme = this.themedata.primaryButtonTheme;
        this.secondaryButtonTheme = this.themedata.secondaryButtonTheme;
        this.gridTheme = this.themedata.gridTheme;
        this.tabTheme = this.themedata.tabTheme;

        $(window).bind('beforeunload', () => {
            // this.logout();
        });

        this.token = this.commonServiceProvider.getUserDetailsWithToken();

    }

    ngOnInit() {
        this.getThemeConfig();
        this.GetLoggedInUser();
    }

    initializeWebSocketConnection(item: any) {
        var token = this.token;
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

    // setThemeConfig() {

    //     this.setSidebar(this.sidebarTheme[this.themeConfigObj.sidebarTheme]);
    //     this.setNavbar(this.navbarTheme[this.themeConfigObj.navbarTheme]);
    //     this.setPanel(this.panelTheme[this.themeConfigObj.panelTheme]);
    //     this.setButton(this.primaryButtonTheme[this.themeConfigObj.primaryButtonTheme]);
    //     this.setSecondaryButton(this.secondaryButtonTheme[this.themeConfigObj.secondaryButtonTheme]);
    //     this.setGrid(this.gridTheme[this.themeConfigObj.gridTheme]);
    //     this.setTab(this.tabTheme[this.themeConfigObj.tabTheme]);
    //     this.commonServiceProvider.SetToastConfig(this.toastPosition[this.themeConfigObj.toastPosition]);
    // }

    GetLoggedInUser() {
        this.commonServiceProvider.GetLoggedInUser().subscribe((item: any) => {
            this.commonServiceProvider.SetUserInfo(item);
            this.loggedinUserInfo = item;
            this.GetNotifications(item);
            this.initializeWebSocketConnection(item);
           setTimeout(() => {
            this.open("en");
           }, 500);

        }, error => {
            console.log(error.message);

        }, () => {
        });
    }

    GetNotifications(item) {
        this.commonServiceProvider.GetNotifications(item.groupId, item.department).subscribe((item: any) => {
            this.notificationListLength = item.length;
            this.notificationList = [];
            item.forEach((element, pos) => {
                element.createdOn = moment(element.createdOn).format('DD MMM YYYY, HH:mm:ss');

                // if (pos == 0) {
                //     this.notificationList.push({ groupName: element.serviceType, items: [element] })
                // } else {
                //     this.notificationList.forEach(innerelement => {
                //         if (element.serviceType == innerelement.groupName) {
                //             innerelement.items.push(element);
                //         } else {
                //            // this.notificationList.push({ groupName: element.serviceType, items: [element] })
                //         }
                //     });

                // }

            });

            this.notificationList = this.groupBy(item,
                (inneritem: any) => inneritem.serviceType);
            //console.log(this.notificationList);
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
                    let bankCodeStatus = window.btoa(data.status);
                    this.router.navigate(['./home/parameter/verifyBicDetail/' + bankCodeBic + '/' + bankCodeDomesticId + '/' + bankCodeStatus]);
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
                default:

                    break;
            }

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
            // this.setThemeConfig();
            // this.setAllToDefault();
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

    popupTimerFn() {
        clearTimeout(this.popupTimer);
        this.popupTimer = setTimeout(() => { $("#timeout").modal("show"); this.seconds = 16; this.isTimeout = true; this.displaySecTime(); }, 710000)
    }

    displaySecTime() {
        this.seconds--;
        if (this.seconds < 1 && this.isTimeout) {
            $("#timeout").modal("hide");
            clearTimeout(this.popupTimer);
            this.logout();
        }
        else {
            clearTimeout(this.displayInnerTimer);
            this.displayInnerTimer = setTimeout(() => { this.displaySecTime(); }, 1000)
        }
    }

    stayConnected() {
        var token = this.token;
        this.isTimeout = false;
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
          //  localStorage.setItem(this._app_config_service.getAppName() + "-" + "tokendetails", JSON.stringify(item));
          this.commonServiceProvider.setUserDetailsWithToken(item);
            $("#timeout").modal("hide");
            this.popupTimerFn();

        }, error => {
            this.logout();
        }, () => {

        });
    }

    getRefreshToken() {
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
        }, error => {
            this.logout();
        }, () => {
        });
    }

    // sibebarThemeChange(item, pos) {
    //     this.sidebarTheme.forEach(element => {
    //         element.isActive = false;
    //     });
    //     item.isActive = true;
    //     this.themeConfigObj.sidebarTheme = pos;
    //     this.setSidebar(item);
    // }

    // navThemeChange(item, pos) {
    //     console.log(pos)
    //     this.navbarTheme.forEach(element => {
    //         element.isActive = false;
    //     });
    //     item.isActive = true;
    //     this.themeConfigObj.navbarTheme = pos;
    //     this.setNavbar(item);
    // }

    // toastChange(item, pos) {

    //     this.toastPosition.forEach(element => {
    //         element.isActive = false;
    //     });
    //     item.isActive = true;
    //     this.themeConfigObj.toastPosition = pos;
    //     this.setToast(item);

    // }

    // panelThemeChange(item, pos) {
    //     this.panelTheme.forEach(element => {
    //         element.isActive = false;
    //     });
    //     item.isActive = true;
    //     this.themeConfigObj.panelTheme = pos;
    //     this.setPanel(item);
    // }

    // buttonThemeChange(item, pos) {
    //     this.primaryButtonTheme.forEach(element => {
    //         element.isActive = false;
    //     });
    //     item.isActive = true;
    //     this.themeConfigObj.primaryButtonTheme = pos;
    //     this.setButton(item);
    // }

    // secondaryButtonThemeChange(item, pos) {
    //     this.secondaryButtonTheme.forEach(element => {
    //         element.isActive = false;
    //     });
    //     item.isActive = true;
    //     this.themeConfigObj.secondaryButtonTheme = pos;
    //     this.setSecondaryButton(item);
    // }

    // gridThemeChange(item, pos) {
    //     this.gridTheme.forEach(element => {
    //         element.isActive = false;
    //     });
    //     item.isActive = true;
    //     this.themeConfigObj.gridTheme = pos;
    //     this.setGrid(item);
    // }

    // tabThemeChange(item, pos) {
    //     this.tabTheme.forEach(element => {
    //         element.isActive = false;
    //     });
    //     item.isActive = true;
    //     this.themeConfigObj.tabTheme = pos;
    //     this.setTab(item);
    // }

    // setAllToDefault() {
    //     this.sidebarTheme[this.themeConfigObj.sidebarTheme].isActive = true;
    //     this.navbarTheme[this.themeConfigObj.navbarTheme].isActive = true;
    //     this.toastPosition[this.themeConfigObj.toastPosition].isActive = true;
    //     this.panelTheme[this.themeConfigObj.panelTheme].isActive = true;
    //     this.primaryButtonTheme[this.themeConfigObj.primaryButtonTheme].isActive = true;
    //     this.secondaryButtonTheme[this.themeConfigObj.secondaryButtonTheme].isActive = true;
    //     this.gridTheme[this.themeConfigObj.gridTheme].isActive = true;
    //     this.tabTheme[this.themeConfigObj.tabTheme].isActive = true;
    // }

    // restoreNavbarTheme() {
    //     this.navbarTheme.forEach(element => {
    //         element.isActive = false;
    //     });
    //     this.themeConfigObj.navbarTheme = 0;
    //     this.navbarTheme[0].isActive = true;
    //     this.setNavbar(this.navbarTheme[0]);
    //     this.save();
    // }

    // restoreSidebarTheme() {
    //     this.sidebarTheme.forEach(element => {
    //         element.isActive = false;
    //     });
    //     this.sidebarTheme[0].isActive = true;
    //     this.themeConfigObj.sidebarTheme = 0;
    //     this.setSidebar(this.sidebarTheme[0]);
    //     this.save();
    // }

    // restoreToastPosition() {
    //     this.toastPosition.forEach(element => {
    //         element.isActive = false;
    //     });
    //     this.themeConfigObj.toastPosition = 0;
    //     this.toastPosition[0].isActive = true;
    //     this.save();
    // }

    // restorepanelTheme() {
    //     this.panelTheme.forEach(element => {
    //         element.isActive = false;
    //     });
    //     this.panelTheme[0].isActive = true;
    //     this.themeConfigObj.panelTheme = 0;
    //     this.setPanel(this.panelTheme[0]);
    //     this.save();
    // }

    // restoreButtonTheme() {
    //     this.primaryButtonTheme.forEach(element => {
    //         element.isActive = false;
    //     });
    //     this.primaryButtonTheme[0].isActive = true;
    //     this.themeConfigObj.primaryButtonTheme = 0;
    //     this.setButton(this.primaryButtonTheme[0]);
    //     this.save();
    // }

    // restoreSecondaryButtonTheme() {
    //     this.secondaryButtonTheme.forEach(element => {
    //         element.isActive = false;
    //     });
    //     this.secondaryButtonTheme[0].isActive = true;
    //     this.themeConfigObj.secondaryButtonTheme = 0;
    //     this.setButton(this.secondaryButtonTheme[0]);
    //     this.save();
    // }

    // restoreGridTheme() {
    //     this.gridTheme.forEach(element => {
    //         element.isActive = false;
    //     });
    //     this.gridTheme[0].isActive = true;
    //     this.themeConfigObj.gridTheme = 0;
    //     this.setGrid(this.gridTheme[0]);
    //     this.save();
    // }

    // restoreTabTheme() {
    //     this.tabTheme.forEach(element => {
    //         element.isActive = false;
    //     });
    //     this.tabTheme[0].isActive = true;
    //     this.themeConfigObj.tabTheme = 0;
    //     this.setTab(this.tabTheme[0]);
    //     this.save();
    // }

    // setSidebar(item) {
    //     if (item.type == "old") {
    //         $("#old-sidebar").css("display", "block");
    //         $("#new-sidebar").css("display", "none");
    //     }
    //     if (item.type == "new") {
    //         $("#old-sidebar").css("display", "none");
    //         $("#new-sidebar").css("display", "block");
    //         this.sidebarTheme.forEach(element => {
    //             $("#new-sidebar aside").removeClass(element.className);
    //         });
    //         $("#new-sidebar aside").removeClass("new-side-bar-light", "new-side-bar-dark", "new-side-bar-default");
    //         $("#new-sidebar aside").addClass(item.className);
    //         $("#new-sidebar aside").addClass(item.themeType);
    //     }
    // }

    // setNavbar(item) {
    //     if (item.type == "old") {
    //         $("#old-navbar").css("display", "block");
    //         $("#new-navbar").css("display", "none");
    //     }
    //     if (item.type == "new") {
    //         $("#old-navbar").css("display", "none");
    //         $("#new-navbar").css("display", "block");
    //         this.navbarTheme.forEach(element => {
    //             $("#new-navbar > nav").removeClass(element.className);
    //         });
    //         $("#new-navbar > nav").removeClass("new-navbar-light", "new-navbar-default-dark", "new-navbar-default");
    //         $("#new-navbar > nav").addClass(item.className);
    //         $("#new-navbar > nav").addClass(item.themeType);
    //     }
    // }

    // setToast(item) {
    //     let toastPosition = "";
    //     if (item.position == "TL") {
    //         toastPosition = "topLeft";
    //     } else if (item.position == "TR") {
    //         toastPosition = "topRight";
    //     } else if (item.position == "BL") {
    //         toastPosition = "bottomLeft";
    //     }
    //     else if (item.position == "BR") {
    //         toastPosition = "bottomRight";
    //     }
    //     else if (item.position == "TC") {
    //         toastPosition = "topCenter";
    //     }
    //     else if (item.position == "BC") {
    //         toastPosition = "bottomCenter";
    //     }
    //     $(document).Toasts('create', {
    //         class: 'bg-light',
    //         title: 'Default Message',
    //         subtitle: '',
    //         position: toastPosition,
    //         // body: "Default Message",
    //         icon: 'fas fa-info-circle'
    //     })

    // }

    // setPanel(item) {
    //     this.panelTheme.forEach(element => {
    //         $("#ipsh-body").removeClass(element.themeName);
    //     });
    //     $("#ipsh-body").removeClass("ipsh-panel-default");
    //     $("#ipsh-body").removeClass("ipsh-panel-dark");
    //     $("#ipsh-body").removeClass("ipsh-panel-light");
    //     $("#ipsh-body").addClass(item.themeName);
    //     $("#ipsh-body").addClass(item.themeType);
    // }

    // setButton(item) {
    //     this.primaryButtonTheme.forEach(element => {
    //         $("#ipsh-body").removeClass(element.themeName);
    //     });
    //     $("#ipsh-body").removeClass("ipsh-button-default");
    //     $("#ipsh-body").removeClass("ipsh-button-dark");
    //     $("#ipsh-body").removeClass("ipsh-button-light");
    //     $("#ipsh-body").addClass(item.themeName);
    //     $("#ipsh-body").addClass(item.themeType);
    // }

    // setSecondaryButton(item) {
    //     this.secondaryButtonTheme.forEach(element => {
    //         $("#ipsh-body").removeClass(element.themeName);
    //     });
    //     $("#ipsh-body").removeClass("ipsh-button-default");
    //     $("#ipsh-body").removeClass("ipsh-button-dark");
    //     $("#ipsh-body").removeClass("ipsh-button-light");
    //     $("#ipsh-body").addClass(item.themeName);
    //     $("#ipsh-body").addClass(item.themeType);
    // }

    // setGrid(item) {
    //     this.gridTheme.forEach(element => {
    //         $("#ipsh-body").removeClass(element.themeName);
    //     });
    //     $("#ipsh-body").removeClass("ipsh-grid-default");
    //     $("#ipsh-body").removeClass("ipsh-grid-dark");
    //     $("#ipsh-body").removeClass("ipsh-grid-light");
    //     $("#ipsh-body").addClass(item.themeName);
    //     $("#ipsh-body").addClass(item.themeType);
    // }

    // setTab(item) {
    //     this.tabTheme.forEach(element => {
    //         $("#ipsh-body").removeClass(element.themeName);
    //     });
    //     $("#ipsh-body").removeClass("ipsh-tab-default");
    //     $("#ipsh-body").removeClass("ipsh-tab-dark");
    //     $("#ipsh-body").removeClass("ipsh-tab-light");
    //     $("#ipsh-body").addClass(item.themeName);
    // }

    logout() {
        this._authService.Logout().subscribe((data: any) => {
            if (data.code == "SUCCESS") {
                this.commonServiceProvider.ShowToasts('', '', data.message, 'Success');
                localStorage.removeItem("userDetails");
                localStorage.removeItem(this._app_config_service.getAppName() + "-" + "tokendetails");
                this.router.navigate(['./auth/login']);
            }

        }, error => {
        }, () => {
        });
    }

    save() {
        this.tempThemeConfigObj = JSON.parse(JSON.stringify(this.themeConfigObj));
        this.commonServiceProvider.SetToastConfig(this.toastPosition[this.themeConfigObj.toastPosition]);
        this.updateThemeConfig();

    }

    cancel() {
        this.themeConfigObj = JSON.parse(JSON.stringify(this.tempThemeConfigObj));
        //this.setThemeConfig();
    }
    toggleMenu() {
        if ($("body").hasClass("sidebar-collapse")) {
            $("body").removeClass("sidebar-collapse");
        } else {
            $("body").addClass("sidebar-collapse");
        }

    }

    open(lang) {

        console.log(lang);

        $("body").removeClass("rtl");
        $("body").removeClass("ltr");

        if (lang == "ar") {
            $("body").addClass("rtl");
            $(".ipsh-topbar").css("margin-right", "125px");
            $(".ipsh-topbar").css("margin-left", "353px");
            $(".content-header").css("margin-right", "125px");
            $(".content-header").css("margin-left", "353px");
            $(".content-wrapper").css("margin-right", "125px");
            $(".content-wrapper").css("margin-left", "353px");

            $(".ipsh-footer").css("margin-right", "125px");
            $(".ipsh-footer").css("margin-left", "353px");


            $(".rightsidebar").css("top", "0");
            $(".rightsidebar").css("left", "0");
            $(".sidebar").css("top", "0");
            $(".sidebar").css("right", "0");
            $(".sidebar").css("left", "auto");

             $(".rightsidebar").css("width", "350px");

        } else {
            $("body").addClass("ltr");
            $(".ipsh-topbar").css("margin-right", "353px");
            $(".ipsh-topbar").css("margin-left", "125px");
            $(".content-header").css("margin-right", "353px");
            $(".content-header").css("margin-left", "125px");
            $(".content-wrapper").css("margin-right", "353px");
            $(".content-wrapper").css("margin-left", "125px");

            $(".ipsh-footer").css("margin-right", "353px");
            $(".ipsh-footer").css("margin-left", "125px");

            $(".rightsidebar").css("width", "350px");
            $(".rightsidebar").css("top", "0");
            $(".rightsidebar").css("right", "0");
            $(".rightsidebar").css("left", "auto");
            $(".sidebar").css("top", "0");
            $(".sidebar").css("left", "0");


        }
        $(".sidebar").css("display", "block");
        $(".closemenu").css("display", "block");
        $(".openmenu").css("display", "none");
        $(".leftarrow").css("display", "none");


    }

    openRightSidebar() {
        if ($("body").hasClass("ltr")) {
            $(".rightsidebar").css("width", "350px");
            $(".content-wrapper").css("margin-right", "350px");
            $(".ipsh-topbar").css("margin-right", "353px");
            $(".ipsh-footer").css("margin-right", "353px");
            $(".content-header").css("margin-right", "353px");
            $(".leftarrow").css("display", "none");
        }
        else {
            // $(".ipsh-topbar").css("margin-right", "1px");
            //  margin-left: 0px;
            // margin-right: 125px;

            $(".rightsidebar").css("width", "350px");
            $(".content-wrapper").css("margin-left", "350px");
            $(".ipsh-topbar").css("margin-left", "353px");
            $(".ipsh-footer").css("margin-left", "353px");
            $(".content-header").css("margin-left", "353px");
            $(".leftarrow").css("display", "none");
        }
    }

    openmenu() {
        if ($("body").hasClass("ltr")) {

            $(".ipsh-topbar").css("margin-left", "125px");
            $(".ipsh-footer").css("margin-left", "125px");
            $(".content-header").css("margin-left", "125px");
            $(".content-wrapper").css("margin-left", "125px");
            $(".sidebar").css("display", "block");
        }
        else {

            $(".ipsh-topbar").css("margin-right", "125px");
            $(".ipsh-footer").css("margin-right", "125px");
            $(".content-header").css("margin-right", "125px");
            $(".content-wrapper").css("margin-right", "125px");
            $(".sidebar").css("display", "block");
        }
        $(".closemenu").css("display", "block");
        $(".openmenu").css("display", "none");
    }
    closemenu() {
        if ($("body").hasClass("ltr")) {

            $(".ipsh-topbar").css("margin-left", "1px");
            $(".ipsh-footer").css("margin-left", "1px");
            $(".content-header").css("margin-left", "1px");
            $(".content-wrapper").css("margin-left", "1px");
            $(".sidebar").css("display", "none");
        }
        else {

            $(".ipsh-topbar").css("margin-right", "1px");
            $(".ipsh-footer").css("margin-right", "1px");
            $(".content-header").css("margin-right", "1px");
            $(".content-wrapper").css("margin-right", "1px");
            $(".sidebar").css("display", "none");
        }
        $(".closemenu").css("display", "none");
        $(".openmenu").css("display", "block");
    }
}
