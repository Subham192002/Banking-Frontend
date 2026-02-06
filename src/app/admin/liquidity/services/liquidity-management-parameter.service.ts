import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpService } from 'src/app/shared/services/http.service';
import { AppConfigurationServiceProvider } from 'src/app/shared/services/app.configuration.service';
import { LiquidityMangPara } from '../model/liquidity-management-parameter.model';
import { LiquidityMangParaPK } from '../model/liquidity-management-parameter-pk.model';

@Injectable({
  providedIn: 'root'
})
export class LiquidityManagementParameterService {

  constructor(private _httpService: HttpService,private _app_config_service: AppConfigurationServiceProvider) { }

  public getServiceIds(){
    return Observable.create((observer) => {
      this._httpService.getAll<any>(this._app_config_service.getApiService("getLmpServiceIds").toString())
        .subscribe((tokenData: any) => {
          observer.next(tokenData);
        }, (error) => {
          observer.error(error)
        }, () => {
          observer.complete()
        });
    });
  }

  public create(dataObj: any): Observable<any> {
    return Observable.create((observer) => {
      this._httpService.add<any>(this._app_config_service.getApiService("liqdtyMangParam").toString(), dataObj)
        .subscribe((tokenData: any) => {
          observer.next(tokenData);
        }, (error) => {
          observer.error(error)
        }, () => {
          observer.complete()
        });
    });
  }

  public getData(dataObjPk: LiquidityMangParaPK): Observable<any> {
    return Observable.create((observer) => {
      this._httpService.getAll<any>(this._app_config_service.getApiService("getLmpData").toString() + "/" + dataObjPk.bankId
        + "/" + dataObjPk.productType + "/" + dataObjPk.currencyCode).subscribe((tokenData: any) => {
          observer.next(tokenData);
        }, (error) => {
          observer.error(error)
        }, () => {
          observer.complete()
        });
    });
  }

  public update(dataObj: LiquidityMangPara): Observable<any> {
    return Observable.create((observer) => {
      this._httpService.update<any>(this._app_config_service.getApiService("liqdtyMangParam").toString(), dataObj)
        .subscribe((tokenData: any) => {
          observer.next(tokenData);
        }, (error) => {
          observer.error(error)
        }, () => {
          observer.complete()
        });
    });
  }

  public verify(dataObjPk: LiquidityMangParaPK): Observable<any> {
    return Observable.create((observer) => {
      this._httpService.verify<any>(this._app_config_service.getApiService("verifyLiqdtyMangParam").toString(), dataObjPk)
        .subscribe((tokenData: any) => {
          observer.next(tokenData);
        }, (error) => {
          observer.error(error)
        }, () => {
          observer.complete()
        });
    });
  }

  public delete(dataObjPk: any): Observable<any> {
    return Observable.create((observer) => {
      this._httpService.update<any>(this._app_config_service.getApiService("deleteLiqdtyMangParam").toString(), dataObjPk)
        .subscribe((tokenData: any) => {
          observer.next(tokenData);
        }, (error) => {
          observer.error(error)
        }, () => {
          observer.complete()
        });
    });
  }
}
