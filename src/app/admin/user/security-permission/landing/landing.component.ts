import { Component, OnInit } from '@angular/core';
import { CommonServiceProvider } from 'src/app/shared/services/common.service';
import { AppConfigurationServiceProvider } from 'src/app/shared/services/app.configuration.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { SecurityPermissionService } from '../../services/security-permission.service';
import { ScreenIdService } from 'src/app/shared/handler/screen.constant';

declare var $: any;
declare var jQuery: any;
@Component({
  selector: 'app-security-permission-landing',
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.css']
})
export class SecurityPermissionLandingComponent implements OnInit {
  slect2: string = "";
  username: string = "";
  screenPermissionDatatable: any;
  verifiedUser: boolean = false;
  dataTableUrl: string;
  initialHead: HeaderConfig[] = [
    { name: "SCREEN_NAME", isSelected: true },
    { name: "CREATE", isSelected: true },
    { name: "MODIFY", isSelected: true },
    { name: "DELETE", isSelected: true },
    { name: "DISPLAY", isSelected: true },
    { name: "VERIFY", isSelected: true }];

    tabdata = {pageName:"TABNAME.SCREEN_PERMISSION",url:"/home/user/securityPermissionLanding",isPinned:false,isActive:true};
    currentTabbedMenu: any = [];
    currentTab: boolean = false;
    screenPermissions: any = {};
  constructor(private _app_config_service: AppConfigurationServiceProvider, private securityPermissionService: SecurityPermissionService, private toastr: ToastrService, private router: Router,private commonServiceProvider: CommonServiceProvider) { }

  ngOnInit(): void {
    this.checkAndGetScreenPermission();
  }

  ngAfterViewInit() {

  }

  public ngOnDestroy() {
    // this.currentTabbedMenu = this.commonServiceProvider.getTabDetails();
     this.currentTabbedMenu = this.commonServiceProvider.getTabDetails();
     if (this.currentTabbedMenu != null) {
       for (let index = 0; index < this.currentTabbedMenu.length; index++) {
         if (this.currentTabbedMenu[index].url == this.tabdata.url) {
           this.currentTab = true;
           break;
         }
       }
     }
     if (this.currentTab) {
       this.savePageDataToLocal();
     } else {
       this.commonServiceProvider.clearPageDataFromLocalStorage(ScreenIdService.screen_list.securityPermission, "List");
       // localStorage.setItem(ScreenIdService.screen_list.securityUser + "-List-" + "Data", null);
     }

   }

   getPageDataFromLocal() {
    let decryptedData: any = {};
    decryptedData = this.commonServiceProvider.getPageDataWithDecryption(ScreenIdService.screen_list.securityPermission, "List");
    if (!jQuery.isEmptyObject(decryptedData)) {
      $("#idGroupSelect").val(decryptedData.groupId).trigger("change");
    }
   }

   savePageDataToLocal() {
    let saveData =
    {
      groupId: $("#idGroupSelect").val()
    }

    this.commonServiceProvider.savePageDataWithencryption(saveData, ScreenIdService.screen_list.securityPermission, "List");
  }

  checkAndGetScreenPermission() {
    let userDetails = this.commonServiceProvider.userInfo;
    if (Object.keys(userDetails).length === 0) {
      this.commonServiceProvider.GetLoggedInUser().subscribe((item: any) => {
        this.getscreenButtonsActions(item);
      }, error => {
        console.log(error.message);

      }, () => {
      });
    } else {
      this.getscreenButtonsActions(userDetails)
    }
  }

