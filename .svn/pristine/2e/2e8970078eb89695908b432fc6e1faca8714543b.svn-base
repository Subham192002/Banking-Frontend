import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AppConfigurationServiceProvider } from 'src/app/shared/services/app.configuration.service';
import { HttpService } from 'src/app/shared/services/http.service';

@Injectable({
  providedIn: 'root'
})
export class SamaLiquidityReportService {

  constructor(    private _httpService: HttpService,
    private _app_config_service: AppConfigurationServiceProvider) { }

  public downloadFile(id:any): Observable<any> {
    return Observable.create((observer) => {
      // tslint:disable-next-line: max-line-length
      this._httpService.download<any>(this._app_config_service.getApiService("samaLiquidityReportDownloadById").toString() + "/" + id)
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


  public generateReport(dateRange : any): Observable<any> {
    return Observable.create((observer) => {
      
      this._httpService.doReport<any>(this._app_config_service.getApiService("generateSamaLiquidityReport").toString(),dateRange)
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
