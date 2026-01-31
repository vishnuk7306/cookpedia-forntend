import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  isLoggedin:boolean=false
  loginName:string =""

  constructor(private router:Router){}

  ngOnInit(){
      if(sessionStorage.getItem("token") && sessionStorage.getItem("user") || ""){
        this.isLoggedin=true
        this.loginName=JSON.parse(sessionStorage.getItem("user")|| "").username

      }else{
        this.isLoggedin=false
        this.loginName=""
      }
  }

logout(){
 
  sessionStorage.clear()
   localStorage.clear()
  this.isLoggedin=false
  this.loginName=""
  this.router.navigateByUrl("/")

}
  
}
