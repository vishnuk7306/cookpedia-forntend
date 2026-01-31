import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-user-list',
  standalone:false,
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css'
})
export class UserListComponent {

  userDetails:any = []
constructor(private api:ApiService){}


ngOnInit(){
  this.getAllUsers()
}

getAllUsers(){
  this.api.getallUserListapi().subscribe((res:any)=>{
   this.userDetails=res
   console.log(this.userDetails);
   
  })
}

}
