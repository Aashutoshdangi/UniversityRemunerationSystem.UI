// import { Injectable } from '@angular/core';
// import { MatSnackBar } from '@angular/material/snack-bar';
// import { NgxSpinnerService } from 'ngx-spinner';
// import { MatDialog, MatDialogRef } from '@angular/material/dialog';
// import { MessageComponent } from '../components/message/message.component';
// import { Router } from '@angular/router';
// import { BehaviorSubject } from 'rxjs';

// @Injectable({
//   providedIn: 'root'
// })
// export class CommonService {
//   //session:any;
//   session: any = null; 
//   private loadingSubject = new BehaviorSubject<boolean>(false);
//   public loading$ = this.loadingSubject.asObservable();

//   constructor(private toast:MatSnackBar,private loader:NgxSpinnerService,private dialog:MatDialog,private router:Router) { }
//   getSession():void{
    
//     this.session = sessionStorage.getItem("user") ;    //?  sessionStorage.getItem("user") :sessionStorage.getItem("nodal") 
//     if(this.session!=null||this.session!=''){
//         this.session=atob(this.session);
//         this.session=JSON.parse(this.session);  


//     }
//     else{
//       this.router.navigate(['/login']);
//     }
//   }

//   // getSession(): void {
     
//   //   var sessionData = sessionStorage.getItem('user');
//   //   if (sessionData && sessionData !== '') {
//   //     try {
//   //       var decoded = atob(sessionData);
//   //       this.session = JSON.parse(decoded);
//   //       decoded = '';
//   //       sessionData = '';
//   //       sessionStorage.setItem('user', ''); // made new

//   //     } catch (error) {
//   //       console.error('Failed to parse session:', error);
//   //       this.session = null;
//   //       this.router.navigate(['/login']);
//   //     }
//   //   } else {
//   //     this.session = null;
//   //     this.router.navigate(['/login']);
//   //   }
//   // }
  

//   showToastMsg(msg: string, status: number, mt: number = 1): void {
//     let bgcolor = status == 0 ? 'bg-danger' : 'bg-success';
//     this.toast.open(msg, 'Close', {
//       duration: 3000,
//       verticalPosition: 'top',
//       horizontalPosition: 'end',
//       panelClass: [bgcolor, 'text-white', 'mt-' + mt]
//     });
//   }
//   showPopupMsg(msg:string,status:number,width:string='300px',btnYes:string='OK',btnNo:string=''):MatDialogRef<MessageComponent>{
//     const dialogRef = this.dialog.open(MessageComponent, {
//       width: width,
//       disableClose:false,     
//       data: {content: msg,btnYesValue:btnYes,btnNoValue:btnNo,status:status},
//     });
//     return dialogRef;
//   }
//   showLoader(status:boolean=true,seconds:number=0.6):void{    
//     if(status){
//       this.loader.show();
//     }else{
//       setTimeout(() => { this.loader.hide() }, seconds * 1000);
//     }
//   }  
//   showSquareLoader(status:boolean=true,seconds:number=0.6):void{
//     if(status){
//       this.loadingSubject.next(true);
//     }else{
//       setTimeout(() => { this.loadingSubject.next(false) }, seconds * 1000);
//     }
//   }
//   public preventKey(event: KeyboardEvent, pattern: string) {   
//     let r = new RegExp(pattern,'g');
//     let isValid=r.test(event.key);
//     if (isValid==false) {
//       event.preventDefault();
//     }
//   }
//   adminRights():void{ 
//     this.getSession();       
//     if(this.session.UserTypeID!==1){
//       this.showPopupMsg("You don't have permissions to access this page.",0);
//       this.router.navigate(['login']);      
//     }
//   }
//   misRights():void{
//     this.getSession(); 
//     if(this.session.UserTypeID!==2){
//       this.showPopupMsg("You don't have permissions to access this page.",0);
//       this.router.navigate(['login']);      
//     }
//   }
//   accountRights():void{
//     this.getSession(); 
//     if(this.session.UserTypeID!==3){
//       this.showPopupMsg("You don't have permissions to access this page.",0);     
//       this.router.navigate(['login']);     
//     }
//   }
//   professorRights():void{
//     this.getSession(); 
//     if(this.session.UserTypeID!==4){
//       this.showPopupMsg("You don't have permissions to access this page.",0);      
//       this.router.navigate(['login']);      
//     }
//   }

