import { Component, OnInit } from '@angular/core';
import { SamaLiquidityReportService } from '../services/sama-liquidity-report.service';
import { ScreenIdService } from 'src/app/shared/handler/screen.constant';
import { AppConfigurationServiceProvider } from 'src/app/shared/services/app.configuration.service';
import { CommonServiceProvider } from 'src/app/shared/services/common.service';
import { TableConfig } from '../../common/models/table-config.model';
import { SamaLiquidityReportSearchObj } from '../model/sama-liquidity-report-search';
import * as fileSaver from 'file-saver';
import * as moment from 'moment';
import { TranslateService } from '@ngx-translate/core';

declare var $: any;
declare var jQuery: any;
declare var require: any

@Component({
  selector: 'app-sama-liquidity-report',
  templateUrl: './sama-liquidity-report.component.html',
  styleUrls: ['./sama-liquidity-report.component.css']
})
export class SamaLiquidityReportComponent implements OnInit {

  tabdata = {
    pageName: "TABNAME.SAMA_LIQUIDITY_REPORT",
    url: "/home/liquidity/samaLiquidityReport",
    isPinned: false,
    isActive: true,
  };


  screenPermissions: any = {};
  tableConfigOb: TableConfig = new TableConfig();
  salireSearchObj : SamaLiquidityReportSearchObj=new SamaLiquidityReportSearchObj();
  coloumDropdown: boolean = false;
  initialHead: HeaderConfig[] = [
    { name: "REPORT_ID", isSelected: false },
    { name: "REPORT_GENERATED_DATE", isSelected: false },
    { name: "REPORT_GENERATED_MONTH", isSelected: false },
    { name: "REPORT_FILE_NAME", isSelected: false },
    { name: "REPORT_TYPE", isSelected: false },
    { name: "REPORT_DOWNLOAD", isSelected: false }

  ];
  salireTable: any;
  reportGenerateRange: any;
  searchObj: any;
  datatable: any;
  selectedRows: any[] = [];
  isPreserve: boolean = false;
  currentTabbedMenu: any = [];
  currentTab: boolean = false;
  applicationList: any;

  minDate :moment.Moment =  moment().set({'date':1});
  maxDate : moment.Moment = moment().subtract('days',1) ;


  constructor(private _app_config_service: AppConfigurationServiceProvider,
    public translate: TranslateService,
    private commonServiceProvider: CommonServiceProvider,
    private salireService: SamaLiquidityReportService) {
    this.tableConfigOb.columnOrder = "0,1,2,3,4,5";
    this.tableConfigOb.columnVisibility = "0,1,2,3,4,5";

    // this.token = this.commonServiceProvider.getUserDetailsWithToken();
  }

  ngOnInit(): void {
    this.checkAndGetScreenPermission();
  }

  ngAfterViewInit() {
  }

  public ngOnDestroy() {
    this.currentTabbedMenu = this.commonServiceProvider.getTabDetails();
    if (this.currentTabbedMenu != null) {
      for (let index = 0; index < this.currentTabbedMenu.length; index++) {
        if (this.currentTabbedMenu[index].url == this.tabdata.url) {
          this.currentTab = true;
          break;
        }
      }
    }
    if (this.currentTab || this.isPreserve) {
      this.savePageDataToLocal();
    } else {
      this.commonServiceProvider.clearPageDataFromLocalStorage(
        ScreenIdService.screen_list.SamaLiquidityReport,"List"
      );
    }
  }

  checkAndGetScreenPermission() {
    let userDetails = this.commonServiceProvider.userInfo;
    if (Object.keys(userDetails).length === 0) {
      this.commonServiceProvider.GetLoggedInUser().subscribe(
        (item: any) => {
          this.getscreenButtonsActions(item);
        },
        (error) => {
          console.log(error.message);
        },
        () => { }
      );
    } else {
      this.getscreenButtonsActions(userDetails);
    }
  }

  getscreenButtonsActions(item) {
    this.commonServiceProvider
      .GetsecurityScreenPermission(
        item.groupId,
        ScreenIdService.screen_list.SamaLiquidityReport
      )
      .subscribe(
        (item: any) => {
          this.screenPermissions = item;
          if (item.dspFl == "Y") {
            setTimeout(() => {
              $('[data-toggle="tooltip"]').tooltip();
              $(".select2").select2();
              this.getPageDataFromLocal();
              this.getTableConfig();
            }, 100);
          }
        },
        (error) => {
          console.log(error.message);
        },
        () => { }
      );
  }

  getTableConfig() {
    this.commonServiceProvider.GetTableConfig("SALIRE").subscribe(
      (item: any) => {
        if (item.code == undefined) {
          this.tableConfigOb = item;

        }
        this.getDatatable();

      },
      (error) => { },
      () => { }
    );
  }
  getPageDataFromLocal() {
    let decryptedData: any = {};
    decryptedData = this.commonServiceProvider.getPageDataWithDecryption(
      ScreenIdService.screen_list.SamaLiquidityReport,
      "List"
    );

    if (!jQuery.isEmptyObject(decryptedData)) {
      this.salireSearchObj = decryptedData.SearchObj
      // $("#value_date").val(decryptedData.valueDate);
    }
  }

