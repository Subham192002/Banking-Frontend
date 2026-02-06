import { Injectable, Inject } from '@angular/core';
import {
  CanActivate, Router,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  CanActivateChild,
  NavigationExtras,
  CanLoad, Route
} from '@angular/router';
import { Location } from '@angular/common';
import { CommonServiceProvider } from './common.service';
import { AppConfigurationServiceProvider } from './app.configuration.service';


/**
 * Guard, checks access token availability and allows or disallows access to page,
 * and redirects out
 *
 * usage: { path: 'test', component: TestComponent, canActivate: [ AuthGuard ] }
 *
 * @export
 */
@Injectable()
export class AuthGuard implements CanActivate, CanActivateChild, CanLoad {
  constructor(private commonService: CommonServiceProvider, private _app_config_service: AppConfigurationServiceProvider,
    private _location: Location,
    private router: Router) { }



  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    let url: string = state.url;
    let access = this.checkAccess(url, route);
    // console.log(access);
    return access;
    //return true;
  }

  canActivateChild(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    return this.canActivate(route, state);
    //return true;
  }

  canLoad(route: Route): boolean {
    let url = `/${route.path}`;

    return this.checkAccess(url);
  }

  checkAccess(url: string, route?: ActivatedRouteSnapshot): boolean {
    let menuData = this.commonService.GetMenu();
    let userInfo = this.commonService.GetUserInfo();
    let flag = false;
    if (url == userInfo.homeScreenUrl) {
      return true;
    }
    if (menuData.length == 0) {
      flag = false;
    }

    menuData.forEach(element => {
      element.childMenu.forEach(innerElement => {
        if (innerElement.url == url) {
          flag = true;
        }
      });
    });
    if (!flag) {
      this.commonService.logout().subscribe((data: any) => {

        if (data.code == "SUCCESS") {
          this.commonService.SetUserInfo(null);
          let lang = localStorage.getItem(this._app_config_service.getAppName() + "-" + "currentLanguage");
          localStorage.removeItem(this._app_config_service.getAppName() + "-" + "tokendetails");
          localStorage.clear();
          localStorage.setItem(this._app_config_service.getAppName() + "-" + "currentLanguage", lang);
          this.commonService.ShowToasts('', '', "You are not authorized.", 'Danger');
          this.router.navigate(['./auth/login']);
        }

      }, error => {
      }, () => {
      });

    }
    return flag;
  }
}

/*
Copyright 2017-2018 Google Inc. All Rights Reserved.
Use of this source code is governed by an MIT-style license that
can be found in the LICENSE file at http://angular.io/license
*/
