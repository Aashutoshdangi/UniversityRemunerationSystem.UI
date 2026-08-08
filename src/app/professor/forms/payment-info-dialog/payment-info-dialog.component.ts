import { Component, OnInit,Inject } from '@angular/core';
import { MatDialogRef,MAT_DIALOG_DATA } from '@angular/material/dialog';

export interface DialogData {
  AllotmentID:number,
  AllotmentNo?:number,
  PaymentDate?:Date,
  PaymentNo?:string,
  PaymentMode?:string,
  RatePerCopy:number,
  Amount?:number,  
  Remark?:string,
BundleCode?:string
}
@Component({
  selector: 'app-payment-info-dialog',
  templateUrl: './payment-info-dialog.component.html',
  styleUrls: ['./payment-info-dialog.component.css']
})
export class PaymentInfoDialogComponent implements OnInit {

  constructor(
    public dialogRef: MatDialogRef<PaymentInfoDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData) { }

  ngOnInit(): void {    
    //console.log(this.data);
  }

}
