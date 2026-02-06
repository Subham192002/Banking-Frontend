import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ScreenIdService } from 'src/app/shared/handler/screen.constant';
import { AppConfigurationServiceProvider } from 'src/app/shared/services/app.configuration.service';
import { CommonServiceProvider } from 'src/app/shared/services/common.service';
import { DashBoardService } from '../services/dash-board.service';
import 'chartjs-adapter-moment';
import { Chart, LinearScale, PointElement, Tooltip, Legend, TimeScale, LineController, LineElement, Filler } from "chart.js";


// declare var $: any;
// declare var jQuery: any;
@Component({
  selector: 'app-dash-board',
  templateUrl: './dash-board.component.html',
  styleUrls: ['./dash-board.component.css']
})
export class DashBoardComponent implements OnInit {
  screenPermissions: any = {};
  data = [];
  labels: any = [];
  colours: any = [];
  threshold = 0;
  tabdata = { pageName: "TABNAME.DASHBOARD", url: "/home/liquidity/dashBoard", isPinned: false, isActive: true };
  outgoingAmount: any;
  incomingAmount: any;
  netAmount: any;
  totalIncoming: any;
  totalOutcoming: any;
  forwardBalance: any;
  liquidity: any;
  chart: any;
  constructor(private _app_config_service: AppConfigurationServiceProvider, private dashBoardService: DashBoardService,
    private toastr: ToastrService, private router: Router, private commonServiceProvider: CommonServiceProvider) {
    Chart.register(LinearScale, PointElement, Tooltip, Legend, TimeScale, LineController, LineElement, Filler);
  }

  ngOnInit(): void {
    this.checkAndGetScreenPermission();
  }
  get(label) {
    return "DASHBOARD.DETAILS." + label;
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
    this.commonServiceProvider.GetsecurityScreenPermission(item.groupId, ScreenIdService.screen_list.dashBoard).subscribe((item: any) => {
      this.screenPermissions = item;
      if (item.dspFl == "Y") {
        setTimeout(() => {
          this.ngAfterViewInitCustom();
        }, 100);
      }
    }, error => {
      console.log(error.message);
    }, () => {
    });
  }

  ngAfterViewInitCustom() {

    this.getDashBoardData();
    this.getChartData();


  }

  getDashBoardData() {
    this.dashBoardService.getDashBoardData().subscribe((item: any) => {
      console.log(item)
      this.totalOutcoming = Number(parseFloat(item.totalOutcoming).toFixed(2)).toLocaleString("en", {
        minimumFractionDigits: 2,
      });
      this.totalIncoming = Number(parseFloat(item.totalIncoming).toFixed(2)).toLocaleString("en", {
        minimumFractionDigits: 2,
      });
      this.netAmount = Number(parseFloat(item.netAmount).toFixed(2)).toLocaleString("en", {
        minimumFractionDigits: 2,
      });
      this.forwardBalance = Number(parseFloat(item.forwardBalance).toFixed(2)).toLocaleString("en", {
        minimumFractionDigits: 2,
      });
      this.liquidity = Number(parseFloat(item.liquidity).toFixed(2)).toLocaleString("en", {
        minimumFractionDigits: 2,
      });

      if(this.totalOutcoming=="NaN")
      {
        this.totalOutcoming=0.00;
      }
      if(this.totalIncoming=="NaN")
      {
        this.totalIncoming=0.00;
      }
      if(this.netAmount=="NaN")
      {
        this.netAmount=0.00;
      }
      if(this.forwardBalance=="NaN")
      {
        this.forwardBalance=0.00;
      }
      if(this.liquidity=="NaN")
      {
        this.liquidity=0.00;
      }

    })
  }

  getChartData() {
    this.dashBoardService.getChartData().subscribe((items: any) => {
      if (items.length > 0) {
        items.forEach(item => {
          this.labels.push(item.x);
          this.data.push(item.y);


        });
      }
      console.log(this.data)
      this.chart = this.createChart();


    })
  }


