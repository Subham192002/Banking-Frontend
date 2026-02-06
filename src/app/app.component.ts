import { Component, ChangeDetectorRef } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { CommonServiceProvider } from './shared/services/common.service';
import { HttpClient } from '@angular/common/http';
import { AppConfigurationServiceProvider } from './shared/services/app.configuration.service';
import { Subscription } from 'rxjs';
import { NavigationStart, Router } from '@angular/router';

export let browserRefresh = false;
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'iPSH';
  loading: boolean;
  subscription: Subscription;
  // constructor(private httpClient: HttpClient,public translate: TranslateService,public commonService:CommonServiceProvider,private cdr: ChangeDetectorRef) {
    constructor(private httpClient: HttpClient,public translate: TranslateService,public commonService:CommonServiceProvider,
          private _app_config_service: AppConfigurationServiceProvider,private cdr: ChangeDetectorRef,private router: Router) {

            this.commonService.isLoading.subscribe((v) => {
     // console.log(v);
      this.loading = v;
      this.subscription = router.events.subscribe((event) => {
        if (event instanceof NavigationStart) {
          browserRefresh = !router.navigated;
        }
    });
    });
    this.translate.onLangChange.subscribe(data=>{
      // localStorage.setItem('currentLanguage', data.lang);
      localStorage.setItem(this._app_config_service.getAppName() + "-" + 'currentLanguage', data.lang);
    })
    translate.addLangs(['en', 'ar']);
    translate.setDefaultLang('en');

    const browserLang = translate.getBrowserLang();
    translate.use(browserLang.match(/en|ar/) ? browserLang : 'en');
    this.setMapperData();
  }
  ngAfterViewChecked(){
    //your code to update the model
    this.cdr.detectChanges();
 }

 setMapperData(){
  this.httpClient.get("assets/mapprop.json").subscribe(data =>{
   // console.log(data);
    this.commonService.setMapperJsonData(data);
  })
}
}
