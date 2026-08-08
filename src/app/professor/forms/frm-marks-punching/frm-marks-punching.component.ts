import { Component, OnInit } from '@angular/core';
import { FormControl,FormGroup,Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { IMarks } from 'src/app/shared/models/IMarks';
import { ApiService } from 'src/app/shared/APIs/api.service';
import { ApiUrls } from 'src/app/shared/APIs/api-urls';
import { CommonService } from 'src/app/shared/services/common.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-frm-marks-punching',
  templateUrl: './frm-marks-punching.component.html',
  styleUrls: ['./frm-marks-punching.component.css']
})
export class FrmMarksPunchingComponent implements OnInit {
  frmPunch:any;
  session:any;  
  Message:string='';
  MsgStatus:number=0;  
  dtPuncDetails:any[]=[];
  ddlBundle:any[]=[]; 
  objPunch:any;
  grdColumns:string[]=['Sr.No.','RollNo.','ObtainedMarks','Delete'];
  marksPunchDataSource:any[]=[];
  _subscription:Subscription[]=[];
  constructor(private api:ApiService,private common:CommonService,private router:Router) { 
    this.common.professorRights();
    this.session=this.common.session;
    let objPunch=sessionStorage.getItem('punchObj');
    if(objPunch!=null){
      this.objPunch=JSON.parse(objPunch);
    }
  }
  ngOnInit(): void {
    this.common.showSquareLoader(true);
    this.createForm();  
    this.GetPunchedDetails();     
    this.common.showSquareLoader(false);
  }
  createForm(){
    this.frmPunch=new FormGroup({
      ExamName:new FormControl(this.objPunch.ExamName,[Validators.required]),
      BundleCode:new FormControl(this.objPunch.BundleCode,[Validators.required]),
      ThPaperDesc:new FormControl(this.objPunch.ThPaperDesc,[Validators.required]),
      RollNo:new FormControl('',[Validators.required]),
      MaxMarks:new FormControl(this.objPunch.MaxMarks,[Validators.required]),
      ObtainedMarks:new FormControl('',[Validators.required]),            
    });
  }  
  GetPunchedDetails(){
    let obj:IMarks={
      Ind:2,
      ExamCD:this.objPunch.ExamCD,
      SubCD:this.objPunch.SubCD,
      BundleCD:this.objPunch.BundleCD,
      AllotmentNo:this.objPunch.AllotmentNo,
      UnivCode:this.session.UnivCode,      
      ProfessorID:this.session.UserID,
      AcademicYear:this.session.AcademicYear,
    };
    this._subscription.push(
      this.api.apiPostDataSet(obj,ApiUrls.marksPunchActivity).subscribe(res=>{
        if(res!=null && Object.keys(res).length>0){         
          this.marksPunchDataSource=this.dtPuncDetails=res.Table.filter((el:any)=>{return el.AllotmentNo==this.objPunch.AllotmentNo});         
        }
    },error=>{
      this.common.showToastMsg('Server not responding ...',0);
    })
    );
  }   
  validateObtainedMarks(input:any) {    
    const arrSpecialCase = ['A', 'ABS', 'U', 'UFM', 'CAN'];
    if (/^[0-9]+$/.test(input)) { // check if input is all digits
      return true;
    } else if (arrSpecialCase.includes(input.toUpperCase())) { // check if input matches special cases
      return true;
    } else {
      return false;
    }
  }
  Add(){  
    this.Message='';
    if(this.frmPunch.valid){
      let obj=this.dtPuncDetails.filter((el:any)=>{return el.AllotmentID==this.objPunch.AllotmentID && el.RollNo.toUpperCase()==this.frmPunch.controls.RollNo.value.toUpperCase()})      
      if(this.validateObtainedMarks(this.frmPunch.controls.ObtainedMarks.value)==false){
        this.ShowMessage('Invalid obtained marks.',0);
      }
      else if(obj.length>0){
        this.ShowMessage(`Roll No. ${this.frmPunch.controls.RollNo.value.toUpperCase()} already punched.`,0);
      }
      else{        
        let obj:IMarks={
          Ind:1,
          UnivCode:this.session.UnivCode,
          ExamCD:this.objPunch.ExamCD,
          SubCD:this.objPunch.SubCD,
          AllotmentNo:this.objPunch.AllotmentNo,
          BundleCD:this.objPunch.BundleCD,
          BundleCode:this.objPunch.BundleCode,
          RollNo:this.frmPunch.controls.RollNo.value,
          MaxMarks:this.objPunch.MaxMarks,         
          ObtainedMarks:this.frmPunch.controls.ObtainedMarks.value,
          dtMarksPunch:null,
          ProfessorID:this.session.UserID,
          AcademicYear:this.session.AcademicYear,
        };
        this._subscription.push(
          this.api.apiPostDataSet(obj,ApiUrls.marksPunchActivity).subscribe(res=>{           
            if(res!=null && Object.keys(res).length>0){
              this.common.showPopupMsg(res.Table[0].ResultMsg,res.Table[0].Result,'290px');                                     
              if(res.Table[0].Result==1){                             
                this.ctrl.RollNo.setValue('');
                this.ctrl.ObtainedMarks.setValue('');
                this.GetPunchedDetails();   
              }
            }else{
              this.ShowMessage('Something went wrong.',0);
            }
        },error=>{
          this.common.showToastMsg('Server not responding ...',0);
        })
        );              
      }
    };
  }  
  Save(){ 
    const dialogRef = this.common.showPopupMsg('Are you sure want to submit ?',4,'311px','Yes','No');    
    dialogRef.afterClosed().subscribe(res=>{
      if(res==1)
      {
        let obj:IMarks={
          Ind:4,
          UnivCode:this.session.UnivCode,
          ExamCD:this.objPunch.ExamCD,  
          SubCD:this.objPunch.SubCD,
          BundleCD:this.objPunch.BundleCD,
          AllotmentNo:this.objPunch.AllotmentNo,         
          ProfessorID:this.session.UserID,
          AcademicYear:this.session.AcademicYear,
        };        
        this._subscription.push(
          this.api.apiPostDataSet(obj,ApiUrls.marksPunchActivity).subscribe(res=>{           
            if(res!=null && Object.keys(res).length>0){
              this.common.showPopupMsg(res.Table[0].ResultMsg,res.Table[0].Result,'328px');                        
              if(res.Table[0].Result==1){
                this.objPunch.IsSubmitted=true;
                sessionStorage.setItem('punchObj',JSON.stringify(this.objPunch));              
                this.GetPunchedDetails();             
              }
            }else{
              this.common.showToastMsg('Something went wrong.',0);
            }
        },error=>{
          this.common.showToastMsg('Server not responding ...',0);
        })
        );
      }
    });         
  }  
  Delete(element:any) {
    this.Message='';
    let obj: IMarks = {
      Ind: 3,
      UnivCode: this.session.UnivCode,
      ExamCD: this.objPunch.ExamCD,    
       PunchID:element.PunchID,    
       ProfessorID: this.session.UserID,
       AcademicYear: this.session.AcademicYear,
    };
    this._subscription.push(
      this.api.apiPostDataSet(obj, ApiUrls.marksPunchActivity).subscribe(res => {    
        if (res != null && Object.keys(res).length > 0) {
          this.common.showPopupMsg(res.Table[0].ResultMsg,res.Table[0].Result,'300px');          
          if (res.Table[0].Result == 1) {                     
            this.GetPunchedDetails();
          }
        } else {
          this.common.showToastMsg('Something went wrong.', 0);
        }
      }, error => {
        this.common.showToastMsg('Server not responding ...', 0);
      }));
  }
  ShowMessage(msg:string,status:number=0){    
    this.Message=msg;
    this.MsgStatus=status;
  }
clearForm(){
  this.ctrl.RollNo.setValue('');
  this.ctrl.ObtainedMarks.setValue('');    
  this.ddlBundle=[];
  this.Message='';
}
  get ctrl(){
    return this.frmPunch.controls;
  }
  preventInvalidKey(event:any,pattern:any){
    this.common.preventKey(event,pattern);
  }
  number(str:string):number{
    return Number.parseInt(str);
  } 
  toUppper(ctrl:string):void{    
    this.Message='';
    this.ctrl[ctrl].setValue(this.ctrl[ctrl].value.trim().toUpperCase());
  }
  goBack(){
    this.router.navigateByUrl('professor/alloted-paper');
    sessionStorage.removeItem('punchObj');
  }
  printReport():void{
    let HT = {
      Ind: 1,
      RptName:'RptMarksList',      
      ExamCD: this.objPunch.ExamCD,
      ProfessorID:this.session.UserID,
      BundleCode:this.objPunch.BundleCode,
      UniversityName:this.session.UnivName,
      ExamSession:this.session.AcademicSession,
      UnivLogo:this.session.UnivLogo,
    }
    sessionStorage.setItem("HT",JSON.stringify(HT));
    this.router.navigate(['./professor/rpt-marks'])
  }
  
}

