import { Component, Inject, OnInit } from '@angular/core';
import * as XLSX from 'xlsx';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { ApiService } from 'src/app/shared/APIs/api.service';
import { ApiUrls } from 'src/app/shared/APIs/api-urls';
import { MessageComponent } from 'src/app/shared/components/message/message.component';
import { IExamSubject } from 'src/app/shared/models/IExamSubject';
import { CommonService } from 'src/app/shared/services/common.service';

export interface DialogData {
  // ExamType?:number,  // CourseType?:number,  // ExamNo?:number,  // FinalYear?:boolean,
  ExamCD?: number;
  ExamName?: string;
  ExamShortName?: string;
  RefExamCode?: string;
}
@Component({
  selector: 'app-frm-import-excel',
  templateUrl: './frm-import-excel.component.html',
  styleUrls: ['./frm-import-excel.component.css']
})
export class FrmImportExcelComponent implements OnInit {
  isFileSelected:boolean=false;
  isImported:boolean=false;
  ExcelData:any;
  readonly session:any;
  msg:any[]=[];
  isSuccess:number=0;
  constructor(private router: Router, private api: ApiService,
    public dialogRef: MatDialogRef<MessageComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData,private common:CommonService) {
      this.common.adminRights();
      this.session = this.common.session;    
  }

