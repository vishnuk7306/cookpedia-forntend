import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { ContactComponent } from './contact/contact.component';
import { LoginComponent } from './login/login.component';
import { ProfileComponent } from './profile/profile.component';
import { RecipesComponent } from './recipes/recipes.component';
import { RegisterComponent } from './register/register.component';
import { SavedRecipesComponent } from './saved-recipes/saved-recipes.component';
import { ViewRecipesComponent } from './view-recipes/view-recipes.component';
import { PnfComponent } from './pnf/pnf.component';
import { authgardGuard } from './guards/authgard.guard';

export const routes: Routes = [
    // autherized
     {
    path: 'admin', canActivate:[authgardGuard],
    loadChildren: () =>
      import('./admin/admin.module').then(m => m.AdminModule)
    },
      {
        path:"", component:HomeComponent, title:"home page" 
    },
       {
        path:"about", component:AboutComponent, title:"about page" 
    },
       {
        path:"contact", component: ContactComponent, title:"contact page" 
    },
       {
        path:"login", component:LoginComponent, title:"login page" 
    },
    //   autherized
       {
        path:"profile", canActivate:[authgardGuard], component:ProfileComponent, title:"profile page" 
    },

       {
        path:"recipes", component:RecipesComponent, title:"recipes page" 
    },
       {
        path:"register", component:RegisterComponent, title:"register page" 
    },
    // autherized
       {
        path:"saved-recipes", canActivate:[authgardGuard], component:SavedRecipesComponent, title:"saved-recipes page" 
    },
    // autherized
       {
        path:"recipes/:id/view", canActivate:[authgardGuard], component:ViewRecipesComponent, title:"view-recipes page" 
    },
       {
        path:"**", component:PnfComponent, title:"pnf page" 
    },



];
