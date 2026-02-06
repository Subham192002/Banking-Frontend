import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonServiceProvider } from 'src/app/shared/services/common.service';
//import { UserService } from '../services/user.service';
declare var $: any;
@Component({
    selector: 'app-sidebar',
    templateUrl: './sidebar.component.html',
    styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {

    menuObj: any = [];
    menuSelected = 0;
    constructor(private router: Router,private commonService: CommonServiceProvider) {
    }

    ngOnInit() {

        this.getMenuList();
    }

    ngAfterViewInit(){
        // $(".main-sidebar .sidebar").overlayScrollbars({
        //     className: "os-theme-light",
        //     sizeAutoCapable: true,
        //     scrollbars: {
        //       autoHide: 1,
        //       clickScrolling: true
        //     }
        //   });
    }

    parentMenuClicked(event){
        if(!$(event.currentTarget).parent().hasClass( "menu-open")){
                $(event.currentTarget).parent().addClass("menu-open");
                $(event.currentTarget).next().slideDown(300);
        }else{
            $(event.currentTarget).parent().removeClass("menu-open");
            $(event.currentTarget).next().slideUp(300);
        }
    }
    getMenuList() {
        
        this.commonService.GetScreenList().subscribe((item: any) => {

            this.menuObj = item;
           this.commonService.SetMenu(this.menuObj);
            this.menuObj.sort((itemA, ItemB)=>{
            
              return itemA.index - ItemB.index;
            });
            //this.menuObj[0]['active'] = true;

           // this.menuObj[0].css = "fas fa-user-shield";

        }, error => {
            //console.log("error")
        }, () => {
            // console.log("finally")
        });
    }

    homeMenuClicked() {
        this.menuSelected = 0;
    }

    goTo(menu, url) {
        this.menuObj.forEach(element => {
          // this.menuObj[1].isActive = true;
          element.isActive = false;
        });
        menu.isActive = true;
        this.router.navigate([url]);
      }

}