  getscreenButtonsActions(item) {
    this.commonServiceProvider.GetsecurityScreenPermission(item.groupId, ScreenIdService.screen_list.securityPermission).subscribe((item: any) => {
      this.screenPermissions = item;
      if (item.dspFl == "Y") {
        setTimeout(() => {
          this.securityPermission();
        }, 100);
      }
    }, error => {
      console.log(error.message);

    }, () => {
    });
  }
  securityPermission(){
    this.securityPermissionService.GetGroupSelectList().subscribe((item: any) => {
      for (let index = 0; index < item.length; index++) {
        const element = item[index];
        $("#idGroupSelect").append('<option value="' + element.groupId + '">' + element.groupName + '</option>');

      }
      this.getPageDataFromLocal();
    }, error => {
        this.commonServiceProvider.ShowToasts('Screen Permission','Group',error.message,'Danger');
    }, () => {
      $(".select2").select2();
    });
  }


  clear(){
    $("#idGroupSelect").val("").change();
    this.drawScreenTable();
  }

  drawScreenTable(){
    var dataString = "";
    var groupId =  $("#idGroupSelect").val();
    var screenType = $('input[name=screenType]:checked').val();

    if(groupId==""){
      $("#idScreenPermissionTable tbody").empty();
    }else{
      dataString = JSON.stringify({ groupId : groupId, screenType : screenType});

    this.securityPermissionService.GetTableData(dataString).subscribe((item: any) => {
      var json = item;//console.log(json)

                var x = "";
                for( var i =0 ; i < json.length ; i++){
                    var aFlag = "";
                    var dsFlag = "";
                    var uFlag = "";
                    var dlFlag = "";
                    var vFlag = "";
                    var screenId = json[i].screenId;
                    var screenName = json[i].screenName;
                    var categoryName = json[i].categoryName;
                    var catArr = categoryName.split(",");
                    var createVisibleFlag = "disabled='disabled'";
                    var updateVisibleFlag = "disabled='disabled'";
                    var displayVisibleFlag = "disabled='disabled'";
                    var removeVisibleFlag = "disabled='disabled'";
                    var verifyVisibleFlag = "disabled='disabled'";
                    for(var cat=0;cat<catArr.length;cat++){
                    	var permissionDis = catArr[cat];//alert(permissionDis)
                    	if(permissionDis=="C")
                    		createVisibleFlag = "";
                    	else if(permissionDis=="M")
                    		updateVisibleFlag = "";
                    	else if(permissionDis=="D")
                    		displayVisibleFlag = "";
                    	else if(permissionDis=="R")
                    		removeVisibleFlag = "";
                    	else if(permissionDis=="V")
                    		verifyVisibleFlag = "";
                    }
                    var addFlag = json[i].addFlag;
                    var updFlag = json[i].updateFlag;
                    var delFlag = json[i].delFlag;
                    var disFlag = json[i].disFlag;
                    var verFlag = json[i].verFlag;
                    if(addFlag == "Y"){
                        aFlag = "checked='checked'";
                    }
                    if(updFlag == "Y"){
                        uFlag = "checked='checked'";
                    }
                    if(disFlag == "Y"){
                        dsFlag = "checked='checked'";
                    }
                    if(delFlag == "Y"){
                        dlFlag = "checked='checked'";
                    }
                    if(verFlag == "Y"){
                        vFlag = "checked='checked'";
                    }
                    // x =  x + '<tr  id='+screenId+'>'+
                    // '<td hidden="true">'+  screenId  +'</td>'+
                    // '<td>'+  screenName  +'</td>'+
                    // '<td><input type="checkbox" '+createVisibleFlag+' id="'+screenId+'Add" '+aFlag+'/></td>'+
                    // '<td><input type="checkbox" '+updateVisibleFlag+' id="'+screenId+'Upd" '+uFlag+'/></td>'+
                    // '<td><input type="checkbox" '+removeVisibleFlag+' id="'+screenId+'Del" '+dlFlag+'/></td>'+
                    // '<td><input type="checkbox" '+displayVisibleFlag+' id="'+screenId+'Dsp" '+dsFlag+'/></td>'+
                    // '<td><input type="checkbox" '+verifyVisibleFlag+' id="'+screenId+'Ver" '+vFlag+'/></td>'+
                    // '</tr>';

                    x =  x + '<tr  id='+screenId+'>'+
                    '<td hidden="true">'+  screenId  +'</td>'+
                    '<td>'+  screenName  +'</td>'+
                    '<td><div class="icheck-primary"><input type="checkbox" '+createVisibleFlag+' id="'+screenId+'Add" '+aFlag+'/><label for="'+screenId+'Add"></label></div></td>'+
                    '<td><div class="icheck-primary"><input type="checkbox" '+updateVisibleFlag+' id="'+screenId+'Upd" '+uFlag+'/><label for="'+screenId+'Upd"></label></div></td>'+
                    '<td><div class="icheck-primary"><input type="checkbox" '+removeVisibleFlag+' id="'+screenId+'Del" '+dlFlag+'/><label for="'+screenId+'Del"></label></div></td>'+
                    '<td><div class="icheck-primary"><input type="checkbox" '+displayVisibleFlag+' id="'+screenId+'Dsp" '+dsFlag+'/><label for="'+screenId+'Dsp"></label></div></td>'+
                    '<td><div class="icheck-primary"><input type="checkbox" '+verifyVisibleFlag+' id="'+screenId+'Ver" '+vFlag+'/><label for="'+screenId+'Ver"></label></div></td>'+
                    '</tr>';


                }
                $("#idScreenPermissionTable tbody").html(x);
    }, error => {
        this.commonServiceProvider.ShowToasts('Screen Permission','Group',error.message,'Danger');
    }, () => {
    });
    }
  }

