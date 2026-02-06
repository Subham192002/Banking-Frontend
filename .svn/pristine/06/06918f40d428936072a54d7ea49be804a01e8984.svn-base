import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { AppConfigurationServiceProvider } from 'src/app/shared/services/app.configuration.service';
import { CommonServiceProvider } from 'src/app/shared/services/common.service';
import { HttpService } from 'src/app/shared/services/http.service';

@Injectable({
  providedIn: 'root'
})
export class SamaCollateralService {

  constructor(private commonServiceProvider: CommonServiceProvider, private _httpService: HttpService, private _app_config_service: AppConfigurationServiceProvider) { }

  public CreateSAMACollateral(samaCollateralCreateObj: any): Observable<any> {
    return Observable.create((observer) => {
      this._httpService.add<any>(this._app_config_service.getApiService("createSAMACollateralTable").toString(), samaCollateralCreateObj)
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

  public UpdateSAMACollateral(samaCollateralCreateObj: any): Observable<any> {
    return Observable.create((observer) => {
      this._httpService.add<any>(this._app_config_service.getApiService("updateSAMACollateralTable").toString(), samaCollateralCreateObj)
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

  public getSAMACollateralById(bankidId: any, productId: any, valueDate: any, timeStamp: any): Observable<any> {
    return Observable.create((observer) => {
      // tslint:disable-next-line: max-line-length
      this._httpService
        .getByCompositeId<any>(
          this._app_config_service.getApiService("getSAMACollateralById").toString() + "/" + bankidId +"/"+productId +"/"+valueDate +"/"+timeStamp)
        .subscribe(
          (tokenData: any) => {
            observer.next(tokenData);
          },
          (error) => {
            observer.error(error);
          },
          () => {
            observer.complete();
          }
        );
    });
  }

  public verifySAMACollateral(obj: any): Observable<any> {
    return Observable.create((observer) => {
      this._httpService
        .verify<any>(
          this._app_config_service.getApiService("verifySAMACollateralTable").toString(),
          obj
        )
        .subscribe(
          (tokenData: any) => {
            observer.next(tokenData);
          },
          (error) => {
            observer.error(error);
          },
          () => {
            observer.complete();
          }
        );
    });
  }

  public deleteSAMACollateral(obj: any): Observable<any> {
    return Observable.create((observer) => {
      this._httpService
        .update<any>(
          this._app_config_service.getApiService("deleteSAMACollateralTable").toString(),
          obj
        )
        .subscribe(
          (tokenData: any) => {
            observer.next(tokenData);
          },
          (error) => {
            observer.error(error);
          },
          () => {
            observer.complete();
          }
        );
    });
  }

  public getProductIds(): Observable<any> {
    return Observable.create((observer) => {
      this._httpService
        .getAll<any>(
          this._app_config_service
            .getApiService("getProductIds")
            .toString()
        )
        .subscribe(
          (tokenData: any) => {
            observer.next(tokenData);
          },
          (error) => {
            observer.error(error);
          },
          () => {
            observer.complete();
          }
        );
    });
  }


}