  createChart() {

    const chart = new Chart('myChart', {
      // type: 'line',
      type: 'line',
      data: {
        labels: this.labels,
        // labels: ['2023-02-07 10:00:00', '2023-02-07 11:00:00', '2023-02-07 12:00:00', '2023-02-07 13:00:00', '2023-02-07 14:00:00', '2023-02-07 15:00:00', '2023-02-07 16:00:00'],
        datasets: [{
          label: 'Net Amount',
          // data: [0, 3, 0, 9, 4, 0, -25],
          data: this.data,
          borderColor: 'rgba(9, 9, 10, 0.77)',
          borderWidth: 0.8,
          tension: 0,
          fill: {
            target: 'origin',
            below: 'rgba(233, 27, 8, 0.19)',
            above: 'rgba(58, 255, 7, 0.19)'
          },
        }]
      },
      options: {
        plugins: {
          legend: {
            display: false
          },
          
        },
        scales: {
          x: {
            title: {
              display: true,
              align: 'center',
              text: 'Time'
            },
            type: 'time',
            bounds: 'ticks',
            grid: {
              color: 'rgb(179, 179, 177)'
            },
            time: {
              stepSize: 1,
              tooltipFormat:'MMM DD YYYY HH:mm:ss.SSS',
              unit: 'hour',
              displayFormats: {
              
                hour: 'HH:mm:ss'
              }
            },
          },
          y: {
            title: {
              display: true,
              align: 'center',
              text: 'Net Amount'
            },
            beginAtZero: true,
            grid: {
              color: function (context) {
                if (context.tick.value == 0) {
                  return 'rgb(0, 0, 0)';
                } else {
                  return 'rgb(179, 179, 177)';
                }
              }
            },
          }
        },

      },
    });
    let self = this;

    
    document.getElementById("myChart").onclick = function (evt) {
      var activePoints = chart.getElementsAtEventForMode(evt, 'point', { intersect: true }, true);
      if (activePoints.length) {
        
        var firstPoint = activePoints[0];
        console.log("point index: "+firstPoint.index)
        var label = chart.data.labels[firstPoint.index];
        var value = chart.data.datasets[firstPoint.datasetIndex].data[firstPoint.index];
        var isPinned = self.checkTabPinAndRedirectForUpdate(
          "/home/liquidity/transactionDetails"
        );
        if (isPinned) {
          self.commonServiceProvider.ShowToasts( "" , "" , "Cannot Open Transaction Details In Multiple Tabs!" , "Warning" );
        } else {

        let start = JSON.stringify(label).split(" ")[1].split(":")[0];
        console.log(start);
        let tempEnd = Number(JSON.stringify(label).split(" ")[1].split(":")[0]) + 1;
        let end = JSON.stringify(tempEnd).length <2? "0"+tempEnd: JSON.stringify(tempEnd);
        console.log(end);
        console.log(window.btoa(start));
        console.log(window.btoa(end));
        console.log('./home/liquidity/transactionDetails/'+window.btoa(start) +'/'+window.btoa(end))
        self.router.navigate(['./home/liquidity/transactionDetails/'+window.btoa(start) +'/'+window.btoa(end)]);
        }
      };

    }
    return chart;
  }

  updateChart() {
    this.labels = [];
    this.data = [];
    this.chart.data.datasets[0].data = [];
    this.chart.data.labels=[];
    // this.chart.data.label = "Net Amount";
    this.dashBoardService.getChartData().subscribe((items: any) => {
      if (items.length > 0) {
        items.forEach(item => {
          this.labels.push(item.x);
          this.data.push(item.y);


        });
      }
      this.chart.data.datasets[0].data = this.data;
      this.chart.data.labels = this.labels;
      console.log(this.chart.data.datasets[0].data)
      this.chart.update();
      // this.chart.render();


    })
  }

  onReload() {
    this.getDashBoardData();
    this.updateChart();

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






}