//  nodalRights():void{
//     this.getSession(); 
//     if(this.session.UserTypeID!==5){
//       this.showPopupMsg("You don't have permissions to access this page.",0);      
//       this.router.navigate(['login']);      
//     }
//   }
//   toIsoDate(dt:Date):Date{
//     const dateInd = dt; //Date in IND time zone
//     const timezoneOffset = dateInd.getTimezoneOffset() * 60000; // Convert to milliseconds
//     const isoDate = new Date(dateInd.getTime() - timezoneOffset);     //Date in ISO time zone 
//     return isoDate;
//   }
// }



import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { NgxSpinnerService } from 'ngx-spinner';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MessageComponent } from '../components/message/message.component';
import { ReasonMessageComponent } from '../components/reason-message/reason-message.component';

import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CommonService {
  session:any;
  private loadingSubject = new BehaviorSubject<boolean>(false);
  public loading$ = this.loadingSubject.asObservable();

  constructor(private toast:MatSnackBar,private loader:NgxSpinnerService,private dialog:MatDialog,private router:Router) { }
  getSession():void{
    this.session=sessionStorage.getItem("user");    
    if(this.session!=null||this.session!=''){
        this.session=atob(this.session);
        this.session=JSON.parse(this.session);                
    }
    else{
      this.router.navigate(['/login']);
    }
  }
  showToastMsg(msg: string, status: number, mt: number = 1): void {
    let bgcolor = status == 0 ? 'bg-danger' : 'bg-success';
    this.toast.open(msg, 'Close', {
      duration: 3000,
      verticalPosition: 'top',
      horizontalPosition: 'end',
      panelClass: [bgcolor, 'text-white', 'mt-' + mt]
    });
  }
  showPopupMsg(msg:string,status:number,width:string='300px',btnYes:string='OK',btnNo:string=''):MatDialogRef<MessageComponent>{
    const dialogRef = this.dialog.open(MessageComponent, {
      width: width,
      disableClose:false,     
      data: {content: msg,btnYesValue:btnYes,btnNoValue:btnNo,status:status},
    });
    return dialogRef;
  }

  showWriteReasonMsg(
    
    msg: string,
    status: number,
    width: string = '300px',
    btnYes: string = 'OK',
    btnNo: string = '',
    showTextbox: boolean = false
  ): MatDialogRef<ReasonMessageComponent> {
   
    return this.dialog.open(ReasonMessageComponent, {
      width: width,
      disableClose: false,
      
      data: {
        content: msg,
        status: status,
        btnYesValue: btnYes,
        btnNoValue: btnNo,
        showTextbox: showTextbox
        
      }
    });
  }
  


  showLoader(status:boolean=true,seconds:number=0.6):void{    
    if(status){
      this.loader.show();
    }else{
      setTimeout(() => { this.loader.hide() }, seconds * 1000);
    }
  }  
  showSquareLoader(status:boolean=true,seconds:number=0.6):void{
    if(status){
      this.loadingSubject.next(true);
    }else{
      setTimeout(() => { this.loadingSubject.next(false) }, seconds * 1000);
    }
  }
  public preventKey(event: KeyboardEvent, pattern: string) {   
    let r = new RegExp(pattern,'g');
    let isValid=r.test(event.key);
    if (isValid==false) {
      event.preventDefault();
    }
  }
  adminRights():void{ 
    this.getSession();       
    if(this.session.UserTypeID!==1){
      this.showPopupMsg("You don't have permissions to access this page.",0);
      this.router.navigate(['login']);      
    }
  }
  misRights():void{
    this.getSession(); 
    if(this.session.UserTypeID!==2){
      this.showPopupMsg("You don't have permissions to access this page.",0);
      this.router.navigate(['login']);      
    }
  }
  accountRights():void{
    this.getSession(); 
    if(this.session.UserTypeID!==3){
      this.showPopupMsg("You don't have permissions to access this page.",0);     
      this.router.navigate(['login']);     
    }
  }
  professorRights():void{
    this.getSession(); 
    if(this.session.UserTypeID!==4){
      this.showPopupMsg("You don't have permissions to access this page.",0);      
      this.router.navigate(['login']);      
    }
  }

   nodalRights():void{
    this.getSession(); 
    if(this.session.UserTypeID!==5){
      this.showPopupMsg("You don't have permissions to access this page.",0);      
      this.router.navigate(['login']);      
    }
  }
  toIsoDate(dt:Date):Date{
    const dateInd = dt; //Date in IND time zone
    const timezoneOffset = dateInd.getTimezoneOffset() * 60000; // Convert to milliseconds
    const isoDate = new Date(dateInd.getTime() - timezoneOffset);     //Date in ISO time zone 
    return isoDate;
  }
}
