// import { Component, Inject  , OnInit} from '@angular/core';
// import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

// @Component({
//   selector: 'app-reason-message',
//   templateUrl: './reason-message.component.html',
//   styleUrls: ['./reason-message.component.css']
// })
// export class ReasonMessageComponent implements OnInit {

//   reason: string = '';

//   constructor(
//     public dialogRef: MatDialogRef<ReasonMessageComponent>,
//     @Inject(MAT_DIALOG_DATA) public data: any
//   ) {}

//   onConfirm(): void {
//     this.dialogRef.close({ result: 1, reason: this.reason });
//   }

//   onCancel(): void {
//     this.dialogRef.close({ result: 0 });
//   }
//   // constructor() { }

//   ngOnInit(): void {
//   }

// }
import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { CommonService } from 'src/app/shared/services/common.service'; 



@Component({
  selector: 'app-reason-message',
  templateUrl: './reason-message.component.html',
  styleUrls: ['./reason-message.component.css']
})
export class ReasonMessageComponent {
  reason: string = '';
  isReasonInvalid: boolean = true;
  constructor(
    public dialogRef: MatDialogRef<ReasonMessageComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,private common:CommonService,
  ) {

  }

  

  // onConfirm(): void {
  //   debugger;
  //   if (!this.reason || this.reason.trim() === '') {
  //     return;
  //   }
  //   // if(this.reason == null && this.reason == ''){

  //   //   return;
  //   // }
  //   else{
  //     this.dialogRef.close({ result: 1, reason: this.reason });

  //   }
  // }
  onReasonChange(value: string): void {
    debugger;
    this.reason = value;
    this.isReasonInvalid = !value || value.trim() === '';
  }
  onConfirm(): void {
   
    if (!this.reason || this.reason.trim() === '') {
    const dialogRef = this.common.showPopupMsg('Please Enter Reason.... !',4,'311px','Yes','No');    

      return;
    }
    this.dialogRef.close({ result: 1, reason: this.reason });
  }

  onCancel(): void {
    this.dialogRef.close({ result: 0 });
  }
}
