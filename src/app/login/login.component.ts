import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import{ApiService} from 'src/app/shared/APIs/api.service';
import{CommonService} from 'src/app/shared/services/common.service';
import{ApiUrls} from 'src/app/shared/APIs/api-urls';

interface ILogin {
  Ind: number;
  LoginID: string;
  LoginPassword: string;
}
interface INodalLogin {
  Ind: number;
  EmailID: string;
  LoginPassword: string;
}

interface IAcademicYear{
  AcademicYear:number;
  AcademicSession:string;
}
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})

export class LoginComponent implements OnInit,OnDestroy { 
  msg:any[]=['',0];
  rippleHidden:boolean;  
  dtAcademicYear:IAcademicYear[]=[];
  frmAcademic!:FormGroup;
  loginForm!:FormGroup;
  isPass: boolean = true;
  _subscriptions:Subscription[]=[];  
  constructor(private api: ApiService, private router: Router,private common:CommonService) {
    this.router.canceledNavigationResolution = 'computed'; //To disable browser page navigation
    this.rippleHidden=true;    
  }
  ngOnInit(): void {
    this.setControls();
  }


// loginType: 'college' | 'nodal' = 'college'; // default

// setLoginType(type: 'college' | 'nodal') {

//   this.loginType = type;
// }


toUppper(ctrl: string): void {

  const control = this.loginForm.get(ctrl);
  if (control && control.valid && control.value) {
    control.setValue(control.value.toUpperCase());
  }
}

  setControls():void{


    this.loginForm = new FormGroup({
      LoginID: new FormControl('', [Validators.required]),
      LoginPassword: new FormControl('', [Validators.required]),
    });
    this.frmAcademic=new FormGroup({
      AcademicYear:new FormControl('',[Validators.required])
    })
  }
  login():void {   

    // if( this.loginType =='college') {
  
    this.rippleHidden =false;
    let obj: ILogin = { 
      Ind: 1, 
      LoginID: this.loginForm?.value.LoginID, 
      LoginPassword: this.loginForm?.value.LoginPassword
    };  

      this._subscriptions.push(
      this.api.apiPostDataSet(obj, ApiUrls.userActivity).subscribe(data => {            
        if (data!=null && data.Table.length > 0) {         
          if (data.Table[0].hasOwnProperty('UserID')) {
        
            this.msg=['',0]            
            sessionStorage.clear();
            sessionStorage.setItem('userTemp', btoa(JSON.stringify(data.Table[0])));  
            this.dtAcademicYear=data.Table1;           
            this.frmAcademic?.controls['AcademicYear'].setValue(this.dtAcademicYear[0].AcademicYear);
    

          }
          else{
            this.msg=[data.Table[0].ResultMsg,0]         
          }          
        }
        else{
          this.common.showToastMsg('Internal Server Error.',0,0);         
        }
        this.rippleHidden =true;
      },error=>{       
        this.rippleHidden =true;
        this.common.showToastMsg('Server not responding ...',0,0)       
      }));    
   
    
    // else if ( this.loginType =='nodal') {
  
    // this.rippleHidden =false;
    // let obj: INodalLogin = { 
    //   Ind: 5, 
    //   EmailID: this.loginForm?.value.LoginID, 
    //   LoginPassword: this.loginForm?.value.LoginPassword
    // };       
    //   this._subscriptions.push(
    //   this.api.apiPostDataSet(obj, ApiUrls.NodalActivity).subscribe(data => {            
    //     if (data!=null && data.Table.length > 0) {
    
    //       if (data.Table[0].CollegeID !==null) {
        
    //         this.msg=['',0]            
    //         sessionStorage.clear();
    //         sessionStorage.setItem('NodalTemp', btoa(JSON.stringify(data.Table[0])));  
    //         this.dtAcademicYear=data.Table1;           
    //         this.frmAcademic?.controls['AcademicYear'].setValue(this.dtAcademicYear[0].AcademicYear);
    //       }
    //       else{
    //         this.msg=[data.Table[0].ResultMsg,0]         
    //       }          
    //     }
    //     else{
    //       this.common.showToastMsg('Internal Server Error.',0,0);         
    //     }
    //     this.rippleHidden =true;
    //   },error=>{       
    //     this.rippleHidden =true;
    //     this.common.showToastMsg('Server not responding ...',0,0)       
    //   }));    



    // }

    // else{
    //   this.common.showToastMsg('Please Select Login Type ...',0,0)   
    // }
  }
  applySettings():void{  


    let tmp:any=sessionStorage.getItem('userTemp');
    //let tmpnodal:any=sessionStorage.getItem('NodalTemp');


    if(tmp !=null){
      tmp=JSON.parse(atob(tmp));
      sessionStorage.clear();
      if(tmp!=null){

        let obj=this.dtAcademicYear.filter((el:any)=>{return this.frmAcademic?.controls['AcademicYear'].value==el.AcademicYear})[0];
        tmp= Object.assign(obj,tmp);      
        sessionStorage.setItem('user', btoa(JSON.stringify(tmp))); 
        let url=tmp.UserTypeID==1?'admin':tmp.UserTypeID==2?'mis':tmp.UserTypeID==3?'account' :tmp.UserTypeID==4?'professor': 'nodal';
        this.router.navigate([url]);
     
      }

    }

    // if(tmpnodal !=null){

    // tmpnodal =JSON.parse(atob(tmpnodal));
    // sessionStorage.clear();

    // if(tmpnodal!=null){
 
    //   let obj=this.dtAcademicYear.filter((el:any)=>{return this.frmAcademic?.controls['AcademicYear'].value==el.AcademicYear})[0];
    //   tmpnodal= Object.assign(obj,tmpnodal);      
    //   sessionStorage.setItem('nodal', btoa(JSON.stringify(tmpnodal))); 
    //   //  let url= 'nodal';
    //   //  this.router.navigate([url]);
    //   this.router.navigate(['/nodal']); // relative route
    //  // this.router.navigate(['nodal']);
    //   ///this.router.navigate(['/nodal']);
    //     //this.router.navigate(['frm-nodal-prof-match']);
    // }
    // }
   
  
   
    
  }
  get f() {
    return this.loginForm?.controls;
  }
  onLoginIdChange():void{
    this.f['LoginID'].setValue(this.f['LoginID'].value?.trim());
  }
  ngOnDestroy(): void {
    this.api.unSubscribe(this._subscriptions);
  }
}
