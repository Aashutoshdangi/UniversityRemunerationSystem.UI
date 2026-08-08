import { Component, Inject, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA,MatDialog } from '@angular/material/dialog';
import { Subscription } from 'rxjs';
import { IAccount } from 'src/app/shared/models/IAccount';
import { ApiService } from 'src/app/shared/APIs/api.service';
import { CommonService } from 'src/app/shared/services/common.service'; 
import { ApiUrls } from 'src/app/shared/APIs/api-urls';
import { IUser } from 'src/app/shared/models/IUser';

export interface DialogData {
  AllotmentNo:number;
  Amount:number;
}

@Component({
  selector: 'app-payment-dialog',
  templateUrl: './payment-dialog.component.html',
  styleUrls: ['./payment-dialog.component.css']
})
export class PaymentDialogComponent implements OnInit {

  frmPayment!:FormGroup;
  readonly session: IUser;
  Result:number=0;
  readonly maxDate=new Date();
  private _subscriptions: Subscription[]=[];
  
  constructor(public dialogRef: MatDialogRef<PaymentDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData[],
    private fb:FormBuilder,
    private api:ApiService,private dialog:MatDialog,private common:CommonService) { 
      common.accountRights();
      this.session=common.session;
    }

  ngOnInit(): void {
    this.setControls();   
  }
  setControls():void{

    this.frmPayment=this.fb.group({
      PaymentDate:['',Validators.required],
      PaymentMode:['',Validators.required],
      PaymentNo:['',Validators.required],      
      Amount:['',Validators.required],
      Remark:['',Validators.required]
    });
    this.ctrl['Amount'].setValue(this.sumAmount());
    this.ctrl['Amount'].disable();
  }
  sumAmount(): string {    
    
    let total: number = 0;   
    this.data.forEach((el: DialogData) => {     
      total += el.Amount;
    })
    return total.toFixed(3);
  }  
  onSavePayment():void{   
   

    if(this.frmPayment.valid){ 

      let obj:IAccount={
        Ind:2,
        UnivCode:this.session.UnivCode,
        AcademicYear:this.session.AcademicYear,
        PaymentDate:this.common.toIsoDate(this.ctrl['PaymentDate'].value._d),
        PaymentMode:this.ctrl['PaymentMode'].value,
        PaymentNo:this.ctrl['PaymentNo'].value,
        Amount:this.ctrl['Amount'].value,
        Remark:this.ctrl['Remark'].value,
        dtAmount:this.data
      }
      this._subscriptions.push(
        this.api.apiPostDataSet(obj,ApiUrls.accountActivity).subscribe((res:any)=>{
          if(res!=null && Object.keys(res).length>0){       
            this.Result= res.Table[0].Result;     
            const dialogRef = this.common.showPopupMsg(res.Table[0].ResultMsg,res.Table[0].Result,'350px');           
            dialogRef.afterClosed().subscribe((r:number)=>{
              if(this.Result==1){
                //this.dialog.closeAll();
                this.dialog.getDialogById("paymentDialog")?.close(1)
              }
            })
          }
        })
      )
    }
  }
  get ctrl(){
    return this.frmPayment.controls;
  }
}
