import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import 'rxjs/Rx';
import { HttpService } from 'src/app/shared/services/http.service';
import { AppConfigurationServiceProvider } from 'src/app/shared/services/app.configuration.service';
import { CommonServiceProvider } from 'src/app/shared/services/common.service';


@Injectable()
export class AuthService {
    constructor(private commonServiceProvider: CommonServiceProvider, private _httpService: HttpService, private _app_config_service: AppConfigurationServiceProvider) {

    }

    public LoginUser(loginUser: any): Observable<any> {
        return Observable.create((observer) => {
            this._httpService.login<any>(this._app_config_service.getApiService("login").toString(), loginUser)
                .subscribe((tokenData: any) => {
                    observer.next(tokenData);
                }, (error) => {
                    observer.error(error)
                },
                    () => {
                        observer.complete()
                    });
        });
    }

    public RefreshToken(refreshToken: any): Observable<any> {
      return Observable.create((observer) => {
          this._httpService.login<any>(this._app_config_service.getApiService("refreshToken").toString(), refreshToken)
              .subscribe((tokenData: any) => {
                  observer.next(tokenData);
              }, (error) => {
                  observer.error(error)
              },
                  () => {
                      observer.complete()
                  });
      });
  }

    public Logout(): Observable<any> {
        return Observable.create((observer) => {
            this._httpService.logout<any>(this._app_config_service.getApiService("logout").toString())
                .subscribe((tokenData: any) => {
                    observer.next(tokenData);
                }, (error) => {
                    this.commonServiceProvider.GoToErrorHandling(error);
                    observer.error(error)
                },
                    () => {
                        observer.complete()
                    });
        });
    }

    public GetThemeConfig(): Observable<any> {
        return Observable.create((observer) => {
            this._httpService.getAll<any>(this._app_config_service.getApiService("getThemeConfig").toString())
                .subscribe((tokenData: any) => {
                    observer.next(tokenData);
                }, (error) => {
                    this.commonServiceProvider.GoToErrorHandling(error);
                    observer.error(error)
                },
                    () => {
                        observer.complete()
                    });
        });
    }

    public SaveThemeConfig(data): Observable<any> {
        return Observable.create((observer) => {
            this._httpService.add<any>(this._app_config_service.getApiService("saveThemeConfig").toString(), data)
                .subscribe((tokenData: any) => {
                    observer.next(tokenData);
                }, (error) => {
                    this.commonServiceProvider.GoToErrorHandling(error);
                    observer.error(error)
                },
                    () => {
                        observer.complete()
                    });
        });
    }

    public UpdateThemeConfig(data): Observable<any> {
        return Observable.create((observer) => {
            this._httpService.update<any>(this._app_config_service.getApiService("updateThemeConfig").toString(), data)
                .subscribe((tokenData: any) => {
                    observer.next(tokenData);
                }, (error) => {
                    this.commonServiceProvider.GoToErrorHandling(error);
                    observer.error(error)
                },
                    () => {
                        observer.complete()
                    });
        });
    }





}
