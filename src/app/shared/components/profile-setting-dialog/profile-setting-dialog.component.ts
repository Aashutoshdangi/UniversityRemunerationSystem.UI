import { Component, OnDestroy, OnInit } from '@angular/core';
import { ApiService } from 'src/app/shared/APIs/api.service'; 
import { ApiUrls } from 'src/app/shared/APIs/api-urls';
import { IUser } from 'src/app/shared/models/IUser'; 
import { Subscription } from 'rxjs';
import { CommonService } from 'src/app/shared/services/common.service';

@Component({
  selector: 'app-profile-setting-dialog',
  templateUrl: './profile-setting-dialog.component.html',
  styleUrls: ['./profile-setting-dialog.component.css']
})
export class ProfileSettingDialogComponent implements OnInit,OnDestroy {
  session:any;
  _subscriptions:Subscription[]=[];
  constructor(private api:ApiService,private common:CommonService) { 
    this.session=this.common.session;
    this.common.adminRights();    
  }

  ngOnInit(): void {            

  }
  SaveSettings():void{
    let obj:IUser={
      Ind:9,
      UnivCode:this.session.UnivCode,
      IsDispatchRequired:this.session.IsDispatchRequired,  
      IsBundleMannual:this.session.IsBundleMannual,  
    }
    this._subscriptions.push(
    this.api.apiPostDataSet(obj,ApiUrls.userActivity).subscribe(res=>{
      if(res!=null && Object.keys(res).length>0){
        const dialogRef = this.common.showPopupMsg(res.Table[0].ResultMsg,res.Table[0].Result,'320px');        
        if (res.Table[0].Result == 1) {
          sessionStorage.setItem('user', btoa(JSON.stringify(this.session)));
          dialogRef.afterClosed().subscribe(res => {
            window.location.reload();
          });
        }
      }
      else{
        this.common.showPopupMsg('Internal Server Error',0,'300px');                
      }
    }));
  }
  ngOnDestroy(): void {
    this.api.unSubscribe(this._subscriptions);
  }
}
