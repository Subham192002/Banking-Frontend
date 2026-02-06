import { Injectable } from '@angular/core';
import { HttpService } from 'src/app/shared/services/http.service';
import { AppConfigurationServiceProvider } from 'src/app/shared/services/app.configuration.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SecurityPermissionService {

  constructor(private _httpService: HttpService,private _app_config_service: AppConfigurationServiceProvider) { }

  public GetGroupSelectList(): Observable<any> {
    return Observable.create((observer) => {
       this._httpService.add<any>(this._app_config_service.getApiService("getSecurityPermissionGroupList").toString())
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

public GetTableData(dataString): Observable<any> {
  return Observable.create((observer) => {
     this._httpService.add<any>(this._app_config_service.getApiService("getSecurityPermissionTable").toString(),dataString)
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
public SaveGroupPermission(reqObj): Observable<any> {
    return Observable.create((observer) => {
       this._httpService.add<any>(this._app_config_service.getApiService("saveSecurityPermission").toString(),reqObj)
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

public AddGroup(groupCre): Observable<any> {
    return Observable.create((observer) => {
       this._httpService.add<any>(this._app_config_service.getApiService("addNewSecurityPermissionGroup").toString(),groupCre)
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
