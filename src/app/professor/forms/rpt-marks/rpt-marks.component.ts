import { Component, OnInit } from '@angular/core';
import { SafeResourceUrl } from '@angular/platform-browser';
import { ApiService } from 'src/app/shared/APIs/api.service';
import { CommonService } from 'src/app/shared/services/common.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-rpt-marks',
  templateUrl: './rpt-marks.component.html',
  styleUrls: ['./rpt-marks.component.css']
})
export class RptMarksComponent implements OnInit {

  rptUrl:SafeResourceUrl='';
  constructor(private api:ApiService,private router:Router,private common:CommonService) {        
    this.common.showSquareLoader(true);
    let HT=sessionStorage.getItem("HT");
    HT=JSON.parse(HT!);    
    if(HT!=null){
      this.rptUrl = this.api.callReport(HT);
    } 
  }

  ngOnInit(): void {        
    this.common.showSquareLoader(false,1.5);
  }

  goBack():void{
    this.router.navigate(['./professor/marks-punching']);
    sessionStorage.removeItem('HT');
  }


}
