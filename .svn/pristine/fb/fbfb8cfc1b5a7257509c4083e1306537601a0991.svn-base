import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import 'rxjs/Rx';
//entities
import { HttpService } from 'src/app/shared/services/http.service';
import { AppConfigurationServiceProvider } from 'src/app/shared/services/app.configuration.service';
import { CommonServiceProvider } from 'src/app/shared/services/common.service';


@Injectable()
export class UserService {
    constructor(private commonServiceProvider: CommonServiceProvider,private _httpService: HttpService, private _app_config_service: AppConfigurationServiceProvider) {

    }
    // public GetUser(): Observable<any> {
    //    // let actionUrl = CONFIGURATION.baseUrls.server + CONFIGURATION.baseUrls.apiUrl + 'User/GetAuditorForCities';
    //     let actionUrl = "http://123.63.226.146:7044/api/info2";
    //     return this._httpService.getAll(actionUrl);
    // }
    public GetUsers(): Observable<any> {
        return Observable.create((observer) => {
            this._httpService.getAll<any>(this._app_config_service.getApiService("getUsers").toString())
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
    public GetUser(id: any): Observable<any> {
        return Observable.create((observer) => {
            this._httpService.get<any>(this._app_config_service.getApiService("getUser").toString(), id)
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
    public CreateUser(userObj: any): Observable<any> {
        return Observable.create((observer) => {
            this._httpService.add<any>(this._app_config_service.getApiService("createUser").toString(), userObj)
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

    public getGroupIdDropDown(): Observable<any> {
      return Observable.create((observer) => {
        this._httpService.getAll<any>(this._app_config_service.getApiService("getGroupIdList").toString())
          .subscribe((tokenData: any) => {
            observer.next(tokenData);
          }, (error) => {
            observer.error(error);
          },
            () => {
              observer.complete();
            });
      });
    }

    public verifyUser(userId: any): Observable<any> {
      return Observable.create((observer) => {
        this._httpService.verify<any>(this._app_config_service.getApiService("verifyUser").toString(), userId)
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

    public UpdateUser(userObj: any): Observable<any> {
        return Observable.create((observer) => {
            this._httpService.update<any>(this._app_config_service.getApiService("updateUser").toString(), userObj)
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

    public DeleteUser(userId: any): Observable<any> {
        return Observable.create((observer) => {
            this._httpService.delete<any>(this._app_config_service.getApiService("deleteUserUser").toString(), userId)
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

    public GetIndividualSoapServicesForMapTool(data): Observable<any> {
        return Observable.create((observer) => {
            this._httpService.getAll<any>(this._app_config_service.getApiService("soapServicesForMapTool").toString() + data)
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

    public GetWsdlParcersForMapTool(): Observable<any> {
        return Observable.create((observer) => {
            this._httpService.getAll<any>(this._app_config_service.getApiService("wsdlServicesForMapTool").toString())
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

    public GetIndividualWsdlParcersForMapTool(data): Observable<any> {
        return Observable.create((observer) => {
            this._httpService.getAll<any>(this._app_config_service.getApiService("wsdlIndividualServicesForMapTool").toString() + data)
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

    public SaveMapToolMappings(data): Observable<any> {
        return Observable.create((observer) => {
            this._httpService.add<any>(this._app_config_service.getApiService("saveMapToolMappings").toString() , data)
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
    public GetAuditLogDetail(data): Observable<any> {
        return Observable.create((observer) => {
            this._httpService.add<any>(this._app_config_service.getApiService("getAuditLogDetail").toString() , data)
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