  savePageDataToLocal() {
    let date =
      $("#value_date").val()
      this.salireSearchObj.reportGeneratedDate=date;
      let year =
      $("#value_year").val()
      this.salireSearchObj.reportGeneratedYear=year;
    let saveData = {
      SearchObj: this.salireSearchObj,
      // valueDateRange: $("#value_date").val(),
    };
    this.commonServiceProvider.savePageDataWithencryption(
      saveData,
      ScreenIdService.screen_list.SamaLiquidityReport,"List"
    );
  }
  getSearchInputs() {
    let date =$("#value_date").val()
    this.salireSearchObj.reportGeneratedDate=date;
    let year =$("#value_year").val()
    this.salireSearchObj.reportGeneratedYear=year;
    return JSON.stringify(this.salireSearchObj);
  }
  getDatatable() {
    // var token = this.token;
    this.datatable = $("#dataTable").DataTable({
      bProcessing: true,
      bDeferRender: true,
      ordering: true,
      bAutoWidth: false,
      bServerSide: true,
      autoWidth: false,
      responsive: true,
      colReorder: {
        realtime: false,
        order: this.tableConfigOb.columnOrder.split(",").map(Number),
      },
      sAjaxSource:
        this._app_config_service.getRemoteServiceBaseUrl() +
        this._app_config_service.getApiService("SALIRETable"),
      fnServerParams: (aoData) => {
        var dataString = this.getSearchInputs();
        aoData.push({ name: "searchParam", value: dataString });
      },
      fnServerData: (sSource, aoData, fnCallback, oSettings) => {
        oSettings.jqXHR = $.ajax({
          dataType: "json",
          type: "GET",
          url: sSource,
          data: aoData,
          beforeSend: (xhr) => {
            let token: any = this.commonServiceProvider.getUserDetailsWithToken();
            xhr.setRequestHeader(
              "Authorization",
              "Bearer " + token.access_token
            );
          },
          success: (data) => {

            fnCallback(data);
          },
          // error: (e) => {
          //   console.log(e.responseJSON);
          //   this.commonServiceProvider.ShowToasts(
          //     "",
          //     "",
          //     e.responseJSON.message,
          //     "Danger"
          //   );
          // },
          "error": (e) => {
						if (e.status == "403" || e.status == "401") {
						  this.commonServiceProvider.GoToErrorHandling(e);
						}}
        });
      },
      "bSort": true,
      dom: "<rt><'row border-top pt-2'<'col-sm-12 col-md-5'l><'col-sm-12 col-md-7'p>>",
      aoColumns: [
        { mDataProp: "reportId", bSortable: false },
        { mDataProp: "reportGeneratedDate", bSortable: false },
        { mDataProp: "reportGeneratedMonth", bSortable: false },
        { mDataProp: "fileName", bSortable: false },
        { mDataProp: "reportType", bSortable: false },
        { mDataProp: "reportDownload", bSortable: false, bSearchable: false, mRender: createBtn1 }
      ],

    });


    this.getCheckBoxesModal();
    $("#dataTable tbody").on("click", "tr", (event) => {
      $("#dataTable tbody tr").removeClass("selected");
      $(event.currentTarget).toggleClass("selected");
    });
    function createBtn1(oObj) {
      return '<button class="btn-primary" style=" background-color: white;border: 2px solid #e7e7e7; padding: 7px 15px; " >Download</button>';
    }

    $("#dataTable tbody").on('click', '.btn-primary', (event) => {
      var $btn = $(event.target);
      var $tr = $btn.closest('tr');
      var dataTableRow = this.datatable.row($tr[0]);
      var rowData = dataTableRow.data();
      let id = rowData.reportId;
      this.download(id);
    });


    // $("#dataTable tbody").on("dblclick", "tr", (event) => {
    //   $(event.currentTarget).addClass("selected");
    //   if (this.datatable.rows(".selected").data().length > 1) {
    //     this.toaster.warning("Multiple record you can not update.", "User", {
    //       positionClass: "toast-bottom-right",
    //     });
    //   } else {
    //     let id: any = this.datatable.rows(".selected").data()[0].id;
    //     let isPinned = this.checkTabPinAndRedirectForUpdate(
    //       "/home/pshCore/reconciliation"
    //     );
    //     if (isPinned) {
    //       this.commonServiceProvider.ShowToasts(
    //         "",
    //         "",
    //         "Cannot open multiple tab for update",
    //         "Warning"
    //       );
    //     } else {
    //       this.isPreserve = true;
    //       let selectedId = window.btoa(id);
    //       this.router.navigate([
    //         "./home/pshCore/reconciliationDetail/" + selectedId,
    //       ]);
    //     }

    //   }
    // });

  }
  download(id) {
    this.salireService.downloadFile(id).subscribe((item: any) => {

      this.saveToFileSystem(item);
    }, (error) => {
      if (error.status == 500) {
        // this.toaster.warning("File not Found", "", {
        //   positionClass: "toast-bottom-right",
        // });
        this.commonServiceProvider.ShowToasts('', '', "File Not Found.", 'Warning');
      }
    },
    () => {})

  }

