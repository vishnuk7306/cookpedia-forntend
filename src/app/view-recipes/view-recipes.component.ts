import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../services/api.service';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { jsPDF } from 'jspdf'
import { autoTable } from 'jspdf-autotable'

@Component({
  selector: 'app-view-recipes',
  imports: [HeaderComponent,FooterComponent,RouterLink],
  templateUrl: './view-recipes.component.html',
  styleUrl: './view-recipes.component.css'
})
export class ViewRecipesComponent {

  recipeId:string=""
  recipis:any = {}
  allRealtedRecipes:any= []
 
  constructor(private route:ActivatedRoute, private api:ApiService){}

  
  ngOnInit(){
      this.route.params.subscribe((res:any)=>{
      console.log(res);
      
       this.recipeId=res.id
        this.getRecipeDetails(this.recipeId)
    })
   
  }

  getRecipeDetails(recipeId:string){
      this.api.aRecipeDetails(recipeId).subscribe((res:any)=>{
        this.recipis=res
        console.log(this.recipis);
        this.getRelatedRecipes(res.cuisine)
        
      })
  }

  getRelatedRecipes(cuisine:string){
      this.api.getRelatedRecipesAPI(cuisine).subscribe((res:any)=>{
       if(res.length>1){
         this.allRealtedRecipes=res.filter((items:any)=>items.name!=this.recipis.name)
        console.log(this.allRealtedRecipes);
       }else{
        this.allRealtedRecipes=[]
       }
        
      })
  }

   downloadRecipe(){
    this.api.downloadRecipeApi(this.recipeId,this.recipis).subscribe((res:any)=>{
      // getchartdata
      this.api.getChartData()
      this.generatePDF()
    })
   }
// save recipe
   saveRecipe(){
    this.api.saveRecipeApi(this.recipeId,this.recipis).subscribe({
      next:(res)=>{
        alert("recipe save successfully")
      },
      error:(reason:any)=>{
        alert(reason.error)
      }
    })
   }

   generatePDF(){
    const pfd = new jsPDF()
    pfd.setFontSize(16)
    pfd.setTextColor("red")
    pfd.text(this.recipis.name,15,15)
    pfd.setFontSize(12)
    pfd.setTextColor("black")
    pfd.text(`cuisine: ${this.recipis.cuisine}`,15,25)
    pfd.text(`serving: ${this.recipis.servings}`,15,35)
    pfd.text(`mode of cooking: ${this.recipis.difficulty}`,15,45)
    pfd.text(`total preparation time: ${this.recipis.prepTimeMinutes}`,15,55)
    pfd.text(`total cooking time: ${this.recipis.cookTimeMinutes}`,15,65)
    pfd.text(`total calories per serving: ${this.recipis.caloriesPerServing}`,15,75)
    let head =[["ingredians needed","cooking instractios"]]
    let body =[]
    body.push([this.recipis.ingredients,this.recipis.instructions])
    autoTable(pfd,{head,body,startY:85})
    pfd.output("dataurlnewwindow")
    pfd.save(`recipe-${this.recipis._id}.pdf`)
   }

   

  



}
