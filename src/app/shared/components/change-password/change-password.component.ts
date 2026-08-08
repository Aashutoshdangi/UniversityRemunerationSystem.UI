import { Router } from '@angular/router';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { IUser } from 'src/app/shared/models/IUser';
import { ApiService } from 'src/app/shared/APIs/api.service';
import { ApiUrls } from 'src/app/shared/APIs/api-urls';
import { CommonService } from 'src/app/shared/services/common.service';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { INodal } from '../../models/INodal';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.css']
})
export class ChangePasswordComponent implements OnInit,OnDestroy {
  // public passwordPtrn:string=`^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{4,}$`;
  isPass:boolean[]=[true,true,true];
  session:any;
  _subscriptions:Subscription[]=[];
  constructor(private api:ApiService,private route:Router,private dialog:MatDialog,private common:CommonService) {     
    
    
    // this.session=sessionStorage.getItem("user");

    // if(this.session!=null){
    //   this.session=atob(this.session);
    //   this.session=JSON.parse(this.session);
    // }
    // else{
    //   this.route.navigate(['/login']);
    // }

    const userSession = sessionStorage.getItem("user");
    const nodalSession = sessionStorage.getItem("nodal");

    let sessionData: any = userSession ? userSession : nodalSession;
  
    if (sessionData) {
      try {
   
        sessionData = JSON.parse(atob(sessionData));
        this.session = sessionData;
      } catch (e) {
        console.error("Session parsing error", e);
        this.route.navigate(['/login']);
      }
    } else {
      this.route.navigate(['/login']);
    }

  }

  ngOnInit(): void {
  }

  changePassword(formData:any){
    debugger;
    const userSession = sessionStorage.getItem("user");
    if(userSession !== '' && userSession !== null ){


      if(this.session.UserTypeID = 5 ){
        let obj:INodal={
          Ind:6,
          EmailID:this.session.LoginID  ,
          LoginPassword:formData.value.LoginPassword,
          NewPassword:formData.value.NewPassword
        }   
        this._subscriptions.push(
        this.api.apiPostDataSet(obj,ApiUrls.NodalActivity).subscribe(res=>{

          if(res!=null && res.Table.length>0){        
            let status=res.Table[0].Result;
            const dialogRef=this.common.showPopupMsg(res.Table[0].ResultMsg,status,'328px');
            if(status==1){
              dialogRef.afterClosed().subscribe(re=>{
                this.dialog.closeAll();
              })
            }
          }
          else{
            this.common.showPopupMsg("Something went wrong.",0,'250px');        
          }
        }));
       }
   else{

    let obj:IUser={
      Ind:2,
      LoginID:this.session.LoginID ,
      LoginPassword:formData.value.LoginPassword,
      NewPassword:formData.value.NewPassword
    }   
    this._subscriptions.push(
    this.api.apiPostDataSet(obj,ApiUrls.userActivity).subscribe(res=>{
      if(res!=null && res.Table.length>0){        
        let status=res.Table[0].Result;
        const dialogRef=this.common.showPopupMsg(res.Table[0].ResultMsg,status,'328px');
        if(status==1){
          dialogRef.afterClosed().subscribe(re=>{
            this.dialog.closeAll();
          })
        }
      }
      else{
        this.common.showPopupMsg("Something went wrong.",0,'250px');        
      }
    }));
  }
}

      
  }
  ngOnDestroy(): void {
    this.api.unSubscribe(this._subscriptions);
  }
}

