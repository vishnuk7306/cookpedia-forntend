import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-download-list',
  standalone:false,
  templateUrl: './download-list.component.html',
  styleUrl: './download-list.component.css'
})
export class DownloadListComponent {

  downloadDetails:any=[]
  constructor(private api:ApiService){}

  ngOnInit(){
   this.getAlldownload()
  }

  getAlldownload(){
     this.api.getalldownloadListapi().subscribe((res:any)=>{
      this.downloadDetails=res
      console.log(this.downloadDetails);
      
     })
  }

}
