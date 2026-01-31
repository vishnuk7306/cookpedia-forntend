import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  server_url = "https://cookpedia-server-087d.onrender.com"

  constructor(private http:HttpClient) { }

  // get all recipes
  getAllRecipesApi(){
    return this.http.get(`${this.server_url}/getallRecipes`)
  }
  // add testimony
  addTestimonyDetailsAPI(reqBody:any){
    return this.http.post(`${this.server_url}/addTestimony`,reqBody)
  }
  // register
  addRegisterUserAPI(reqBody:any){
    return this.http.post(`${this.server_url}/register`,reqBody)
  }
  // login
  addLoginAPI(reqBody:any){
    return this.http.post(`${this.server_url}/login`,reqBody)
  }
  // handle headers use httpHeader class of angular
  appendToken(){
    let headers = new HttpHeaders()
    const token = sessionStorage.getItem("token")
    if(token){
      headers = headers.append("Authorization",`Bearer ${token}`)
    }
    return {headers}

  }



  // get aRecipeDetails
    aRecipeDetails(recipeId:any){
      return this.http.get(`${this.server_url}/recipes/${recipeId}/view`,this.appendToken())
    }
    // getRelatedRecipes

    getRelatedRecipesAPI(cuisine:any){
      return this.http.get(`${this.server_url}/relatableCuisine?cuisine=${cuisine}`,this.appendToken())
    }

    // downloadrecipe
    downloadRecipeApi(recipeId:string,reqBody:any){
       return this.http.post(`${this.server_url}/download/${recipeId}/Recipe`,reqBody,this.appendToken())
    }

    // saverecipes
     saveRecipeApi(recipeId:string,reqBody:any){
       return this.http.post(`${this.server_url}/save/${recipeId}/recipes`,reqBody,this.appendToken())
    }

    // save user api
     getUserSaveRecipeApi(){
       return this.http.get(`${this.server_url}/getsavedrecipes`,this.appendToken())
    }

    deleteSaveRecipeAPI(id:string){
      return this.http.delete(`${this.server_url}/delete/${id}/recipes`,this.appendToken())
    }

    getDownloadRecipes(){
      return this.http.get(`${this.server_url}/getDownloadRecipe`,this.appendToken())
    }

    
    editUserDetailsAPI(reqBody:any){
      return this.http.post(`${this.server_url}/user/edit`,reqBody,this.appendToken())
    }
   

    getallUserListapi(){
      return this.http.get(`${this.server_url}/getallUsers`,this.appendToken())
    }

     getalldownloadListapi(){
      return this.http.get(`${this.server_url}/getalldownload`,this.appendToken())
    }
   
    getAllTestimonyapi(){
      return this.http.get(`${this.server_url}/getalltestimony`,this.appendToken())
    }

      updateStatusTestimony(id:string,status:string){
      return this.http.get(`${this.server_url}/update/${id}/testimony?status=${status}`,this.appendToken())
    }

      getAllApprovedTestimonyapi(){
      return this.http.get(`${this.server_url}/getallApprovedtestimony`)
    }

      addNewrecipeapi(reqBody:any){
      return this.http.post(`${this.server_url}/addNewRecipe`,reqBody,this.appendToken())
    }

     editNewrecipeapi( id:any,reqBody:any){
      return this.http.put(`${this.server_url}/edit/${id}/NewRecipe`,reqBody,this.appendToken())
    }
   

    deleteRecipeapi(id:string){
      return this.http.delete(`${this.server_url}/delete/${id}/Recipe`,this.appendToken())

    }

    // get download data to highchart
    getChartData(){
    this.getalldownloadListapi().subscribe((res:any)=>{
    let downloadArrayList:any=[]
   let outPut:any = {}
   res.forEach((items:any)=>{
    let cuisine = items.recipeCuisine
    let currentCount = items.count
    if(outPut.hasOwnProperty(cuisine)){
      outPut[cuisine] += currentCount
    }else{
      outPut[cuisine] = currentCount
    }
   })
   for(let cuisine in outPut){
    downloadArrayList.push({name:cuisine,y:outPut[cuisine]})
   }
   localStorage.setItem("chart",JSON.stringify(downloadArrayList))
      
    })
}

  
}
