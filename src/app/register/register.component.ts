import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../services/api.service';
import {  Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  registerForm : FormGroup

  constructor(private fb:FormBuilder,private api:ApiService, private router:Router){
    this.registerForm=this.fb.group({
      username:["",[Validators.required,Validators.pattern("[a-zA-Z ]*")]],
      email:["",[Validators.required,Validators.email]],
      password:["",[Validators.required,Validators.pattern("[a-zA-Z0-9]*")]]
    })
  }
   
  addRegister(){
    if(this.registerForm.valid){
      // data feach from form
      const username = this.registerForm.value.username
      const email = this.registerForm.value.email
      const password= this.registerForm.value.password
      // api call
       this.api.addRegisterUserAPI({username,email,password}).subscribe({
        next:(res:any)=>{
            alert(`welcome ${res.username} please login...` )
            this.router.navigateByUrl("/login")
            this.registerForm.reset()
        },
        error:(responce:any)=>{
          alert(responce.error)
          this.registerForm.reset()
        }
       })



    }else{
      alert("invalid form")
    }
  }


}
