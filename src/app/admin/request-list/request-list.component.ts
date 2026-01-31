import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-request-list',
  standalone:false,
  templateUrl: './request-list.component.html',
  styleUrl: './request-list.component.css'
})
export class RequestListComponent {

  allTestimony:any =[]

  constructor(private api:ApiService){}

  ngOnInit(){
   this.getAllTestimony()
  }
  

  getAllTestimony(){
    this.api.getAllTestimonyapi().subscribe((res:any)=>{
      this.allTestimony=res
      console.log(this.allTestimony);
      
    })
  }

  updateTestimonyStatus(id:string,status:string){
      this.api.updateStatusTestimony(id,status).subscribe((res:any)=>{
        this.getAllTestimony()
      })
  }

}
