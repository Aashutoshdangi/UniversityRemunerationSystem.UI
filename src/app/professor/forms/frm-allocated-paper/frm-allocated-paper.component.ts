import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { IAllotment } from 'src/app/shared/models/IAllotment';
import{Router} from '@angular/router';
import { Subscription } from 'rxjs';
import { ApiService } from 'src/app/shared/APIs/api.service';
import { ApiUrls } from 'src/app/shared/APIs/api-urls';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { CommonService } from 'src/app/shared/services/common.service'; 
import { AllotmentInfoDialogComponent } from '../allotment-info-dialog/allotment-info-dialog.component'; 
import { IMarks } from 'src/app/shared/models/IMarks';
import { MatRadioChange } from '@angular/material/radio';
import { PaymentInfoDialogComponent } from '../payment-info-dialog/payment-info-dialog.component'; 
import { FormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-frm-allocated-paper',
  templateUrl: './frm-allocated-paper.component.html',
  styleUrls: ['./frm-allocated-paper.component.css']
})
export class FrmAllocatedPaperComponent implements OnInit,OnDestroy {
  EnableMarksPunching:boolean=false;
  session:any;
  dtAllotment:any;
  AllotedDataSource:any;
  ReceivedDataSource:any;
  SubmittedDataSource:any;
  submitCount:number=0;
  
  AllotmentColumns:string[]=['Sr.No.','AllotmentNo','SubjectDesc','BundleCode','Action'];
  ReceivedColumns:string[]=['Sr.No.','AllotmentNo','SubjectDesc','BundleCode','Status','Action'];
  SubmittedColumns:string[]=['Sr.No.','AllotmentNo','SubjectDesc','BundleCode','Status'];
  @ViewChild(MatPaginator) paginator?:MatPaginator

  _subscription:Subscription[]=[];
  constructor(private common:CommonService,private router:Router,private api:ApiService,private dialog:MatDialog) { 
    this.common.professorRights();
    this.session=this.common.session;    
    console.log(this.session)
    
  }

  ngOnInit(): void {
 
    this.common.showSquareLoader(true);
    this.GetAllotment();   
    this.common.showSquareLoader(false); 
  }

  GetAllotment():void{  
this.session;
    let obj:IAllotment={
      Ind:3,
      UnivCode:this.session.UnivCode,
      AcademicYear:this.session.AcademicYear,
      ProfessorID:this.session.UserID,
    }
 
    this._subscription.push(
      this.api.apiPostDataSet(obj,ApiUrls.allotmentActivity).subscribe((res: any) => {               
        if (res != null && Object.keys(res).length > 0) {

          this.dtAllotment = res.Table;   
          let allted=this.dtAllotment.filter((el:any)=>{return el.IsAlloted==true && el.IsReceived==false && el.IsSubmitted==false})
          let received=this.dtAllotment.filter((el:any)=>{return el.IsAlloted==true && el.IsReceived==true && el.IsSubmitted==false})
          let submitted=this.dtAllotment.filter((el:any)=>{return el.IsAlloted==true && el.IsReceived==true && el.IsSubmitted==true})
          this.AllotedDataSource=new MatTableDataSource(allted);
          this.ReceivedDataSource=new MatTableDataSource(received);
          this.SubmittedDataSource=submitted;
          this.submitCount=submitted.length;      
          this.AllotedDataSource.paginator=this.paginator;
        }
      })
    );
  }
  receive(item:IAllotment):void{

    const dialogRef = this.common.showPopupMsg('Are you sure want to receive allotment ?',4,'371px','Yes','No');    
    dialogRef.afterClosed().subscribe(result => {
      if (result == 1) { 
        let obj:IAllotment={
          Ind:4,          
          AllotmentID:item.AllotmentID, 
          UnivCode:this.session.UnivCode 
        }
        this._subscription.push(
          this.api.apiPostDataSet(obj, ApiUrls.allotmentActivity).subscribe((res: any) => {                   
            if(res != null && Object.keys(res).length > 0) {
              if(res.Table[0].Result==1){
                this.GetAllotment();
              }
              this.common.showPopupMsg(res.Table[0].ResultMsg,res.Table[0].Result,'330px');                                
            }
            else{
              this.common.showPopupMsg('Internal Server Error',0,'300px');               
            }
          })
        );
      }
    });    
  }


