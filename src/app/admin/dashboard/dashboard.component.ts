import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import * as Highcharts from 'highcharts';


@Component({
  selector: 'app-dashboard',
  standalone:false,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {

  Highcharts: typeof Highcharts= Highcharts
 
chartOptions: Highcharts.Options={}
 selected = new Date()
  isSidebarOpen:boolean=true
  colwidth:string = "col-lg-10"
  userCount:number =0
   recipeCount:number =0
    downloadCount:number =0
     notificationCount:number =0

  constructor(private route:Router,private api:ApiService){
    if(localStorage.getItem("chart")){
      let chartData = JSON.parse(localStorage.getItem("chart")|| "")
      
      this.chartOptions ={
    chart:{
      type:"bar"
    },
    title:{
      text:"analysis of download recipe based on cuisine",
      align:"left"
    },
    xAxis:{
      type:"category"
    },
    yAxis:{
      title:{
        text:"total download recipe count"
      }
    },
    legend:{
      enabled:false
    },
    credits:{
      enabled:false
    },
    series:[{
      name:"cuisine",
      colorByPoint:true,
      type:"bar",
      data:chartData
    }]
  };
    }
  }

  ngOnInit(){
    this.getUserCount()
    this.getRecipeCount()
    this.getDownloadCount()
    this.getNotificationCount()
  }

  menuBtnClick(){
    this.isSidebarOpen =! this.isSidebarOpen
    this.colwidth ="col"
  }

  logoutFromAdmin(){
    sessionStorage.clear()
    localStorage.clear()
    this.route.navigateByUrl("/")
  }

  getUserCount(){
    this.api.getallUserListapi().subscribe((res:any)=>{
      this.userCount= res.length
    })
  }

   getRecipeCount(){
    this.api.getAllRecipesApi().subscribe((res:any)=>{
      this.recipeCount= res.length
    })
  }

   getDownloadCount(){
    this.api.getalldownloadListapi().subscribe((res:any)=>{
      this.downloadCount= res.map((items:any)=>items.count).reduce((a:any,b:any)=>a+b)
     console.log(res);
  })
}

     getNotificationCount(){
    this.api.getAllTestimonyapi().subscribe((res:any)=>{
      this.notificationCount= res.filter((items:any)=>items.status=="pending").length
    })
  }

  



}
