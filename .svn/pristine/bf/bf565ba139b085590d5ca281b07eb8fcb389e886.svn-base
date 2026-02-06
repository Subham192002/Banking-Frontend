import { HttpInterceptor, HttpHandler, HttpRequest, HttpEvent } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
import { CommonServiceProvider } from '../shared/services/common.service';
import { finalize } from 'rxjs/operators';
import { AppConfigurationServiceProvider } from "../shared/services/app.configuration.service";

declare var $: any;
@Injectable()
export class CustomInterceptor implements HttpInterceptor {
  tokenDetails: any = {};
  time: any;
  constructor(private router: Router, public commonService: CommonServiceProvider,private _app_config_service: AppConfigurationServiceProvider) { }
  i
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
      this.commonService.show();
      // Get the auth token from the service.
      let newURL = req.url.replace(/^[a-z]{4,5}\:\/{2}[a-z]{1,}\:[0-9]{1,4}.(.*)/, '$1');
      //this.tokenDetails = JSON.parse(localStorage.getItem(this._app_config_service.getAppName() + "-" +"tokendetails"));
      this.tokenDetails = this.commonService.getUserDetailsWithToken();
      // console.log(this.tokenDetails);
      // if (newURL == "auth-service/oauth/token") {
      if(req.url.indexOf("psh-identity-service/oauth/token") !== -1 && req.url.indexOf("psh-identity-service/oauth/token/refresh") === -1){
        req = req.clone({ headers: req.headers.set('Content-Type', 'application/json') });
      }
      else {
          if (this.tokenDetails != null) {
              req = req.clone({ headers: req.headers.set('Authorization', 'Bearer ' + this.tokenDetails.access_token) });
              req = req.clone({ headers: req.headers.set('Content-Type', 'application/json') });
          } else {
              this.router.navigate(['./auth/login']);
          }

      }
      var currentLanguage = localStorage.getItem(this._app_config_service.getAppName() + "-" +"currentLanguage");
      if (currentLanguage) {
          req = req.clone({ headers: req.headers.set('Accept-Language', localStorage.getItem(this._app_config_service.getAppName() + "-" + "currentLanguage")) });
      }
      req = req.clone({ headers: req.headers.set('Accept', 'application/json') });
      if (req.url.indexOf("data-load") !== -1) {
          req = req.clone({ headers: req.headers.delete('Content-Type') });
          return next.handle(req);
      }
      if (req.url.indexOf("webService/file") !== -1) {
          req = req.clone({ headers: req.headers.delete('Content-Type') });
          return next.handle(req);
      }
      return next.handle(req).pipe(
          finalize(() => this.commonService.hide())
      );
  }
}
