import { Injectable } from '@angular/core';
import { HttpService } from 'src/app/shared/services/http.service';
import { AppConfigurationServiceProvider } from 'src/app/shared/services/app.configuration.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SecurityGroupService {

  constructor(private _httpService: HttpService,private _app_config_service: AppConfigurationServiceProvider) { }


public GetUser(id:any): Observable<any> {
return Observable.create((observer) => {
   this._httpService.get<any>(this._app_config_service.getApiService("getSecurityUser").toString(),id)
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


 public updateGroup(groupObj1: any): Observable<any> {
    return Observable.create((observer) => {
       this._httpService.update<any>(this._app_config_service.getApiService("updateSecurityGroup").toString(), groupObj1)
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

public deleteGroup(groupObj: any): Observable<any> {
 console.log(groupObj);
return Observable.create((observer) => {
   this._httpService.update<any>(this._app_config_service.getApiService("deleteSecurityGroupConfirm").toString(), groupObj)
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

public verifySecurityGroup(groupObj2: any): Observable<any> {
  console.log(groupObj2);
return Observable.create((observer) => {
  this._httpService.update<any>(this._app_config_service.getApiService("verifySecurityGroup").toString(), groupObj2)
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

public reActivateGroup(groupObj: any): Observable<any> {
return Observable.create((observer) => {
 this._httpService.update<any>(this._app_config_service.getApiService("reActivateSecurityGroup").toString(), groupObj)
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

public getUpdateDataById(tempObj: any): Observable<any> {
  return Observable.create((observer) => {
    // tslint:disable-next-line: max-line-length
    this._httpService.getByCompositeId<any>(this._app_config_service.getApiService("getSecurityGroupUpdateDataById").toString() + '/' + tempObj)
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

}
