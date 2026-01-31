import { Component } from '@angular/core';
import { ApiService } from '../services/api.service';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-saved-recipes',
  imports: [HeaderComponent,FooterComponent,RouterLink],
  templateUrl: './saved-recipes.component.html',
  styleUrl: './saved-recipes.component.css'
})
export class SavedRecipesComponent {

savedRecipeDetails:any =[]
constructor(private api:ApiService){}

ngOnInit(){
  this.getSavedrecipes()
}

getSavedrecipes(){
   this.api.getUserSaveRecipeApi().subscribe((res:any)=>{
      this.savedRecipeDetails=res
      console.log(this.savedRecipeDetails);
      
   })
}

deleteSavedRecipe(id:any){
  this.api.deleteSaveRecipeAPI(id).subscribe((res:any)=>{
    this.getSavedrecipes()
  })
}




}
