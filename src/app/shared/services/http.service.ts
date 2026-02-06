import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpParams, HttpHeaders, HttpResponse } from '@angular/common/http';
import 'rxjs/Rx';
import { AppConfigurationServiceProvider } from './app.configuration.service';

@Injectable()
export class HttpService {
    constructor(private http: HttpClient, private _app_config_service: AppConfigurationServiceProvider) {

    }
    public login<T>(url: string, params?: any): Observable<T> {
        return this.http.post<T>(this._app_config_service.getRemoteServiceBaseUrl() + url, params);
    }

    public add<T>(url: string, params?: any): Observable<T> {
        return this.http.post<T>(this._app_config_service.getRemoteServiceBaseUrl() + url, JSON.stringify(params));
    }
    public print<T>(url: string, params?: any): Observable<T> {

        var headers = new HttpHeaders();
        headers = headers.set('Content-Type', 'application/octet-stream; charset=utf-8');
        return this.http.post<T>(this._app_config_service.getRemoteServiceBaseUrl() + url, JSON.stringify(params), { headers });
    }
    public getPdfDocument(url: string): Observable<any> {
        let headers = new HttpHeaders({ 'Content-Type': 'application/JSON' });
        return this.http.get(this._app_config_service.getRemoteServiceBaseUrl() + url,
            { headers: headers, responseType: 'blob' as 'json', observe: 'response' as 'body' }
        );
    }
    public uploadFile(path: string, fileList) :Observable<any>{

        if (fileList.length > 0) {
            let file: File = fileList[0];
            let formData: FormData = new FormData();
            formData.append('file', file, file.name);
            let headers = new HttpHeaders();
            return this.http.post(this._app_config_service.getRemoteServiceBaseUrl()+path, formData);

        }
    }
    public update<T>(url: string, itemToUpdate: any): Observable<T> {
        return this.http.put<T>(this._app_config_service.getRemoteServiceBaseUrl() + url, JSON.stringify(itemToUpdate));
    }

    public delete<T>(url: string, id: any): Observable<T> {
        return this.http.delete<T>(this._app_config_service.getRemoteServiceBaseUrl() + url + id);
    }
    
    public getAll<T>(url: string): Observable<T> {
        return this.http.get<T>(this._app_config_service.getRemoteServiceBaseUrl() + url);
    }

    public get<T>(url: string, id: any): Observable<T> {
        return this.http.get<T>(this._app_config_service.getRemoteServiceBaseUrl() + url + id);
    }

    public getAllTemp<T>(url: string): Observable<T> {
        return this.http.get<T>("http://localhost:8805/" + url);
    }

    public verifyById<T>(url: string, id1: any): Observable<T> {
      return this.http.post<T>(this._app_config_service.getRemoteServiceBaseUrl() + url + id1, JSON.stringify("{}"));
  }

    public getByParam<T>(url: string, params: any): Observable<T> {
        return this.http.get<T>(this._app_config_service.getRemoteServiceBaseUrl() + url + JSON.stringify(params));
    }

    public search<T>(url: string, params: any): Observable<T> {
        return this.http.get<T>(this._app_config_service.getRemoteServiceBaseUrl() + url + JSON.stringify(params));
    }

    public getByCompositeId<T>(url: string): Observable<T> {
        return this.http.get<T>(this._app_config_service.getRemoteServiceBaseUrl() + url);
    }

    public deleteByCompositeId<T>(url: string, id1: any, id2: any): Observable<T> {
        return this.http.delete<T>(this._app_config_service.getRemoteServiceBaseUrl() + url + id1 + '/' + id2);
    }

    public verify<T>(url: string, params?: any): Observable<T> {
        return this.http.post<T>(this._app_config_service.getRemoteServiceBaseUrl() + url, JSON.stringify(params));
    }
    public draftVrify<T>(url: string, id: any): Observable<T> {
        return this.http.get<T>(this._app_config_service.getRemoteServiceBaseUrl() + url + '?bic=' + id);
    }

    public deleteBYBody<T>(url: string, params: any): Observable<T> {
        return this.http.post<T>(this._app_config_service.getRemoteServiceBaseUrl() + url, JSON.stringify(params));
    }

    public doReport<T>(url: string,params : any): Observable<T> {
      return this.http.get<T>(this._app_config_service.getRemoteServiceBaseUrl() + url  +"?dateRange=" +params);
  }

    public logout<T>(url: string): Observable<T> {

        return this.http.delete<T>(this._app_config_service.getRemoteServiceBaseUrl() + url);
    }
    public getLocal<T>(url: string): Observable<T> {
        return this.http.get<T>("http://localhost:4201/" + url);
    }

    public getdownLoadXml(url: string): Observable<any> {
        let headers = new HttpHeaders({ 'Content-Type': 'application/xml' });
        return this.http.get(this._app_config_service.getRemoteServiceBaseUrl() + url,
            { headers: headers, responseType: 'blob' as 'json', observe: 'response' as 'body' }
        );
    }
    public excelUpload<T>(url: string, params: any,param2:any): Observable<T> {
       const formData: FormData = new FormData();
       formData.append('ExcelSheet', params,params.name);
       formData.append('mappedList',param2);
        return this.http.post<T>(this._app_config_service.getRemoteServiceBaseUrl() + url, formData);
    }

    public download<T>(url: string): Observable<HttpResponse<ArrayBuffer>> {
      return this.http.get<ArrayBuffer>(this._app_config_service.getRemoteServiceBaseUrl() + url,{responseType:"blob" as "json",observe:"response"});
  }

  public getById2<T>(url: string, id1: any, id2: any, id3: any): Observable<T> {
    return this.http.get<T>(this._app_config_service.getRemoteServiceBaseUrl() + url + id1 + '/' + id2 + '/' + id3);

  }
}
