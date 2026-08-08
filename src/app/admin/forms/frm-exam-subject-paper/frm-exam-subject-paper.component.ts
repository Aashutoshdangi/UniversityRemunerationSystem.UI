import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { ApiService } from 'src/app/shared/APIs/api.service';
import { ApiUrls } from 'src/app/shared/APIs/api-urls';
import { CommonService } from 'src/app/shared/services/common.service';
import { IExamSubject } from 'src/app/shared/models/IExamSubject'; 
import { FormGroup, FormControl } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { FrmImportExcelComponent } from '../frm-import-excel/frm-import-excel.component'; 
import { Observable} from 'rxjs';
import * as XLSX from 'xlsx';
import { IExam } from 'src/app/shared/models/IExam';

@Component({
  selector: 'app-frm-exam-subject-paper',
  templateUrl: './frm-exam-subject-paper.component.html',
  styleUrls: ['./frm-exam-subject-paper.component.css']
})
export class FrmExamSubjectPaperComponent implements OnInit,OnDestroy {   
  //ExamTypeText:string='';
  //CourseTypeText:string='';
  //FinalYearText:string='';    
  //---Multiselect Search Dropdown
  dropdownList = [{item_id:0,item_text:''}]; 
  ddlSearchDisable:boolean=false;
  ddlExamPlaceholder:string='-- Select Exam --';
  
  msg:any[]=[];
  IsImported:boolean=false;
  dtImportedPaper:any[]=[];
  dtImportedFilteredPaper:any[]=[];
  dtExam: IExam[]=[];
  dtExamFiltered!:Observable<IExam[]>;
  dtSubject: any;
  dtExamSubjects = [{ SubCD: 0, UnivCode: 0, ExamCD: 0, UnivSubCode: '', SubjectDesc: '', SubjectShortDesc: '', ThPaperNo: 0, MaxMarks: 0, AmtPerCopy: 0, ThPaperDesc: '', TotalThPaper: 0 }];//MinMarks: 0,
  GridExamSubjects: any
  frmGroup: any; 
  displayedColumns: any;
  isAdd: boolean = true;
  subjectindex: number = 0;
  enableSub: boolean = true; 
  readonly session: any;
  arrExamNo:number[]=[1,2,3,4,5,6,7,8,9,10];
  _subscriptions: any = [];
  constructor(private common: CommonService, private api: ApiService, private dialog: MatDialog, private cdr: ChangeDetectorRef) {
    this.common.adminRights();
    this.session = this.common.session;
    this.GrupInit();
    this.displayedColumns = ['Sr.No', 'UnivSubCode', 'SubjectDesc', 'ThPaperDesc', 'ThPaperNo', 'MaxMarks', 'AmtPerCopy', 'Edit', 'Delete']; //MinMarks
    this.GridExamSubjects = new MatTableDataSource();
  }

