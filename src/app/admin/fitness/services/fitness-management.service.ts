import { Injectable } from "@angular/core";
import { Observable } from "rxjs";

import { AppConfigurationServiceProvider } from "src/app/shared/services/app.configuration.service";
import { CommonServiceProvider } from "src/app/shared/services/common.service";
import { HttpService } from "src/app/shared/services/http.service";

@Injectable({
  providedIn: 'root'
})
export class FitnessManagementService {

  constructor(
    private commonServiceProvider: CommonServiceProvider,
    private _httpService: HttpService,
    private _app_config_service: AppConfigurationServiceProvider
  ) {}

  public createFitness(Fitness: any): Observable<any> {
    return Observable.create((observer) => {
      this._httpService
        .add<any>(
          this._app_config_service
            .getApiService("createFitness")
            .toString(),
          Fitness
        )
        .subscribe(
          (response: any) => {
            observer.next(response);
          },
          (error) => {
            this.commonServiceProvider.GoToErrorHandling(error);
            observer.error(error);
          },
          () => {
            observer.complete();
          }
        );
    });
  }
  public getMembershipTypes(): Observable<any> {
    return Observable.create((observer) => {
      this._httpService
        .getAll<any>(
          this._app_config_service
            .getApiService("getMembershipTypes")
            .toString()
        )
        .subscribe(
          (response: any) => {
            observer.next(response);
          },
          (error) => {
            this.commonServiceProvider.GoToErrorHandling(error);
            observer.error(error);
          },
          () => {
            observer.complete();
          }
        );
    });
  }

  public updateFitness(Fitness: any): Observable<any> {
    return Observable.create((observer) => {
      this._httpService
        .update<any>(
          this._app_config_service
            .getApiService("updateFitness")
            .toString(),
            Fitness
        )
        .subscribe(
          (response: any) => {
            observer.next(response);
          },
          (error) => {
            this.commonServiceProvider.GoToErrorHandling(error);
            observer.error(error);
          },
          () => {
            observer.complete();
          }
        );
    });
  }

  public getById(
    memberId: number,
    gymId: number,
  ): Observable<any> {
    return Observable.create((observer) => {
      this._httpService
        .getByCompositeId<any>(
          this._app_config_service.getApiService("getFitness").toString() +
            `/${memberId}/${gymId}`
        )
        .subscribe(
          (response: any) => {
            observer.next(response);
          },
          (error) => {
            this.commonServiceProvider.GoToErrorHandling(error);
            observer.error(error);
          },
          () => {
            observer.complete();
          }
        );
    });
  }

  public deleteFitness(Fitness: any): Observable<any> {
    return Observable.create((observer) => {
      this._httpService
        .update<any>(
          this._app_config_service
            .getApiService("deleteFitness")
            .toString(),
          Fitness
        )
        .subscribe(
          (response: any) => {
            observer.next(response);
          },
          (error) => {
            this.commonServiceProvider.GoToErrorHandling(error);
            observer.error(error);
          },
          () => {
            observer.complete();
          }
        );
    });
  }

  public verifyFitness(Fitness: any): Observable<any> {
    return Observable.create((observer) => {
      this._httpService
        .verify<any>(
          this._app_config_service
            .getApiService("verifyFitness")
            .toString(),
          Fitness
        )
        .subscribe(
          (response: any) => {
            observer.next(response);
          },
          (error) => {
            this.commonServiceProvider.GoToErrorHandling(error);
            observer.error(error);
          },
          () => {
            observer.complete();
          }
        );
    });
  }


}
