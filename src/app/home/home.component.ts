import { Component } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { RouterLink } from '@angular/router';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-home',
  imports: [HeaderComponent,FooterComponent,RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  
allrecipes:any =[]
approvedTestimony:any=[]
constructor(private api:ApiService){}

ngOnInit(){
  this.getAllRecipes()
  this.getApprovedtestMony()
  
}

getAllRecipes(){
   this.api.getAllRecipesApi().subscribe((res:any)=>{
      this.allrecipes= res.slice(0,6)
      console.log(this.allrecipes);
      
   })
}


 getApprovedtestMony(){
    this.api.getAllApprovedTestimonyapi().subscribe((res:any)=>{
      this.approvedTestimony=res
      console.log(this.approvedTestimony);
      
    })
  }


}