  ngOnInit(): void {
  }
  ReadFile(event: any): void {
    //debugger
    this.msg = [];
    this.isFileSelected = event.target.files.length > 0 ? true : false;
    this.isImported = false;
    this.ExcelData = [];
    event.target.files;
    const target: DataTransfer = <DataTransfer>(event.target);
    if (target.files.length !== 1) throw new Error('Cannot use multiple files');
    const reader: FileReader = new FileReader();
    reader.onload = (e: any) => {
      /* read workbook in binary form */
      const bstr: string = e.target.result;
      const wb: XLSX.WorkBook = XLSX.read(bstr, { type: 'binary' });
      /* grab first sheet name */
      const wsname: string = wb.SheetNames[0];
      //data in Unformatted form
      const ws: XLSX.WorkSheet = wb.Sheets[wsname];
      //type AOA = any[][];
      /* save data : Formatting and Storing data*/
      this.ExcelData = (XLSX.utils.sheet_to_json(ws, { header: 1 }));
      //this.GridExamSubjects=new MatTableDataSource(this.ExcelData);     
    };   
    reader.readAsBinaryString(target.files[0]);    
  }  
  ImportExcel(){   
    //debugger
   const ColumnsInExcel:string[]=['SubjectCode','SubjectName','SubjectShortName','TotalTheoryPaper','TheoryPaperName','TheoryPaperNo','MaximumMarks','AmountPerCopy'];  
   if(this.ExcelData.length>0)
   {      
     if(this.ExcelData[0].length==ColumnsInExcel.length)
     {
         if(JSON.stringify(this.ExcelData[0])===JSON.stringify(ColumnsInExcel)){         
           let arrValidated=[];
           for (let i=0;i<this.ExcelData.length;i++) {           
            let excelRow=this.ExcelData[i];
            if(excelRow[0]=="SubjectCode"){
             continue;
            } 
            let res=this.validateExcelData(excelRow);
            if(res!='true'){
              this.msg=[res+' at row no: '+(i+1),0];
              return
            }
            res=this.nextValidation(excelRow,arrValidated);
            if(res!='true'){
              this.msg=[res+' at row no: '+(i+1),0];
              return
            }

             let o = {
               SubCode: 0,
               UnivCode: parseInt(this.session.UnivCode),
               ExamCD: this.data.ExamCD,
               UnivSubCode: excelRow[0],               
               SubjectDesc: excelRow[1],
               SubjectShortDesc: excelRow[2],
               ThPaperNo: parseInt(excelRow[5]),
               MaxMarks: parseInt(excelRow[6]),
               AmtPerCopy: excelRow[7],
               ThPaperDesc: excelRow[4],
               TotalThPaper: parseInt(excelRow[3]),               
             }       
             arrValidated.push(o);         
           }           
           if(arrValidated.length>0){ 
            let plObj:IExamSubject={
              Ind:3,
              UnivCode:this.session.UnivCode,
              ExamCD:this.data.ExamCD,
              ExamName:this.data.ExamName,
              ExamShortName:this.data.ExamShortName,
              RefExamCode:this.data.RefExamCode,
              AcademicYear:this.session.AcademicYear,
              dtSubject:arrValidated
             }            
             this.api.apiPostDataSet(plObj,ApiUrls.examSubActivity).subscribe((res)=>{                             
               this.isSuccess =res.Table[0].Result
               this.isFileSelected=res.Table[0].Result==1?false:true;
               this.msg=[res.Table[0].ResultMsg,res.Table[0].Result]            
             })                
           }else{
            this.msg=['No record found.',0];           
           }                        
         }else{
          this.msg=['Columns name  not matched.',0];          
         }
     }
     else{
       let msg=this.ExcelData[0].length>ColumnsInExcel.length?'Extra No. of Columns found in Excel File.':'Less no. of columns found in Excel file.';         
       this.msg=[msg,0];
     }      
   }
   else{
    this.msg=['Excel File is Empty.',0];  
   }  
 }
 validateExcelData(row:any):string{  
   let status:string='';
   //Univ SubCode
  let ptrn=new RegExp(/^(?!0.*$).[A-Za-z0-9\-]*$/);
  if(row[0]?.trim()?.length>0 && ptrn.test(row[0])){
    status='true';
  }else{
    return 'Invalid Subject Code';
  }
  //SubName
  if(row[1]?.trim()?.length>0){
    status='true';
  }else{
    return 'Invalid Subject Name';
  }
  //Total Theory Paper No.
  ptrn=new RegExp(/^[1-6]{1}$/);
  if(ptrn.test(row[3])){
    status='true';
  }else{
    return 'Invalid total theory paper';
  }
  //Theory Paper Name
  if(row[4]?.trim()?.length>0){
    status='true';
  }else{
    return 'Invalid theory paper name';
  }
  //Theory Paper No.
  ptrn=new RegExp(/^[1-6]{1}$/);
  if(ptrn.test(row[5]) && row[5]<=row[3]){
    status='true';
  }  
  else{
    return 'Invalid theory paper no.';
  }
  //Maximum Marks
  ptrn=new RegExp(/^[1-9][0-9]*$/);
  if(ptrn.test(row[6]) && row[6]<=999){
    status='true';
  }  
  else{
    return 'Invalid maximum marks';
  }
  //Amount Per Copy   ----^\d+(\.\d{1,2})?$/
  ptrn=new RegExp(/^(?:1|[1-9]\d*)(?:\.(?!.*000)\d+)?$/);  
  if(ptrn.test(row[7]) && row[7]<=99999){
    status='true';
  }  
  else{
    return 'Invalid amount';
  }  
  return status;
 }
 nextValidation(row:any,arrValidated:any):string{
  //debugger
  let status:string='';
   let subObj = {
     UnivSubCode: row[0]?.trim()?.toUpperCase(),
     SubjectDesc: row[1]?.trim()?.toUpperCase(),
     SubjectShortDesc: row[2]?.trim()?.toUpperCase(),
     TotalThPaper: row[3],
     ThPaperDesc: row[4]?.trim()?.toUpperCase(),
     ThPaperNo: row[5],
     MaxMarks: row[6],
     AmtPerCopy: row[7]
   }
    let sub =arrValidated.find((el:any)=>{return el.SubjectDesc?.toUpperCase()==subObj.SubjectDesc});
    if(sub!=null && sub.UnivSubCode!=subObj.UnivSubCode){
       return 'Subject Code or Name mismatched ';
    }
    sub =arrValidated.filter((r:any)=>{return r.SubjectDesc?.toUpperCase()==subObj.SubjectDesc});
    let maxTotalPaper=Math.max(...sub.map((o:any) => o.TotalThPaper));
    let minTotalPaper=Math.min(...sub.map((o:any) => o.TotalThPaper));
    if(sub.length>0 && (maxTotalPaper!=minTotalPaper ||maxTotalPaper!=subObj.TotalThPaper) ){
      return 'Total theory paper no. mismatched of '+subObj.SubjectDesc;
    }
    sub =arrValidated.find((r:any)=>{return r.UnivSubCode?.toUpperCase()==subObj.UnivSubCode && (r.ThPaperDesc?.toUpperCase()==subObj.ThPaperDesc||r.ThPaperNo==subObj.ThPaperNo)});
    if(sub!=null && Object.keys(sub).length>0){
      return 'Duplicate theory paper name/no. found ';
    }    
    else{
      status='true';
    }
    return status;
 }
}