  ngOnInit(): void {    
    this.common.showLoader(true);
    this.getExamSubjects();      
    this.dtExamSubjects.splice(0, 1);
    this.common.showLoader(false);
  }
  GrupInit(): void {
    this.frmGroup = new FormGroup({
      ExamType:new FormControl(''),
      CourseType:new FormControl(''),
      ExamNo:new FormControl(''),
      FinalYearInd:new FormControl(''),
      ExamCD: new FormControl(),
      ExamName: new FormControl(''),
      ExamShortName: new FormControl(''),
      RefExamCode: new FormControl(''),
      UnivSubCode: new FormControl(''),
      SubjectName: new FormControl(''),
      SubjectShortName: new FormControl(''),
      TotalThPaper: new FormControl(''),
      ThPaperDesc: new FormControl(''),
      ThPaperNo: new FormControl(''),      
      MaxMarks: new FormControl(''),
      AmtPerCopy: new FormControl('')
    });    
  }  
  setExamNo():void{
    let exType=this.frmctrl['ExamType'].value;
    this.arrExamNo=exType==1?[1,2,3,4]:[1,2,3,4,5,6,7,8,9,10];    
  }
  ddlSearchSettings(){
    return {
      singleSelection: true,
      idField: 'item_id',
      textField: 'item_text',
      selectAllText: 'Select All',
      unSelectAllText: 'UnSelect All',
      itemsShowLimit: 3,
      allowSearchFilter: true,
      closeDropDownOnSelection:true
    };    
  }  
  getExamSubjects() {
    this.msg=[];    
    let obj:IExamSubject = {
      Ind:1,
      UnivCode:this.session.UnivCode
    };    
    this._subscriptions.push(
      this.api.apiPostDataSet(obj, ApiUrls.examSubActivity).subscribe((res) => {
        if (res != null && Object.keys(res).length > 0) {
          this.dtExam = res.Table;
          this.dtSubject = res.Table1;
          this.dropdownList = this.dtExam.map((el: any) => {
            let obj: any = {};
            obj.item_id = el.ExamCD;
            obj.item_text = el.ExamName;
            return obj;
          });          
        }
      })
    );
  }  
  displayExam(examCD: number ) {       
    this.msg=[];
    let data:any = this.dtExam.find((row: IExam) => { return row.ExamCD == examCD });    
    this.frmGroup.controls['ExamType'].setValue(data.ExamType);
    this.frmGroup.controls['CourseType'].setValue(data.CourseType);
    this.frmGroup.controls['ExamNo'].setValue(data.ExamNo);
    this.frmGroup.controls['FinalYearInd'].setValue(data.FinalYearInd);    
    this.frmGroup.controls['ExamCD'].setValue(data.ExamCD);
    this.frmGroup.controls['ExamName'].setValue(data.ExamName);
    this.frmGroup.controls['ExamShortName'].setValue(data.ExamShortName);
    this.frmGroup.controls['RefExamCode'].setValue(data.RefExamCode);
    
    this.ddlSearchDisable=true;   
     this.ddlExamPlaceholder=data.ExamName;
    this.dtExamSubjects = this.sortSubjects(this.dtSubject.filter((row: any) => { return row.ExamCD == data.ExamCD }));
    if (this.dtExamSubjects.length == 0) {
      this.msg=['Record not found.',0];     
    }
    this.BindGrid(this.dtExamSubjects);
    this.enableSub = false;
  } 
  sortSubjects(arrySub:any[]){
    return arrySub.sort((a, b) => {
      if (a.UnivSubCode !== b.UnivSubCode) {
        return a.UnivSubCode.localeCompare(b.UnivSubCode);
      }
      return a.ThPaperNo - b.ThPaperNo;
    });
  }
  BindGrid(dt: any) {    
    this.GridExamSubjects = new MatTableDataSource(this.sortSubjects(dt));
  }
  AddSubject(frm: any) {
    this.msg=[];
    frm.ExamCD = this.frmGroup.controls['ExamCD'].value;
    if (frm.ExamCD > 0) {
      this.frmGroup.controls["ExamCD"].disable();
    }
    let exIndex = this.dtExam.findIndex((ex: IExam) => { return (ex.ExamName?.toUpperCase() == frm.ExamName.toUpperCase()) && ex.ExamCD>0 });
    if ((frm.ExamCD == null || frm.ExamCD == 0||frm.ExamCD?.length==0) && exIndex >= 0) {     
      this.msg=['Duplicate exam record found.',0];
    }
    else {              
      let subIndex = this.dtExamSubjects.findIndex((ex: any) => { return ex.UnivSubCode == frm.UnivSubCode && (ex.ThPaperDesc?.toUpperCase() == frm.ThPaperDesc?.toUpperCase() || ex.ThPaperNo == frm.ThPaperNo)})
      let subThPaper = this.dtExamSubjects.filter((ex: any) => { return ex.UnivSubCode.toUpperCase() == frm.UnivSubCode.toUpperCase()});
      if(subThPaper.length>0 && subThPaper[0].SubjectDesc?.toUpperCase() != frm.SubjectName?.toUpperCase()){
        this.msg=['Subject name not matched with specified subject code.',0];
        return
      }
      if (subIndex >= 0) {
        this.msg=['Duplicate Theory Paper or No. found.',0];             
      }
      else if(subThPaper.length>=frm.TotalThPaper){
        this.msg=[`No. of Total Theory Paper can't be less or equals to No. of already exits Paper.`,0];        
      }
      else {
        if (frm.ExamCD == '' || frm.ExamCD == null) {
          let obj: IExam = {
            ExamType: this.frmctrl.ExamType.value,
            CourseType: this.frmctrl.CourseType.value,
            ExamNo: this.frmctrl.CourseType.value,
            FinalYearInd: this.frmctrl.FinalYearInd.value,
            ExamCD: 0,
            ExamName: frm.ExamName,
            ExamShortName: frm.ExamShortName,
            RefExamCode: frm.RefExamCode,
          };
          this.dtExam.push(obj);
        }
        let sub = {
          SubCD: 0,
          UnivCode: this.session.UnivCode,
          ExamCD: this.frmctrl.ExamCD.value == '' ? 0 : this.frmctrl.ExamCD.value,
          UnivSubCode: this.frmctrl.UnivSubCode.value,
          SubjectDesc: this.frmctrl.SubjectName.value,
          SubjectShortDesc: this.frmctrl.SubjectShortName.value,
          ThPaperNo: this.frmctrl.ThPaperNo.value,
          MaxMarks: this.frmctrl.MaxMarks.value,
          AmtPerCopy: Number.parseFloat(this.frmctrl.AmtPerCopy.value),
          ThPaperDesc: this.frmctrl.ThPaperDesc.value,
          TotalThPaper: this.frmctrl.TotalThPaper.value
        }
        let preLen = this.dtExamSubjects.length;
        this.dtExamSubjects.push(sub);
        if (preLen < this.dtExamSubjects.length) {
          this.dtExamSubjects = this.dtExamSubjects.map((obj: any) => {
            if (obj.UnivSubCode.toUpperCase() == this.frmctrl.UnivSubCode.value.toUpperCase()) {
              obj.TotalThPaper = frm.TotalThPaper;
            }
            return obj;
          });        
          this.BindGrid(this.dtExamSubjects);
          let SubCnt=this.dtExamSubjects.filter(el=>{return el.UnivSubCode==this.frmctrl.UnivSubCode.value}).length;
          if (frm.TotalThPaper > SubCnt) {
            const dialogRef = this.common.showPopupMsg('Theory paper added. Do you want to add more theory paper',4,'350px','Yes','No');            
            dialogRef.afterClosed().subscribe(result => {
              if (result == 1) {            
                this.frmGroup.get('ThPaperDesc').setValue('');
                this.frmGroup.get('ThPaperNo').setValue('');               
                this.frmGroup.get('MaxMarks').setValue('');
                this.frmGroup.get('AmtPerCopy').setValue('');
                this.enableSub = false;
              }
              else {
                this.frmGroup.get('UnivSubCode').setValue('');
                this.frmGroup.get('SubjectName').setValue('');
                this.frmGroup.get('SubjectShortName').setValue('');
                this.frmGroup.get('TotalThPaper').setValue('');
                this.frmGroup.get('ThPaperDesc').setValue('');
                this.frmGroup.get('ThPaperNo').setValue('');               
                this.frmGroup.get('MaxMarks').setValue('');
                this.frmGroup.get('AmtPerCopy').setValue('');
                this.enableSub = true;
              }
              this.frmGroup.controls["ExamCD"].disable();
            });
          }
          else {
            this.frmGroup.get('UnivSubCode').setValue('');
            this.frmGroup.get('SubjectName').setValue('');
            this.frmGroup.get('SubjectShortName').setValue('');
            this.frmGroup.get('TotalThPaper').setValue('');
            this.frmGroup.get('ThPaperDesc').setValue('');
            this.frmGroup.get('ThPaperNo').setValue('');
            this.frmGroup.get('MaxMarks').setValue('');
            this.frmGroup.get('AmtPerCopy').setValue('');
          }
        }
      }
    }
  }
  UpdateSubject(frm: any) {   
    this.msg=[];    
    let subThPaper = this.dtExamSubjects.filter((ex: any) => { return ex.UnivSubCode == frm.UnivSubCode});

    let subIndex = this.dtExamSubjects.findIndex((ex: any, index: number) => { return ex.UnivSubCode == frm.UnivSubCode && (ex.ThPaperDesc == frm.ThPaperDesc ||ex.ThPaperNo == frm.ThPaperNo) && index != this.subjectindex })
    if(subThPaper.length>0 && subThPaper[0].SubjectDesc?.toUpperCase() != frm.SubjectName?.toUpperCase()){
      this.msg=['Subject name not matched with specified subject code.',0];
      return
    }
    if (subIndex >= 0) {
      this.msg=['Duplicate Theory paper name or No. found',0];         
    }
    else if (subThPaper.length > frm.TotalThPaper) {
      this.msg=[`No. of Total Theory Paper can't be less to No. of already exits Paper.`,0];       
    }
    else {
      frm.ExamCD = this.frmGroup.controls.ExamCD.value;      
      let exIndex = this.dtExam.findIndex((ex: any) => { return ex.ExamCD == (frm.ExamCD.length==0?0:frm.ExamCD) });      
      if(exIndex>=0){
        this.dtExam[exIndex].ExamType = this.frmctrl.ExamType;
        this.dtExam[exIndex].CourseType = this.frmctrl.CourseType;
        this.dtExam[exIndex].ExamNo = this.frmctrl.ExamNo;
        this.dtExam[exIndex].FinalYearInd = this.frmctrl.FinalYearInd;
        this.dtExam[exIndex].ExamName = frm.ExamName;
        this.dtExam[exIndex].ExamShortName = frm.ExamShortName;
        this.dtExam[exIndex].RefExamCode = frm.RefExamCode;
      }      
      this.dtExamSubjects[this.subjectindex].UnivSubCode = frm.UnivSubCode;
      this.dtExamSubjects[this.subjectindex].SubjectShortDesc = frm.SubjectShortName;
      this.dtExamSubjects[this.subjectindex].SubjectDesc = frm.SubjectName;
      this.dtExamSubjects[this.subjectindex].ThPaperDesc = frm.ThPaperDesc;
      this.dtExamSubjects[this.subjectindex].ThPaperNo = frm.ThPaperNo;
      this.dtExamSubjects[this.subjectindex].MaxMarks = frm.MaxMarks;     
      this.dtExamSubjects[this.subjectindex].AmtPerCopy =  Number.parseFloat(frm.AmtPerCopy);
      this.dtExamSubjects[this.subjectindex].TotalThPaper = frm.TotalThPaper;
      this.msg=['Subject updated successfully',1];
      this.dtExamSubjects = this.dtExamSubjects.map((obj: any) => {
        if (obj.UnivSubCode.toUpperCase() == frm.UnivSubCode.toUpperCase()) {
          obj.TotalThPaper = frm.TotalThPaper;
        }
        return obj;
      });     
      this.BindGrid(this.dtExamSubjects);
      let SubCnt=this.dtExamSubjects.filter(el=>{return el.UnivSubCode==frm.UnivSubCode}).length;
      if (frm.TotalThPaper > SubCnt) {
        const dialogRef = this.common.showPopupMsg('Theory paper updated. Do you want to add more theory paper',4,'400px','Yes','No');       
        dialogRef.afterClosed().subscribe(result => {
          if (result == 1) {
            this.frmGroup.get('ThPaperDesc').setValue('');
            this.frmGroup.get('ThPaperNo').setValue('');           
            this.frmGroup.get('MaxMarks').setValue('');
            this.frmGroup.get('AmtPerCopy').setValue('');
          }
          else {
            this.frmGroup.get('UnivSubCode').setValue('');
            this.frmGroup.get('SubjectName').setValue('');
            this.frmGroup.get('SubjectShortName').setValue('');
            this.frmGroup.get('TotalThPaper').setValue('');
            this.frmGroup.get('ThPaperDesc').setValue('');
            this.frmGroup.get('ThPaperNo').setValue('');           
            this.frmGroup.get('MaxMarks').setValue('');
            this.frmGroup.get('AmtPerCopy').setValue('');
          }
          this.frmGroup.controls["ExamCD"]?.disable();
        });
      }
      else {
        this.frmGroup.get('UnivSubCode').setValue('');
        this.frmGroup.get('SubjectName').setValue('');
        this.frmGroup.get('SubjectShortName').setValue('');
        this.frmGroup.get('ThPaperDesc').setValue('');
        this.frmGroup.get('ThPaperNo').setValue('');
        this.frmGroup.get('TotalThPaper').setValue('');        
        this.frmGroup.get('MaxMarks').setValue('');
        this.frmGroup.get('AmtPerCopy').setValue('');
      }
      this.isAdd = true;
    }
    this.frmGroup.controls["ExamCD"]?.disable();
    this.enableSub = false;
  }
  DeleteSubject(index: any) {
    this.msg=[];
    let editIndex = localStorage.getItem('editSubIndex');
    if (editIndex == index) {
      this.frmGroup.get('UnivSubCode').setValue('');
      this.frmGroup.get('SubjectName').setValue('');
      this.frmGroup.get('SubjectShortName').setValue('');
      this.frmGroup.get('TotalThPaper').setValue('');
      this.frmGroup.get('ThPaperDesc').setValue('');
      this.frmGroup.get('ThPaperNo').setValue('');     
      this.frmGroup.get('MaxMarks').setValue('');
      this.frmGroup.get('AmtPerCopy').setValue('');
      this.isAdd = true;
    }
    let prev = this.dtExamSubjects.length;

    this.dtExamSubjects.splice(index, 1);
    if (prev > this.dtExamSubjects.length) {
      this.msg=['Subject deleted successfully',1];   
    }
    this.BindGrid(this.dtExamSubjects)
  }
  EditSubject(el: any, subIndex: number) {    
    this.msg=[];
    localStorage.setItem('editSubIndex', subIndex.toString());  
    if(this.frmctrl.ExamCD[0]?.item_id>0){
      let data = this.dtExam.find((row: any) => { return row.ExamCD == el.ExamCD });
      if (data != null) {
        this.frmGroup.get('ExamCD').setValue(data.ExamCD);
        this.frmGroup.get('ExamName').setValue(data.ExamName);
        this.frmGroup.get('ExamShortName').setValue(data.ExamShortName);
        this.frmGroup.get('RefExamCode').setValue(data.RefExamCode);
        this.frmGroup.get('UnivSubCode').setValue(el.UnivSubCode);
        this.frmGroup.get('SubjectName').setValue(el.SubjectDesc);
        this.frmGroup.get('SubjectShortName').setValue(el.SubjectShortDesc);
        this.frmGroup.get('TotalThPaper').setValue(el.TotalThPaper);
        this.frmGroup.get('ThPaperDesc').setValue(el.ThPaperDesc);
        this.frmGroup.get('ThPaperNo').setValue(el.ThPaperNo);       
        this.frmGroup.get('MaxMarks').setValue(el.MaxMarks);
        this.frmGroup.get('AmtPerCopy').setValue(el.AmtPerCopy);
      }
    }
    else{
      this.frmGroup.get('UnivSubCode').setValue(el.UnivSubCode);
      this.frmGroup.get('SubjectName').setValue(el.SubjectDesc);
      this.frmGroup.get('SubjectShortName').setValue(el.SubjectShortDesc);
      this.frmGroup.get('TotalThPaper').setValue(el.TotalThPaper);
      this.frmGroup.get('ThPaperDesc').setValue(el.ThPaperDesc);
      this.frmGroup.get('ThPaperNo').setValue(el.ThPaperNo);     
      this.frmGroup.get('MaxMarks').setValue(el.MaxMarks);
      this.frmGroup.get('AmtPerCopy').setValue(el.AmtPerCopy);
    }        
    this.frmGroup.controls["ExamCD"]?.disable();
    this.subjectindex = subIndex;
    this.isAdd = false;
  }
  ClearForm(frm: any) {
    frm.reset();
    this.dtExamSubjects = [];
    this.GridExamSubjects = new MatTableDataSource();
    this.isAdd = true;
    this.dtExam = this.dtExam.filter((e: any) => { return e.ExamCD != 0 });
    this.ddlSearchDisable=false;
    this.frmGroup.controls["ExamCD"].enable();
    this.frmGroup.controls["ExamCD"].setValue("");
    this.dtImportedFilteredPaper=[];
    this.ddlExamPlaceholder='-- Select Exam --';
    this.msg=[];
  }
  SaveExamSubject(frm: any) {  
    const dialogRef = this.common.showPopupMsg('Are you sure want to submit ?',4,'305px','Yes','No');    
    dialogRef.afterClosed().subscribe(res => {
      if (res == 1) {
        frm.value.ExamCD = this.frmGroup.controls.ExamCD.value;
        let obj:IExamSubject = {
          Ind: 2,
          UnivCode: this.session.UnivCode,
          ExamType:this.frmctrl.ExamType.value,
          CourseType:this.frmctrl.CourseType.value,
          ExamNo:this.frmctrl.ExamNo.value,
          FinalYearInd:this.frmctrl.FinalYearInd.value,
          RefExamCode: frm.value.RefExamCode,
          ExamName: frm.value.ExamName,
          ExamShortName: frm.value.ExamShortName,
          dtSubject: this.dtExamSubjects,
        };        
        this._subscriptions.push(
          this.api.apiPostDataSet(obj, ApiUrls.examSubActivity).subscribe((res) => {
            if (res != null) {              
              if (res.Table.length > 0) {
                this.common.showPopupMsg(res.Table[0].ResultMsg,res.Table[0].Result,'290px');                
                if(res.Table[0].Result>0){
                  this.ClearForm(frm);
                  this.getExamSubjects();
                }               
              }
            }
          })
        ); 
      }
    });
    this.msg=[];      
  }  
  openImportDialog():void{            
    this.msg=[];
    if(this.frmctrl.ExamCD.value>0){    
      const dialogRef= this.dialog.open(FrmImportExcelComponent, { disableClose: true,data:{ExamCD:this.frmctrl.ExamCD.value,ExamName:this.frmctrl.ExamName.value}});//[0].item_id
      dialogRef.afterClosed().subscribe((res)=>{
        this.getImportedPaper();        
      });
    }
    else if(this.frmctrl.ExamName.value==''||this.frmctrl.ExamName.value==null){
      this.msg=['Enter Exam Name.',0];      
    }
    else {
      const dialogRef = this.dialog.open(FrmImportExcelComponent, {
        disableClose: true,
        data: {
          ExamCD: 0,
          ExamName: this.frmctrl.ExamName.value,
          ExamShortName: this.frmctrl.ExamShortName.value,
          RefExamCode: this.frmctrl.RefExamCode.value
        }
      });
      dialogRef.afterClosed().subscribe((res) => {
        this.getImportedPaper();
      });
    }
  }
  getImportedPaper():void{   
    let obj:IExamSubject={
      Ind:4,
      UnivCode:this.session.UnivCode,         
    }
    this._subscriptions.push(
      this.api.apiPostDataSet(obj, ApiUrls.examSubActivity).subscribe((res) => {
        if (res != null) {         
          if(res.Table.length > 0) {
            this.dtImportedFilteredPaper=this.dtImportedPaper=res.Table;                   
          }
          else{
            this.dtImportedPaper=[];
          }
        }
      })
    ); 
  } 
  get frmctrl() {    
    return this.frmGroup.controls;
  }
  Transfer():void{   
    this.dtExamSubjects=this.dtImportedFilteredPaper;   
    console.log(this.dtExamSubjects,this.dtImportedFilteredPaper)
    this.GridExamSubjects=new MatTableDataSource(this.dtImportedFilteredPaper);
    this.dtImportedFilteredPaper=[];
  }
  validateKey(event: KeyboardEvent, pattern: string) {
    this.common.preventKey(event, pattern);
  }
  toUppper(ctrl:string):void{    
    this.frmctrl[ctrl].setValue(this.frmctrl[ctrl].value?.trim()?.toUpperCase());
  }
  number(str:string):number{
    return parseInt(str);
  }
  