  private saveToFileSystem(response) {
    let header = response.headers.get("Content-Disposition")
    var filename = header.split(";")[1].split("=")[1]


    fileSaver.saveAs(response.body, filename);
  }




  checkTabPinAndRedirectForUpdate(url) {
    let flag = false;
    let currentTabbedMenu = this.commonServiceProvider.getTabDetails();
    if (currentTabbedMenu != null) {
      for (let index = 0; index < currentTabbedMenu.length; index++) {
        if (currentTabbedMenu[index].url.indexOf(url) !== -1) {
          flag = true;
          break;
        } else {
          flag = false;
        }
      }
    }
    return flag;
  }


  addColumn() {
    this.coloumDropdown = !this.coloumDropdown;
  }
  showHideColoum(values: any, data) {
    var newOrder = this.datatable.colReorder.order();
    var col = parseInt(values.currentTarget.value);
    var index = jQuery.inArray(col, newOrder);
    if (data.isSelected == true) {
      this.datatable.column(index).visible(true);
    } else {
      this.datatable.column(index).visible(false);
    }
  }
  get(label) {
    return "SAMA_LIQUIDITY_REPORT." + label;
  }
  search() {
    this.datatable.draw();
  }
  clear() {
    this.salireSearchObj =new SamaLiquidityReportSearchObj();
    $("#value_date").val(undefined);
    $("#value_year").val(undefined);
    this.datatable.draw();
  }
  getCheckBoxesModal() {
    let visibilityValues = [];
    visibilityValues = this.tableConfigOb.columnVisibility.split(",");
    for (let index = 0; index < visibilityValues.length; index++) {
      this.initialHead[visibilityValues[index]].isSelected = true;
    }
    for (let index = 0; index < this.initialHead.length; index++) {
      if (!this.initialHead[index].isSelected) {
        this.datatable.column(index).visible(false);
      } else {
        this.datatable.column(index).visible(true);
      }
    }
    this.datatable.draw();
  }
  saveChanges(val) {
    var newOrder = this.datatable.colReorder.order();
    let visibilityValues = [];
    for (let index = 0; index < this.initialHead.length; index++) {
      if (this.initialHead[index].isSelected) {
        visibilityValues.push(index);
      }
    }
    if (val == 0) {
      $(".add-dropdown-menu").removeClass("dropdown-menu-show");
    }
    let userInfo = this.commonServiceProvider.GetUserInfo();
    this.tableConfigOb.id.screenId = ScreenIdService.screen_list.SamaLiquidityReport;
    this.tableConfigOb.id.userId = userInfo.userId;
    this.tableConfigOb.columnVisibility = visibilityValues.toString();
    this.tableConfigOb.columnOrder = newOrder.toString();
    this.commonServiceProvider
      .SaveTableConfig("SALIRE", this.tableConfigOb)
      .subscribe(
        (item: any) => {
          if (item.code == "SUCCESS") {
            this.commonServiceProvider.ShowToasts(
              "",
              "",
              item.message,
              "Success"
            );
          } else {
            this.commonServiceProvider.ShowToasts(
              "",
              "",
              item.message,
              "Danger"
            );
          }
        },
        (error) => { },
        () => { }
      );
  }

  generateReportPopup(){

    let lang = this.translate.currentLang;

    console.log(new Date().getDate());

    if(new Date().getDate()==1){

      if(lang=='ar'){
        this.commonServiceProvider.ShowToasts('', '', "لا يمكن إنشاء التقرير في اليوم الأول من الشهر", 'Warning');
      }else{
        this.commonServiceProvider.ShowToasts('', '', "Report cannot be generated on the first day of the month", 'Warning');
      }


    }else{
      $("#generate-report-modal").modal("show");
    }


  }


  cancelGenerateReport(){
    $("#generate-report-modal").modal("hide");
    $("#idReportDateRange").val(undefined)
  }


  generateReport(){



    let reportDateRange = "";
    let dateRange =  $("#idReportDateRange").val()!= "" ? $("#idReportDateRange").val() : "";
    if(dateRange!=""){
            var start = dateRange.split("-")[0].trim();
            var end = dateRange.split("-")[1].trim()
            reportDateRange = start +"-"+end;
    }
      this.salireService.generateReport(reportDateRange).subscribe((item: any) => {
        $("#generate-report-modal").modal("hide");
        $("#idReportDateRange").val(undefined)
        if(item.code.toLowerCase()=='success'){

          this.datatable.draw();
          this.commonServiceProvider.ShowToasts('', '', item.message, 'Success');
        }else if(item.code.toLowerCase()=='failed'){
          this.commonServiceProvider.ShowToasts('', '', item.message, 'Danger');
        }else{
          this.commonServiceProvider.ShowToasts('', '', item.message, 'Warning');
        }
      }, (error) => {
        if (error.status == 500) {

          this.commonServiceProvider.ShowToasts('', '', "An Error Occured!.", 'Warning');
        }
      },
      () => {})


  }
}
export class HeaderConfig {
  name: string;
  isSelected: boolean;
}


