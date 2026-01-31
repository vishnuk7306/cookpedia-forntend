import { Component, Input, input } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { RecipeModel } from '../model/recipemodel';
import { Router } from '@angular/router';

@Component({
  selector: 'app-manage-recipe',
  standalone:false,
  templateUrl: './manage-recipe.component.html',
  styleUrl: './manage-recipe.component.css'
})
export class ManageRecipeComponent {
  @Input() id!:string
  cuisineArray:any=[]
  mealTypeArray:any=[]
  newRecipe:RecipeModel={}
  incrediants:any=[]
  instruction:any=[]
  selectedMealtype:any=[]

 
  
  constructor(private api:ApiService , private router:Router){}
    ngOnInit(){
    this.getAllRecipes()
  }

  getAllRecipes(){
    this.api.getAllRecipesApi().subscribe((res:any)=>{
      if(this.id){
        this.newRecipe= res.find((items:any)=>items._id==this.id)
        this.incrediants= this.newRecipe.ingredients
        this.instruction = this.newRecipe.instructions
        this.selectedMealtype = this.newRecipe.mealType
      }
       res.forEach((items:any)=>{
           !this.cuisineArray.includes(items.cuisine) && this.cuisineArray.push(items.cuisine)
         });
         const dummyMeals = res.map((items:any)=>items.mealType)
         const faltMeals = dummyMeals.flat(Infinity)

           faltMeals.forEach((items:any)=>{
          !this.mealTypeArray.includes(items) && this.mealTypeArray.push(items)
         })
         console.log(this.mealTypeArray);
         console.log(this.cuisineArray);
         
         

    })  
  }

addIngrediants(ingredientInput:any){
  if(ingredientInput.value){
    this.incrediants.push(ingredientInput.value)
    ingredientInput.value=""
    console.log(this.incrediants);
    
  }

}

deleteIngredient(value:string){
    this.incrediants = this.incrediants.filter((items:string)=>items!=value)
}

addInstruction(instructionsInput:any){
  if(instructionsInput.value){
     this.instruction.push(instructionsInput.value)
      instructionsInput.value=""
     console.log(this.instruction);
     
  }

}

deleteIngredients(value:string){
    this.instruction = this.instruction.filter((items:string)=>items!=value)
}

selectMeal(event:any){
  if(event.target.checked){
   !this.selectedMealtype.includes(event.target.name) && this.selectedMealtype.push(event.target.name)
  }else{
    this.selectedMealtype= this.selectedMealtype.filter((item:any)=>item!=event.target.name)
  }
     console.log(this.selectedMealtype);
     
}


removeMealtype(meal:string){
  this.selectedMealtype = this.selectedMealtype.filter((items:any)=>items!=meal)
}


  addNewRecipe(){
    console.log(this.newRecipe);
    this.newRecipe.ingredients = this.incrediants
    this.newRecipe.instructions = this.instruction
    this.newRecipe.mealType = this.selectedMealtype
    const { name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType} = this.newRecipe

    if(name && ingredients!.length>0,instructions!.length>0,prepTimeMinutes && cookTimeMinutes && servings && difficulty &&cuisine &&caloriesPerServing && image && mealType!.length>0){
        
      this.api.addNewrecipeapi(this.newRecipe).subscribe({
        next:(res:any)=>{
            alert("recipe added successfully")
            this.newRecipe= {}
            this.incrediants=[]
            this.instruction=[]
            this.selectedMealtype=[]
            this.router.navigateByUrl("/admin/recipe-list")
        },
        error:(reason:any)=>{
          alert(reason.error)
        }
        
      })

    }else{
      alert("please fill the form completely")

    }
    
  }

  updateRecipe(){


     console.log(this.newRecipe);
    this.newRecipe.ingredients = this.incrediants
    this.newRecipe.instructions = this.instruction
    this.newRecipe.mealType = this.selectedMealtype
    const { name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType} = this.newRecipe

    if(name && ingredients!.length>0,instructions!.length>0,prepTimeMinutes && cookTimeMinutes && servings && difficulty &&cuisine &&caloriesPerServing && image && mealType!.length>0){
        
    //  api call
      this.api.editNewrecipeapi(this.id,this.newRecipe).subscribe((res:any)=>{
            alert("recipe updated  successfully")
            this.newRecipe= {}
            this.incrediants=[]
            this.instruction=[]
            this.selectedMealtype=[]
            this.router.navigateByUrl("/admin/recipe-list")
        })

    }else{
      alert("please fill the form completely")

    }

  }


  

}
