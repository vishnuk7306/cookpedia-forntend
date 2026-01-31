import { Component } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { ApiService } from '../services/api.service';
import { SearchPipe } from '../pipes/search.pipe';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { Router } from '@angular/router';

@Component({
  selector: 'app-recipes',
  imports: [HeaderComponent,FooterComponent,SearchPipe,FormsModule,NgxPaginationModule],
  templateUrl: './recipes.component.html',
  styleUrl: './recipes.component.css'
})
export class RecipesComponent {

  allRecipes:any = []
  cuisineArray:any=[]
  mealArray:any =[]
  dummyAllRecipes:any=[]
  searchKey:string =""
  p: number = 1;

  constructor(private api:ApiService,private router:Router){}

  ngOnInit(){
    this.getAllRecipes()
  }

  getAllRecipes(){
    this.api.getAllRecipesApi().subscribe((res:any)=>{
         this.allRecipes = res
         this.dummyAllRecipes= this.allRecipes
         this.allRecipes.forEach((items:any)=>{
           !this.cuisineArray.includes(items.cuisine) && this.cuisineArray.push(items.cuisine)
         });
         const dummyMeals = this.allRecipes.map((items:any)=>items.mealType)
         const faltMeals = dummyMeals.flat(Infinity)

           faltMeals.forEach((items:any)=>{
          !this.mealArray.includes(items) && this.mealArray.push(items)
         })

    })  
  }

  filterRecipes(key:string,value:string){
       this.allRecipes = this.dummyAllRecipes.filter((items:any)=>items[key].includes(value))
   }

   viewRecipe(recipeId:string){
       if(sessionStorage.getItem("token")){
          this.router.navigateByUrl(`recipes/${recipeId}/view`)
       }else{
        alert("please login to get full access")
       }
   }

}