  downloadExcel(){  
    const colmns=["SubjectCode", "SubjectName", "SubjectShortName", 'TotalTheoryPaper', 'TheoryPaperName', 'TheoryPaperNo', 'MaximumMarks', 'AmountPerCopy'];
    const filename=this.frmctrl.ExamName.value+'-'+this.session.AcademicYear+'-Structure.xlsx';
    const workbook = XLSX.utils.book_new();//Creating new work book
    //Creating new worksheet with columns/data
    let arrRrow:any[][]=[colmns]; 
    let  arrColWidth:number[]=[colmns[0].length,0,0,colmns[3].length,0,colmns[5].length,colmns[6].length,colmns[7].length]; 
    //arrRrow.push(colmns);
    if(this.frmctrl['ExamCD'].value>0 && this.dtSubject.length>0){      
      this.dtSubject.forEach((el: any) => {
        if (this.frmctrl['ExamCD'].value == el.ExamCD) {
          let row: any[] = [
            el.UnivSubCode,
            el.SubjectDesc,
            el.SubjectShortDesc,
            el.TotalThPaper,
            el.ThPaperDesc,
            el.ThPaperNo,
            el.MaxMarks,
            el.AmtPerCopy
          ]
          arrRrow.push(row);          
          arrColWidth[0]=el.UnivSubCode.length>arrColWidth[0]?el.UnivSubCode.length:arrColWidth[0];
          arrColWidth[1]=el.SubjectDesc.length>arrColWidth[1]?el.SubjectDesc.length:arrColWidth[1];
          arrColWidth[2]=el.SubjectShortDesc.length>arrColWidth[2]?el.SubjectShortDesc.length:arrColWidth[2];
          arrColWidth[4]=el.ThPaperDesc.length>arrColWidth[4]?el.ThPaperDesc.length:arrColWidth[4];
        }        
      });
    }
    const worksheet = XLSX.utils.aoa_to_sheet(arrRrow);     
    let colInfo=[];   
    for(let width of arrColWidth){
     colInfo.push({wch:width, bold: true,horizontal: 'center'});//Defining columns width
    }
    worksheet["!cols"] = colInfo; //assigning with array to worksheet         

// Set the alignment for the first column to center
// const colWidth = { width: 15 };
// const alignment = { horizontal: 'center' };
// const colInfo = worksheet['!cols'] || [];
// colInfo[0] = Object.assign({}, colInfo[0], colWidth, { alignment });
// worksheet['!cols'] = colInfo;





    console.log(worksheet);
    //Adding worksheet into workbook   
    XLSX.utils.book_append_sheet(workbook, worksheet, 'SubjectStructure');     
    //Writing File to browser        
    XLSX.writeFileXLSX(workbook, filename);//{ bookType: 'xlsx', type: 'buffer' }
  }  
  onExamTypeChange() {    
    this.setExamNo();
  }  
  //Solve: Error NG0100: Expression has changed after it was checked
  ngAfterContentChecked(){
    this.cdr.detectChanges();
  }
  ngOnDestroy(): void {
    this.api.unSubscribe(this._subscriptions);
  }   
}