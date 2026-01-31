import { Component } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-profile',
  imports: [HeaderComponent , FooterComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {

getDownloadRecipeDetails:any=[]
profileImage:string = "https://static.vecteezy.com/system/resources/previews/020/765/399/original/default-profile-account-unknown-icon-black-silhouette-free-vector.jpg"

  constructor(private api:ApiService){}

  ngOnInit(){
   
    this.getDownloadRecipes()
     const userPic = JSON.parse(sessionStorage.getItem("user")|| "")
     if(userPic.profilePic){
          this.profileImage = userPic.profilePic
     }
  }


getDownloadRecipes(){
   this.api.getDownloadRecipes().subscribe((res:any)=>{
         this.getDownloadRecipeDetails=res
         console.log(this.getDownloadRecipeDetails);
         
   })
}

getFile(event:any){
  let uploadedProfilePic = event.target.files[0]
  let fr = new FileReader()
  fr.readAsDataURL(uploadedProfilePic)
  fr.onload= (event:any)=>{
     console.log(event.target.result);
     this.profileImage=event.target.result
  }
 

}

updateprofile(){
   this.api.editUserDetailsAPI({profilePic:this.profileImage}).subscribe((res:any)=>{
    sessionStorage.setItem("user",JSON.stringify(res))
    this.profileImage = res.profilePic
    alert("profile updated successfully")
  })
}




}
