import { Component, OnInit, Input } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import { AppConfigurationServiceProvider } from 'src/app/shared/services/app.configuration.service';
import { CommonServiceProvider } from 'src/app/shared/services/common.service';
declare var jQuery: any;

declare var $: any;
@Component({
    selector: 'app-tab',
    templateUrl: './tab.component.html',
    styleUrls: ['./tab.component.css']
})
export class CommonTabComponent implements OnInit {
    status: boolean = false;
    @Input() data: any;
    menuObj: any = [];
    menuArray = [];
    currentUserDetail: any;
    currentTabbedMenu: any = [];
    tempCurrentTabbedMenu: any = [];
    constructor(private commonService: CommonServiceProvider, private router: Router, private _app_config_service: AppConfigurationServiceProvider) {

    }

    ngOnInit() {

        //  localStorage.setItem(this._app_config_service.getAppName() + "-" + 'currentLanguage', data.lang);
        let language = localStorage.getItem(this._app_config_service.getAppName() + "-" + "currentLanguage");
        let localTabs = this.commonService.getTabDetails();
        setTimeout(() => {
            let flag = false;
            //  this.currentUserDetail = JSON.parse(localStorage.getItem("userDetails"));
            this.tempCurrentTabbedMenu = JSON.parse(JSON.stringify(localTabs));
            this.currentTabbedMenu = JSON.parse(JSON.stringify(localTabs));

            // this.tempCurrentTabbedMenu = JSON.parse(localStorage.getItem(this._app_config_service.getAppName() + "-" + "tabbedMenus"));
           //  this.currentTabbedMenu = JSON.parse(localStorage.getItem(this._app_config_service.getAppName() + "-" + "tabbedMenus"));

            if (this.currentTabbedMenu != null) {
                for (let index = 0; index < this.currentTabbedMenu.length; index++) {
                    this.currentTabbedMenu[index].isPinned = true;
                    // if (this.currentTabbedMenu[index].url.indexOf(this.data.url) !== -1 ) {
                    if (this.currentTabbedMenu[index].url == this.data.url) {
                        this.currentTabbedMenu[index].isActive = true;
                        flag = true;
                        break;
                    } else {
                        flag = false;
                    }
                }
                this.currentTabbedMenu.forEach((tabeedMenu, index) => {
                    tabeedMenu.isPinned = true;
                });
            }
            if (flag) {
                this.menuArray = [];
            } else {
                this.menuArray.push(this.data);

                // if (!jQuery.isEmptyObject(this.data)) {
                //     this.menuArray.push(this.data);
                // }
            }
        }, 500);



        //  this.open(language);
    }
    ngAfterViewInit() {
        let left = $(".ipsh-topbar").css("marginLeft");
        let right = $(".ipsh-topbar").css("marginRight")
        $(".content-header").css("marginLeft", left);
        $(".content-header").css("marginRight", right)
    }
    getMenuList() {
        this.commonService.GetScreenList().subscribe((item: any) => {
            this.menuObj = item;
        }, error => {
        }, () => {
        });
    }
    goTo(url) {
        this.router.navigate(['.' + url]);
    }
    pinToTab(item) {
        if (!item.isPinned) {
            if (this.tempCurrentTabbedMenu == null) {
                this.commonService.setTabDetails([{ pageName: item.pageName, url: item.url }]);
                //  localStorage.setItem(this._app_config_service.getAppName() + "-" + "tabbedMenus", JSON.stringify([{ pageName: item.pageName, url: item.url }]));
            } else {
                this.tempCurrentTabbedMenu.push({ pageName: item.pageName, url: item.url })
                this.commonService.setTabDetails(this.tempCurrentTabbedMenu);
                //  localStorage.setItem(this._app_config_service.getAppName() + "-" + "tabbedMenus", JSON.stringify(this.tempCurrentTabbedMenu));
            }
        } else {
          //  this.tempCurrentTabbedMenu = this.commonService.getTabDetails();

           // setTimeout(() => {
                if (this.tempCurrentTabbedMenu.length > 0) {
                    this.tempCurrentTabbedMenu.forEach(element => {
                        if (element.url == item.url) {
                            this.tempCurrentTabbedMenu = this.tempCurrentTabbedMenu.filter(obj => obj !== element);
                        }
                    });
                    this.commonService.setTabDetails(this.tempCurrentTabbedMenu);
                    // localStorage.setItem(this._app_config_service.getAppName() + "-" + "tabbedMenus", JSON.stringify(this.tempCurrentTabbedMenu));
                } else {
                    localStorage.removeItem(this._app_config_service.getAppName() + "-" + "tabbedMenus");
                }
            //}, 500);

        }

        item.isPinned = !item.isPinned;
    }

    open(lang) {

        console.log(lang);


        if (lang == "ar") {

            $(".content-header").css("margin-left", "353px");
            $(".content-header").css("margin-right", "125px");

        } else {


            $(".content-header").css("margin-right", "353px");
            $(".content-header").css("margin-left", "125px");



        }


    }
}