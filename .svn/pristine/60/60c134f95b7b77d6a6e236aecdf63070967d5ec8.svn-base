import { Component, OnInit } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit{
  status: boolean = false;
  constructor() {
  }

  ngOnInit() {}
  parentFun() {
    alert("parent component function.");
  }
  public onButtonClick(event: MouseEvent): void {
    //this.name = "Click Me : Clicked !"
    this.status = !this.status;   
   // alert("Clicked !!");
    console.log("Clicked");
  }
}