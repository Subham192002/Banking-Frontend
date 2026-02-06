import { Injectable } from '@angular/core';
import { HttpService } from 'src/app/shared/services/http.service';
import { AppConfigurationServiceProvider } from 'src/app/shared/services/app.configuration.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserLogService {

  // tslint:disable-next-line: variable-name
  constructor(private _httpService: HttpService, private _app_config_service: AppConfigurationServiceProvider) { }

  public excelDownload(searchObj: any): Observable<any> {
    return Observable.create((observer) => {
       this._httpService.add<any>(this._app_config_service.getApiService("securityUserLogExcelDownload").toString(), searchObj)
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
  public pdfDownload(searchObj: any): Observable<any> {
    return Observable.create((observer) => {
       this._httpService.add<any>(this._app_config_service.getApiService("securityUserLogPdfDownload").toString(), searchObj)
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