  saveAccess(){
    var groupId = $("#idGroupSelect").val();
    if(groupId!=null && groupId!=""){
      var rowArr = [];
      var table = (<HTMLTableElement >document.getElementById("idScreenPermissionTable"));
      var rowLength = $("#idScreenPermissionTable tbody tr").length;
      for(var i=1;i<=rowLength;i++){
          //var rowObj = {};
          var row = table.rows[i];
          var td= $(row).closest('tr').children('td');
          var screenId = td.eq(0).text();//alert(screenId);
          //alert($("#'+screenId+'Add").val());
          var isCheckedaddFlag = $("#"+screenId+" td input:checkbox")[0].checked;//alert(isCheckedaddFlag)
          var isCheckedupdFlag = $("#"+screenId+" td input:checkbox")[1].checked;//alert(isCheckedupdFlag)
          var isCheckeddelFlag = $("#"+screenId+" td input:checkbox")[2].checked;//alert(isCheckeddelFlag)
          var isCheckeddisFlag = $("#"+screenId+" td input:checkbox")[3].checked;//alert(isCheckeddisFlag)
          var isCheckedverFlag = $("#"+screenId+" td input:checkbox")[4].checked;//alert(isCheckedverFlag)
          var rowObj = {
              screenId : screenId,
              addFlag : isCheckedaddFlag,
              updateFlag : isCheckedupdFlag,
              delFlag : isCheckeddelFlag,
              disFlag : isCheckeddisFlag,
              verFlag : isCheckedverFlag
          };
          rowArr.push(rowObj);
      }
      var reqObj = {
          groupId:groupId,
          groupArr:rowArr
      };

      this.securityPermissionService.SaveGroupPermission(reqObj).subscribe((item: any) => {
        if(item.code.toLowerCase() == "success"){
          this.commonServiceProvider.ShowToasts('Screen Permission','Group',item.message,'Success');
        }else{
          this.commonServiceProvider.ShowToasts('Screen Permission','Group',item.message,'Warning');
        }
       }, error => {
        this.commonServiceProvider.ShowToasts('Screen Permission','Group',error.message,'Danger');
     }, () => {
      });
    }else{

    }
  }
  createGroup() {
    this.router.navigate(['./home/user/securityGroupCreate']);
}

  get(label) {
    return 'SCREEN_PERMISSION.TABLE.' + label;
  }
}

export class HeaderConfig {
  name: string;
  isSelected: boolean;
}
