import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonService } from 'src/app/shared/services/common.service';
import { ApiService } from 'src/app/shared/APIs/api.service';
import { ApiUrls } from 'src/app/shared/APIs/api-urls';
import { Subscription } from 'rxjs';
import { IAccount } from 'src/app/shared/models/IAccount';
import { MatSelect } from '@angular/material/select';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { MatDialog } from '@angular/material/dialog';
import { PaymentDialogComponent } from '../payment-dialog/payment-dialog.component'; 
import { IUser } from 'src/app/shared/models/IUser';
import { exit } from 'process';

@Component({
  selector: 'app-frm-payment',
  templateUrl: './frm-payment.component.html',
  styleUrls: ['./frm-payment.component.css']
})
export class FrmPaymentComponent implements OnInit,OnDestroy {
  readonly session: IUser;
  msg=['',0];
  dtSubmitAllocation:any;
  dtPartPayment:any;
  dtPaidPartPayment:any;

  Result:number=0;
  GridSubmitAllocation:any;
  GridSubmitAllocationGroupBy:any;
  readonly unpaidGridColumns=['Cbk','Sr.No.','AllotmentNo','ProfessorName','Amount'];
  readonly paidGridColumns=['Sr.No.','AllotmentNo','ProfessorName','Amount'];
  readonly PartPaymentColumns=['Cbk','Sr.No.','ProfessorName','Amount', 'PartPayment','Change','Action'];

  // ispaid =
  // 1
  // isRemainingAmount =
  // 1
  // PaidAmount =
  // 10
  // ProfessorID =
  // 5
  // ProfessorName =
  // 'ASHISH KADAM'
  // RemainingAmount =
  // 12
  // TotalAmount =
  // 22

  readonly PaidPartPaymentColumns: string[]  =['Sr.No.','ProfessorName','TotalAmount', 'PaidAmount','RemainingAmount'];

  PartAmount?:number;
  //ExamCD,AllotmentNo,Amount,ispaid,ProfessorID,ProfessorName
  IsbtnSelectAll:boolean = false;
  IsCbkSelectOne:boolean = false;

  ProfessorID!:number;
  dtProfessor:any;  
  _subscriptions:Subscription[]=[];

  constructor(private common:CommonService,private api:ApiService,private dialog:MatDialog) {    
    common.accountRights();
    this.session =this.common.session;
   }

  ngOnInit(): void {
    this.common.showLoader(true);
    this.getSubmittedAllotment();
    this.common.showLoader(false);
  }

  getSubmittedAllotment():void{
    let obj:IAccount={
      Ind:25, //1
      UnivCode:this.session.UnivCode,
      AcademicYear:this.session.AcademicYear,
      PaymentDate:new Date('1900-01-01')
    }
    this._subscriptions.push(
      this.api.apiPostDataSet(obj,ApiUrls.accountActivity).subscribe((res:any)=>{
        if(res!=null && Object.keys(res).length>0){ 
       
          this.GridSubmitAllocation=[...this.dtSubmitAllocation]=res.Table;
          this.dtProfessor=res.Table1 
          this.GridSubmitAllocationGroupBy = res.Table2
         
        }
      })
    )
  }

toggleEdit(element: any) {

 let A = Number(element.PartPayment);
 let B = Number(element.Amount);


if(A>B){
var  aashu =Number(element.PartPayment); ;
const dialogRef = this.common.showPopupMsg("PartPayment Cant More then total",0,'350px');           
dialogRef.afterClosed().subscribe((r:number)=>{
  if(this.Result==1){
    
   
  }
})
}

else{
  element.isEditing = !element.isEditing;

}
    
  }
  toggleEditCancel(element: any) {

    element.PartPayment = null;
    element.isEditing = !element.isEditing;
    
  }

  onPartPaymentChange(event: any, element: any) {

    element.PartPayment =  Number(event.target.value);
  }
  
  btnPartPayAll(){
 
    let selected=[...this.dtPartPayment?.filter((el:any)=>{return el.checked==true})]; 
    if (selected.some(el => 'PartPayment' in el)) {
      selected.map((el: any) => {
        console.log(el.PartPayment);
      });
    }
    else{

    }
    if(selected.length===0){
      this.msg=['Select atleast 1 Professor !!',0];
      return;
    }

    let obj:IAccount={
      Ind:5,
      UnivCode:this.session.UnivCode,
      AcademicYear:this.session.AcademicYear,
      PaymentDate:  new Date(),
      // PaymentMode:this.ctrl['PaymentMode'].value,
      // PaymentNo:this.ctrl['PaymentNo'].value,
      // Amount:this.ctrl['Amount'].value,
      // Remark:this.ctrl['Remark'].value,
      dtAmount:selected.map(el=>{return {AllotmentNo:el.ProfessorID,Amount:el.PartPayment?el.PartPayment:el.Amount }})
      
    }
 
      debugger;
    this._subscriptions.push(
      this.api.apiPostDataSet(obj,ApiUrls.accountActivity).subscribe((res:any)=>{
        if(res!=null && Object.keys(res).length>0){       
          this.Result= res.Table[0].Result;     
          const dialogRef = this.common.showPopupMsg(res.Table[0].ResultMsg,res.Table[0].Result,'350px');           
          dialogRef.afterClosed().subscribe((r:number)=>{
            if(this.Result==1){
              this.dtPartPayment = [];
              //this.dialog.closeAll();
              this.dialog.getDialogById("paymentDialog")?.close(1)
            }
          })
        }
      })
    )

    
  }

