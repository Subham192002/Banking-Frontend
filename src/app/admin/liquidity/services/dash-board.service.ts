import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { HttpService } from 'src/app/shared/services/http.service';
import { CommonServiceProvider } from 'src/app/shared/services/common.service';
import { AppConfigurationServiceProvider } from "src/app/shared/services/app.configuration.service";

@Injectable({
    providedIn: 'root'
  })
  export class DashBoardService {
 
  constructor(private _httpService: HttpService, private commonServiceProvider: CommonServiceProvider, private _app_config_service: AppConfigurationServiceProvider) {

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

    public getChartData():Observable<any>{
      return Observable.create((observer) => {
  
        this._httpService.getAll<any>(this._app_config_service.getApiService("getLiquidityChartData").toString())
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

    public getDashBoardData():Observable<any>{
      return Observable.create((observer) => {
  
        this._httpService.getAll<any>(this._app_config_service.getApiService("getDashBoardData").toString())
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