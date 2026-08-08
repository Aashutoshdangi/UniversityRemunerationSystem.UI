import { Component, OnDestroy, OnInit} from '@angular/core';
import { ApiService } from 'src/app/shared/APIs/api.service';
import { ApiUrls } from 'src/app/shared/APIs/api-urls';
import { CommonService } from 'src/app/shared/services/common.service';
import { MatTableDataSource } from '@angular/material/table';
import { IUser } from 'src/app/shared/models/IUser';

@Component({
  selector: 'app-frm-active-deactive-exam-subject',
  templateUrl: './frm-active-deactive-exam-subject.component.html',
  styleUrls: ['./frm-active-deactive-exam-subject.component.css']
})
export class FrmActiveDeactiveExamSubjectComponent implements OnInit, OnDestroy {

  rdbSelected: string = "1";
  readonly examColumns = ['Sr.No.', 'RefExamCode', 'ExamName', 'ExamShortName', 'Active/Deactive'];
  readonly subColumns = ['Sr.No.', 'UnivSubCode', 'SubjectDesc', 'SubjectShortDesc', 'Active/Deactive']; //'ThPaperNo', 'ThPaperDesc',
  dtExam: any;  
  dtSubject: [] = [];
  ExamCD: number = 0;
  examDataSource: any;
  subDataSource: any;  
  ddlExam: any;
  readonly session:IUser;  
  dropdownList = [{ExamCD:0,ExamName:''}];
  selectedItems:any;

  private _subscription:any =[];
  constructor(private common: CommonService, private api: ApiService) {
    this.common.adminRights();
    this.session = this.common.session;
  }
  ngOnInit(): void {
    this.common.showLoader(true);
    this.FetchExamAndSubjects();
    this.ddlSearchSettings();
    this.common.showLoader(false);
  }
  ddlSearchSettings(){
    return {
      singleSelection: true,
      idField: 'ExamCD',
      textField: 'ExamName',
      selectAllText: 'Select All',
      unSelectAllText: 'UnSelect All',
      itemsShowLimit: 3,
      allowSearchFilter: true,
      closeDropDownOnSelection:true
    };    
  }
  // Getting Exam And Subject from API
  async FetchExamAndSubjects() {   
    let obj = { Ind: 5, UnivCode: this.session.UnivCode };
    this._subscription.push(
      await this.api.apiPostDataSet(obj,ApiUrls.examSubActivity).subscribe((res:any) => {       
        if (res != null) {              
           this.examDataSource=this.dtExam = res.Table;
          this.dropdownList = this.dtExam.map((el: any) => { 
             return {ExamCD:el.ExamCD,ExamName:el.ExamName,IsActive:el.IsActive}            
          })          
          this.dtSubject = res.Table1;
          this.examDataSource = new MatTableDataSource(this.examDataSource);                 
          this.applyFilter();          
        }       
      })
    )   
  }
  //To Activate & DeActivate Exam
  ActiveDeactiveExam(el: any) {   
    let obj = { Ind: 6, UnivCode: this.session.UnivCode, IsActive: !el.IsActive, ExamCD: el.ExamCD };
    this._subscription.push(
    this.api.apiPostDataSet(obj,ApiUrls.examSubActivity).subscribe(async (res) => {
      if (res != null) {        
        if (res.Table[0].Result == 1)
          this.FetchExamAndSubjects();
          this.common.showPopupMsg(res.Table[0].ResultMsg,1,'315px');         
      }
    }));
  }
  //To Activate & DeActivate Subject
  ActiveDeactiveSubject(el: any) {   
    let obj = { Ind: 7, UnivCode: this.session.UnivCode,ExamCD:el.ExamCD, IsActive: !el.IsActive, UnivSubCode: el.UnivSubCode };
    this._subscription.push( 
    this.api.apiPostDataSet(obj, ApiUrls.examSubActivity).subscribe((res) => {     
      if (res != null) {       
        if (res.Table[0].Result == 1) {
           this.FetchExamAndSubjects();
           this.common.showPopupMsg(res.Table[0].ResultMsg,1,'328px');                              
        }
      }
    }));
  }
  //To filter Subject of selected Exam
  applyFilter() {  
    try{      
      let index = this.dtExam.findIndex((el: any) => { return el.ExamCD == this.selectedItems[0]?.ExamCD && el.IsActive == true })
      if (index >= 0) {
        this.subDataSource = this.dtSubject.filter((el: any) => { return el.ExamCD == this.selectedItems[0]?.ExamCD });        
        this.subDataSource = new MatTableDataSource(this.sortSubjects(this.subDataSource));          
      }
      else if (this.ExamCD > 0) {      
        this.subDataSource = new MatTableDataSource();
        this.common.showToastMsg('Record not found.',0);        
      }
      else{
        this.subDataSource = new MatTableDataSource();        
      }
    }
    catch{
      this.subDataSource = new MatTableDataSource();      
    }    
  }
  sortSubjects(arr:any[]){
    if(arr!=null && arr.length>0){
      return arr.sort((a, b) => a.UnivSubCode.localeCompare(b.UnivSubCode));    
    }else{
      return [];
    }
  }  
  Clear():void{
    this.ExamCD=0;
    this.selectedItems=[]
    this.subDataSource=new MatTableDataSource();    
  }
  ngOnDestroy(): void {
    this.api.unSubscribe(this._subscription);
  }
}