  btnSelectAll(){
    this.IsbtnSelectAll =true;
    // debugger;
    // var start = 0;
    // var count = this.dtPartPayment.length;
    // count.forEach;{
    //   this.dtPartPayment[start].checked =    true;
    //   start++;
    // }
    for (let i = 0; i < this.dtPartPayment.length; i++) {
      this.dtPartPayment[i].checked = true;
    }
    // this.dtPartPayment.forEach(item => {
    //   item.checked = true;
    // });
  }
  btnUnselectAll(){
    this.IsbtnSelectAll =false;
    // debugger;
    // var start = 0;
    // var count = this.dtPartPayment.length;
    // count.forEach;{
    //   this.dtPartPayment[start].checked =    true;
    //   start++;
    // }
    for (let i = 0; i < this.dtPartPayment.length; i++) {
      this.dtPartPayment[i].checked = false;
    }
    // this.dtPartPayment.forEach(item => {
    //   item.checked = true;
    // });
  }



  PartpayNow(element: any) {

let selected=[...this.dtPartPayment?.filter((el:any)=>{return el.ProfessorID==element.ProfessorID})];   
     this.PartAmount = element.PartPayment? element.PartPayment:element.Amount;
   
     this.dtPartPayment = this.dtPartPayment?.map((el: any) => {
      if (el.ProfessorID === element.ProfessorID) {
        return {
          ...el,
          PartPayment: element.PartPayment ?  element.PartPayment :element.Amount  // Add new column
        };
      }
      return el;
    });
    const dialogRef=this.dialog.open(PaymentDialogComponent,{
      width: '800px',    
      disableClose:true,
      id:"paymentDialog",
   
      data:selected.map(el=>{return {AllotmentNo:el.ProfessorID,Amount:this.PartAmount}})
    });      
    dialogRef.afterClosed().subscribe(res=>{       
      if(res==1)
        this.getSubmittedAllotment();
    });

    console.log('Payment data:', element);
  }

  onProfessorChange(id:MatSelect):void{

    this.GridSubmitAllocation=this.dtSubmitAllocation.filter((el:any)=>{return el.ProfessorID==id});
  }
  onProfessorPartpayment(id:MatSelect):void{
    debugger;
    this.GridSubmitAllocation=this.dtSubmitAllocation.filter((el:any)=>{return el.ProfessorID==id});
  }

  onCbkChange(event:MatCheckboxChange){   

if(this.IsCbkSelectOne === true){
  let index=this.dtPartPayment.findIndex((el:any)=>{return el.ProfessorID==event.source.value});
  this.dtPartPayment[index].checked=event.checked;  
}
else{
    let index=this.GridSubmitAllocation.findIndex((el:any)=>{return el.AllotmentID==event.source.value});
    this.GridSubmitAllocation[index].checked=event.checked;    
  }
}
  onPayNow():void{    
    this.msg=[];

    let selected=[...this.GridSubmitAllocation?.filter((el:any)=>{return el.checked==true})];   

    if(selected.length>0){
      const dialogRef=this.dialog.open(PaymentDialogComponent,{
        width: '800px',    
        disableClose:true,
        id:"paymentDialog",
        data:selected.map(el=>{return {  AllotmentID:el.AllotmentID, AllotmentNo:el.AllotmentNo,Amount:el.Amount  }})
      });      
      dialogRef.afterClosed().subscribe(res=>{       
        if(res==1)
          this.getSubmittedAllotment();
      });
    }else{
      this.msg=['Select atleast 1 Allotment !!',0];
    }
  }
  clear():void{
    this.ProfessorID=0;    
    this.IsCbkSelectOne = false;
    this.GridSubmitAllocation=[...this.dtSubmitAllocation];
    this.GridSubmitAllocation=this.GridSubmitAllocation.map((el:any)=> {el.checked=false;return el});
    this.msg=[];
  }


  PartPayment(){
    let obj:IAccount={
      Ind:4,
      UnivCode:this.session.UnivCode,
      AcademicYear:this.session.AcademicYear,
     PaymentDate: new Date(),
      // PaymentMode:this.ctrl['PaymentMode'].value,
      // PaymentNo:this.ctrl['PaymentNo'].value,
      // Amount:this.ctrl['Amount'].value,
      // Remark:this.ctrl['Remark'].value,
      //dtAmount:selected.map(el=>{return {AllotmentNo:el.ProfessorID,Amount:el.PartPayment?el.PartPayment:el.Amount }})
      
    }

    this._subscriptions.push(
      this.api.apiPostDataSet(obj,ApiUrls.accountActivity).subscribe((res:any)=>{
        if(res!=null && Object.keys(res).length>0){       
          //this.Result= res.Table;  

          this.dtPartPayment = res.Table;
          this.dtPaidPartPayment = res.Table1
          this.IsCbkSelectOne = true;
   
         
        }
      })
    )




  }



  ngOnDestroy(): void {
    this.api.unSubscribe(this._subscriptions);
  }
}
