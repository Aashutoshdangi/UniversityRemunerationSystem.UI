import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';
export interface DialogData {
  title?: string;
  content?: string;
  btnYesValue?:string;
  btnNoValue?:string;  
  status?:number;
}
@Component({
  selector: 'app-message',
  templateUrl: './message.component.html',
  styleUrls: ['./message.component.css']
})
export class MessageComponent implements OnInit {

  constructor(
    public dialogRef: MatDialogRef<MessageComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData,
  ) {
    //debugger
    //console.log(data);
  }
  onNoClick(): void {
    this.dialogRef.close();
  }
  ngOnInit(): void {
  }


  
}
