import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { SidebarComponent } from './sidebar/sidebar.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { UserListComponent } from './user-list/user-list.component';
import { RequestListComponent } from './request-list/request-list.component';
import { RecipeListComponent } from './recipe-list/recipe-list.component';
import { ManageRecipeComponent } from './manage-recipe/manage-recipe.component';
import { DownloadListComponent } from './download-list/download-list.component';


const routes: Routes = [


      {path:"",component:DashboardComponent},
   
      { path: 'users-list', component: UserListComponent },
      { path: 'request-list', component: RequestListComponent },
      { path: 'recipe-list', component: RecipeListComponent },
      { path: 'recipe/add', component: ManageRecipeComponent },
      { path: 'recipe/:id/edit', component: ManageRecipeComponent },
      {path:'download-list' ,component:DownloadListComponent}
      

      
      
   
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
