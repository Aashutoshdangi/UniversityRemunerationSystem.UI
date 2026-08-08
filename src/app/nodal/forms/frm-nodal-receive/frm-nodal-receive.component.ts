//import { Component, OnInit } from '@angular/core';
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
import { IMarks } from 'src/app/shared/models/IMarks';
import { MatRadioChange } from '@angular/material/radio';
import { FormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { FormGroup, FormControl, Validators } from '@angular/forms';

import { INodalCopyAllotment } from 'src/app/shared/models/INodalCopyAllotment';
import { MatRadioGroup } from '@angular/material/radio';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { AllotmentInfoDialogComponent } from 'src/app/professor/forms/allotment-info-dialog/allotment-info-dialog.component'
// import { AllotmentInfoDialogComponent } from 'professor/forms/allotment-info-dialog/allotment-info-dialog.component'; 





@Component({
  selector: 'app-frm-nodal-receive',
  templateUrl: './frm-nodal-receive.component.html',
  styleUrls: ['./frm-nodal-receive.component.css']
})
export class FrmNodalReceiveComponent implements OnInit {
  session:any;
  msg=['',0];
  _subscription:Subscription[]=[];
  dtRecievedCheckedBundle:any;
  AllotmentRecievedColumns:string[]=['Sr.No.','AllotmentNo','SubjectDesc','BundleCode','Status','Action'];
  ReceivedColumns:string[]=['Sr.No.','AllotmentNo','SubjectDesc','BundleCode', 'Status', 'Action'];

  CheckedCopyDataSource:any;
  ReceivedDataSource:any;
  SubmittedDataSource:any;
  submitCount:number=0;
  @ViewChild(MatPaginator) paginator?:MatPaginator
  //@ViewChild('radioGroupRef') radioGroup?: MatRadioGroup;
  
 constructor( private common:CommonService,private router:Router,private api:ApiService,private dialog:MatDialog ) { 
    this.common.nodalRights();
    this.session=this.common.session;    
    console.log(this.session)
   
    
  }
 
  ngOnInit(): void {
    this.common.showSquareLoader(true);
    this.GetRecievedAllotment(); 
   
    
    this.common.showSquareLoader(false); 
  }

  someMethodToChangeValueWithoutRefresh() {
    //this.radioGroup.value = 2; // for example, set to 'Pending'
  }
  receive(item:IAllotment):void{

    const dialogRef = this.common.showPopupMsg('Are you sure want to receive allotment ?',4,'371px','Yes','No');    
    dialogRef.afterClosed().subscribe(result => {
      if (result == 1) { 
        let obj:IAllotment={
          Ind:7,          
          AllotmentID:item.AllotmentID, 
          UnivCode:this.session.UnivCode 
        }
        this._subscription.push(
          this.api.apiPostDataSet(obj, ApiUrls.allotmentActivity).subscribe((res: any) => {                   
            if(res != null && Object.keys(res).length > 0) {
              if(res.Table[0].Result==1){
                this.GetRecievedAllotment();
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
  view(allotmentObj:any){

    const dialogRef= this.dialog.open(AllotmentInfoDialogComponent,{
      disableClose:true,
      width:'600px',  
      data:allotmentObj,                            
    });
  }


  SubmitToUniversity(event:MouseEvent,el:any){   

    //To Stop the row click from this button
    event.stopPropagation();
    const dialogRef = this.common.showPopupMsg('Are you  want Final Submit To University ?',4,'311px','Yes','No');    
    dialogRef.afterClosed().subscribe(res=>{
      if(res==1)
      {
        let obj:IMarks={
          Ind:6,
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
                this.GetRecievedAllotment(); 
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
  onRdbChange(event:MatRadioChange):void{  

    if(event.value==2){
      this.ReceivedDataSource=this.dtRecievedCheckedBundle.filter((el:any)=>{return el.IsNodalRecieved===true  && el.IsUnversityCheckedRecieved == false});      
    }else if(event.value==3){
      this.ReceivedDataSource=this.dtRecievedCheckedBundle.filter((el:any)=>{return el.IsNodalRecieved===true && el.IsUnversityCheckedRecieved == true});
    }else{
      this.ReceivedDataSource=this.dtRecievedCheckedBundle.filter((el:any)=>{return el.IsNodalRecieved===true});
    }

  
  }


  GetRecievedAllotment():void{

      this.msg=[];
       //this.session.UnivCode;
       var cid = this.session.CollegeID ;
      let obj:INodalCopyAllotment={
        Ind:16,
        UnivCode:this.session.UnivCode,
        AcademicYear:this.session.AcademicYear,
        
        CollegeID:cid,
      }

      this._subscription.push(
        this.api.apiPostDataSet(obj, ApiUrls.NodalCopyallotmentActivity).subscribe((res: any) => {       
          if (res != null && Object.keys(res).length > 0) {
 
           // this.dtRecievedCheckedBundle = res.Table;


          //  IsNodalRecieved
            this.dtRecievedCheckedBundle = res.Table;   
            //let allted = this.dtRecievedCheckedBundle;

            let allted=this.dtRecievedCheckedBundle.filter((el:any)=>{return el.IsNodalRecieved==false })
            let received=this.dtRecievedCheckedBundle.filter((el:any)=>{return el.IsNodalRecieved == true})
            let submitted=this.dtRecievedCheckedBundle.filter((el:any)=>{return el.IsAlloted==true && el.IsReceived==true && el.IsSubmitted==true})
            this.CheckedCopyDataSource=new MatTableDataSource(allted);
            this.ReceivedDataSource=new MatTableDataSource(received);
            this.SubmittedDataSource= new MatTableDataSource(submitted);
            this.submitCount=submitted.length;      
            this.CheckedCopyDataSource.paginator=this.paginator;
           
          }
        })
      )
    }
    

}
