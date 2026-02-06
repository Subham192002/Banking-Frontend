import { Component, OnInit } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { HttpParams } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { AppConfigurationServiceProvider } from 'src/app/shared/services/app.configuration.service';
import { CommonServiceProvider } from 'src/app/shared/services/common.service';
declare var $: any;
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginObj: any = {};
  userInfo: any;
  //constructor(private _authService: AuthService, private router: Router, private toastr: ToastrService) {
  constructor(private commonServiceProvider: CommonServiceProvider, private _authService: AuthService, private router: Router, private toastr: ToastrService, private _app_config_service: AppConfigurationServiceProvider) {
    localStorage.clear();
    localStorage.setItem(this._app_config_service.getAppName() + "-" + 'currentLanguage', 'en');

  }

  ngOnInit() {
    $("#timeout").modal("hide");
    localStorage.removeItem("userDetails");
    // localStorage.removeItem("tokendetails");
    // localStorage.removeItem("tabbedMenus");
    localStorage.removeItem(this._app_config_service.getAppName() + "-" + "tokendetails");
    localStorage.removeItem(this._app_config_service.getAppName() + "-" + "tabbedMenus");
    $("#toastsContainerTopCenter").remove();
  }

  login() {

    // const body = new HttpParams()
    //   .set('grant_type', "password")
    //   .set('username', this.loginObj.UserId)
    //   .set('password', this.loginObj.Password);
    const body = JSON.stringify(
      {
        username : this.loginObj.UserId,
        password : this.loginObj.Password,
        grant_type: "password"
      }
    );
    this._authService.LoginUser(body).subscribe((item: any) => {



      // // localStorage.setItem("tokendetails", JSON.stringify(item));
      // localStorage.setItem(this._app_config_service.getAppName() + "-" + "tokendetails", JSON.stringify(item));
      // // localStorage.setItem("userDetails", JSON.stringify({ userName: this.loginObj.UserId }));
      // //window.location.href = window.location.origin + "/home/user";

      // // this.router.navigate(['./home/pshCore/incomingTransactionEnquiry']);
      // this.router.navigate(['./home/user/landing']);
     
      this.commonServiceProvider.setUserDetailsWithToken(item)
      setTimeout(() => {

        //newly added
        this.commonServiceProvider.GetLoggedInUser().subscribe((items: any) => {
          if (items && items.error) {
            // Display a toast message when no user is found
            this.toastr.error(items.error, 'Login', {
              positionClass: 'toast-bottom-right'
            });
          } else if (items && items.message) {
            // Display a toast message for "Not Authorized" scenario
            this.toastr.error('User not authorized.', 'Login', {
              positionClass: 'toast-bottom-right'
            });
          }

          else {
            // Process the user information
            this.userInfo = items;
            this.commonServiceProvider.SetUserInfo(items);
            this.router.navigate(['.' + this.userInfo.homeScreenUrl]);
          }
        }, error => {

          console.log(error.message);
        // Display a toast message when no username is found
        this.toastr.error('No user found with the provided credentials.', 'Login', {
          positionClass: 'toast-bottom-right'
        });
        }, () => {
        });

      //  this.router.navigate(['./home/pshCore/incomingTransactionEnquiry']);
        // this.router.navigate(['./home/user/landing']);
      }, 200);








    }, error => {
      console.log(error.error.error_description)
      this.toastr.error(error.error.error_description, 'Login', { positionClass: 'toast-bottom-right' });
    }, () => {
      console.log("finally")
    });
  }

}