  Reject(item:IAllotment):void{
  
    const dialogRef = this.common.showPopupMsg('Are you sure want to Return allotment ?',4,'371px','Yes','No');    
    dialogRef.afterClosed().subscribe(result => {
      if (result == 1) { 
        let obj:IAllotment={
          Ind:6,          
          AllotmentID:item.AllotmentID, 
          UnivCode:this.session.UnivCode 
        }
        //debugger;
        this._subscription.push(
          this.api.apiPostDataSet(obj, ApiUrls.allotmentActivity).subscribe((res: any) => {                   
            if(res != null && Object.keys(res).length > 0) {
             // debugger;
              if(res.Table[0].Result==1){
              //  debugger;
                this.GetAllotment();
              }
              this.common.showPopupMsg(res.Table[0].ResultMsg,res.Table[0].Result,'330px');                                
            }
            else{
              this.common.showPopupMsg('Internal Server Error',0,'300px');               
            }
          })
        );
      }
    });    
  }
  RejectReason(item: IAllotment): void {

    const dialogRef = this.common.showWriteReasonMsg(
      'Are you sure you want to return the allotment?',
      4,
      '400px',
      'Yes',
      'No',
     true, // showTextbox
    );
    
    
    dialogRef.afterClosed().subscribe(result => {
    
      if(result.reason == null && result.reason ==''){
         
        return;
      }
      if (result?.result === 1) {
        var reason = result.reason;
    
     
        // Use the reason in your object or API call
        console.log('Reason entered:', reason);
        let obj:IAllotment={
          Ind:6,          
          AllotmentID:item.AllotmentID, 
          UnivCode:this.session.UnivCode,
          ReasonMsg: reason,
        }
        this._subscription.push(
          this.api.apiPostDataSet(obj, ApiUrls.allotmentActivity).subscribe((res: any) => {                   
            if(res != null && Object.keys(res).length > 0) {
             // debugger;
              if(res.Table[0].Result==1){
              //  debugger;
                this.GetAllotment();
              }
              this.common.showPopupMsg(res.Table[0].ResultMsg,res.Table[0].Result,'330px');                                
            }
            else{
              this.common.showPopupMsg('Internal Server Error',0,'300px');               
            }
          })
        );
      }
    });
  }

  SubmitPunching(event:MouseEvent,el:any){     
    debugger;   
    //To Stop the row click from this button
    event.stopPropagation();
    const dialogRef = this.common.showPopupMsg('Are you sure want to submit ?',4,'311px','Yes','No');    
    dialogRef.afterClosed().subscribe(res=>{
      if(res==1)
      {
    debugger;   

        let obj:IMarks={
          Ind:4,
          UnivCode:this.session.UnivCode,
          ExamCD:el.ExamCD,      
          AllotmentNo:el.AllotmentNo,
          SubCD:el.SubCD,
          BundleCD:el.BundleCD,         
          ProfessorID:this.session.UserID,
          AcademicYear:this.session.AcademicYear,
        };
    debugger;   
        
        this._subscription.push(
          this.api.apiPostDataSet(obj,ApiUrls.marksPunchActivity).subscribe(res=>{           
            if(res!=null && Object.keys(res).length>0){
              this.common.showPopupMsg(res.Table[0].ResultMsg,res.Table[0].Result,'320px');                          
              if(res.Table[0].Result==1){              
                this.GetAllotment(); 
    debugger;   

              }
            }else{
              this.common.showToastMsg('Something went wrong.',0);
            }
        },error=>{
          this.common.showToastMsg('Server not responding...',0);
        })
        );
      }
    });      
    //}
  }


  
  SubmitToUniversity(event:MouseEvent,el:any){   

    //To Stop the row click from this button
    event.stopPropagation();
    const dialogRef = this.common.showPopupMsg('Are you sure want to submit ?',4,'311px','Yes','No');    
    dialogRef.afterClosed().subscribe(res=>{
      if(res==1)
      {
        let obj:IMarks={
          Ind:5,
          UnivCode:this.session.UnivCode,
          ExamCD:el.ExamCD,      
          AllotmentNo:el.AllotmentNo,
          SubCD:el.SubCD,
          BundleCD:el.BundleCD,         
          ProfessorID:this.session.UserID,
          AcademicYear:this.session.AcademicYear,
        };
        
        this._subscription.push(
          this.api.apiPostDataSet(obj,ApiUrls.marksPunchActivity).subscribe(res=>{           
            if(res!=null && Object.keys(res).length>0){
              this.common.showPopupMsg(res.Table[0].ResultMsg,res.Table[0].Result,'320px');                          
              if(res.Table[0].Result==1){              
                this.GetAllotment(); 
              }
            }else{
              this.common.showToastMsg('Something went wrong.',0);
            }
        },error=>{
          this.common.showToastMsg('Server not responding...',0);
        })
        );
      }
    });      
    //}
  }
  

  punch(element:any){
  
    this.router.navigate(['./professor/marks-punching']);
    sessionStorage.setItem('punchObj',JSON.stringify(element));
  }
  view(allotmentObj:any){
    const dialogRef= this.dialog.open(AllotmentInfoDialogComponent,{
      disableClose:true,
      width:'600px',  
      data:allotmentObj,                            
    });
  }
  onRdbChange(event:MatRadioChange):void{  
    if(event.value==2){
      this.SubmittedDataSource=this.dtAllotment.filter((el:any)=>{return el.IsSubmitted==true && el.IsPaid==true});      
    }else if(event.value==3){
      this.SubmittedDataSource=this.dtAllotment.filter((el:any)=>{return el.IsSubmitted==true && el.IsPaid==false});
    }else{
      this.SubmittedDataSource=this.dtAllotment.filter((el:any)=>{return el.IsSubmitted==true});
    }
  }
  ViewPaymentDetails(item:any):void{
    const dialogRef= this.dialog.open(PaymentInfoDialogComponent,{
      disableClose:true,
      width:'600px',  
      data:item,                            
    });
  }
  ngOnDestroy(): void {
    this.api.unSubscribe(this._subscription);
  }
}