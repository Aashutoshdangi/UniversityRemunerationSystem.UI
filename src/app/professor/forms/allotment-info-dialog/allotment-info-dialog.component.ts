import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MessageComponent } from 'src/app/shared/components/message/message.component';
import { IUser } from 'src/app/shared/models/IUser';
import { CommonService } from 'src/app/shared/services/common.service';
// import { MessageComponent } from 'src/app/commonForms/message/message.component';
export interface DialogData {
  AllotmentID?: number,
  AllotmentNo:number,
  ExamCode?: number,
  ExamName?: string,
  ProfessorName?: string,
  CollegeName?: string,
  SubCode?: number,
  SubjectDesc?: string,
  ThPaperDesc?: string,
  ThPaperNo?: number,
  MaxMarks?: number,
  BundleID?: 0,
  BundleCode?: string,
  NoOfCopiesInBundle?: number,
  IsAlloted?: boolean,
  IsReceived?: boolean,
  IsSubmitted?: boolean,
  AllotmentDate:Date,
DispatchInd:number;
  UnivDispatchDate?:Date;
  UnivDispatchBy?:number;
  UnivVehicleNo?:string;
  UnivBilty?:string;
}

@Component({
  selector: 'app-allotment-info-dialog',
  templateUrl: './allotment-info-dialog.component.html',
  styleUrls: ['./allotment-info-dialog.component.css']
})
export class AllotmentInfoDialogComponent implements OnInit {
  session:IUser;
  
  constructor(private common:CommonService,
    public dialogRef: MatDialogRef<MessageComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData,) { 

   this.session=this.common.session;
  }

  ngOnInit(): void {
    //console.log(this.data);
     //this.common.getSession();
  }

}
