import { Injectable } from "@angular/core";
import { Observable } from "rxjs";

import { AppConfigurationServiceProvider } from "src/app/shared/services/app.configuration.service";
import { CommonServiceProvider } from "src/app/shared/services/common.service";
import { HttpService } from "src/app/shared/services/http.service";

@Injectable({
  providedIn: "root",
})
export class PaymentManagementService {
  constructor(
    private commonServiceProvider: CommonServiceProvider,
    private _httpService: HttpService,
    private _app_config_service: AppConfigurationServiceProvider
  ) { }

  // public getServiceIds(){
  //   return Observable.create((observer) => {
  //     this._httpService.getAll<any>(this._app_config_service.getApiService("getLmpServiceIds").toString())
  //       .subscribe((tokenData: any) => {
  //         observer.next(tokenData);
  //       }, (error) => {
  //         observer.error(error)
  //       }, () => {
  //         observer.complete()
  //       });
  //   });
  // }

  // Create a new transaction
  public createTransaction(transaction: any): Observable<any> {
    return Observable.create((observer) => {
      this._httpService
        .add<any>(
          this._app_config_service
            .getApiService("createTransaction")
            .toString(),
          transaction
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

  // Update an existing transaction
  public updateTransaction(transaction: any): Observable<any> {
    return Observable.create((observer) => {
      this._httpService
        .update<any>(
          this._app_config_service
            .getApiService("updateTransaction")
            .toString(),
          transaction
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

  // Get transaction by transactionId, customerId, and accountId
  public getTransaction(
    transactionId: string,
    customerId: string,
    accountId: string
  ): Observable<any> {
    return Observable.create((observer) => {
      this._httpService
        .getByCompositeId<any>(
          this._app_config_service.getApiService("getTransaction").toString() +
          `/${transactionId}/${customerId}/${accountId}`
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

  // Verify transaction (e.g., validation)
  public verifyTransaction(transaction: any): Observable<any> {
    return Observable.create((observer) => {
      this._httpService
        .verify<any>(
          this._app_config_service
            .getApiService("verifyTransaction")
            .toString(),
          transaction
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

  // Delete a transaction
  public deleteTransaction(transaction: any): Observable<any> {
    return Observable.create((observer) => {
      this._httpService
        .update<any>(
          this._app_config_service
            .getApiService("deleteTransaction")
            .toString(),
          transaction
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

  // Get transaction types
  public getTransactionTypes(): Observable<any> {
    return Observable.create((observer) => {
      this._httpService
        .getAll<any>(
          this._app_config_service
            .getApiService("getTransactionTypes")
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

  // Get payment methods
  public getPaymentMethods(): Observable<any> {
    return Observable.create((observer) => {
      this._httpService
        .getAll<any>(
          this._app_config_service.getApiService("getPaymentMethods").toString()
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