import { Component, OnInit, ViewChild } from '@angular/core';
import { ApiService } from 'src/app/shared/APIs/api.service';
import { ApiUrls } from 'src/app/shared/APIs/api-urls';
import { CommonService } from 'src/app/shared/services/common.service';
import { FormGroup,FormControl, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { IBundle } from 'src/app/shared/models/IBundle';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { IUser } from 'src/app/shared/models/IUser';

@Component({
  selector: 'app-frm-bundle-creation',
  templateUrl: './frm-bundle-creation.component.html',
  styleUrls: ['./frm-bundle-creation.component.css']
})
export class FrmBundleCreationComponent implements OnInit {
  frmBundle:FormGroup;
  readonly session:IUser;
  dtExam:any[]=[];
  dtSubject:any[]=[]; 
  dtThPaper:any[]=[];  
  dtBundle:any[]=[]; 
  dropdownExamList:any;
  bundleDataSource:any;
  readonly bundleColumns:string[]=['Sr.No.','PaperCode','BundleCode','NoOfCopiesInBundle','Status','Delete'];
  @ViewChild(MatPaginator) paginator?:MatPaginator
  totalBundle:number=0;
  _subscription:Subscription[]=[];
  constructor(private common:CommonService,private api:ApiService) {     
    this.common.adminRights();
    this.session =this.common.session;
    this.common.showLoader(true);
    if(this.session.IsBundleMannual==false){
      this.bundleColumns.splice(4,0,'TotalNoOfCopies');
    }
    this.frmBundle=new FormGroup({
      ExamCD:new FormControl([],[Validators.required]),
      SubjectDesc:new FormControl('',[Validators.required]),
      SubCD:new FormControl('',[Validators.required]),
      PaperCode:new FormControl('',[Validators.required]),
      BundleCode:new FormControl('',[Validators.required]),
      TotalNoOfCopies:new FormControl(''),
      NoOfCopiesInBundle:new FormControl('',[Validators.required])    
    });
  }

  ngOnInit(): void {
    
    this.GetExamSubProfessorData();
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
  GetExamSubProfessorData():void{
    let obj:IBundle={
      Ind:1,
      UnivCode:this.session.UnivCode,
      AcademicYear:this.session.AcademicYear,
    }
    this._subscription.push(
      this.api.apiPostDataSet(obj, ApiUrls.bundleActivity).subscribe((res: any) => {    
        if (res != null && Object.keys(res).length > 0) {
          this.dtExam = res.Table;          
          this.dropdownExamList=this.dtExam.map((el:any)=>{return {ExamCD:el.ExamCD,ExamName:el.ExamName}})
          this.dtSubject = res.Table1;
          this.dtThPaper=this.sortPaper(res.Table2);          
          this.dtBundle=res.Table3;          
          this.applyFilter(this.frmBundle.controls['SubCD'].value);
        }
      })
    )
  } 
  sortPaper(arr:any[]){
    return arr.sort((a, b) => a.ThPaperDesc.localeCompare(b.ThPaperDesc));    
  }  
  number(str:string):number{
    return Number.parseInt(str);
  } 
  SaveBundle(): void {

    const dialogRef = this.common.showPopupMsg('Do you realy want to save ?',4,'300px','Yes','No');   
    dialogRef.afterClosed().subscribe(res => {
      if (res == 1) {      
        let obj: IBundle;
        obj = {
          Ind:2,
          UnivCode: this.session.UnivCode,
          ExamCD: this.ctrl['ExamCD'].value?.length>0?this.ctrl['ExamCD'].value[0].ExamCD:0,
          SubCD: this.frmBundle.controls['SubCD'].value,
          PaperCode:this.frmBundle.controls['PaperCode'].value,
          BundleCode: this.frmBundle.controls['BundleCode'].value,
          TotalNoOfCopies: this.frmBundle.controls['TotalNoOfCopies'].value,
          NoOfCopiesInBundle: this.frmBundle.controls['NoOfCopiesInBundle'].value,
          AcademicYear: this.session.AcademicYear,
          IsBundleMannual: this.session.IsBundleMannual
        };

        this._subscription.push(
          this.api.apiPostDataSet(obj, ApiUrls.bundleActivity).subscribe((res) => {           
            if (res != null && res.Table.length > 0) {
              let width=res.Table[0].ResultMsg.indexOf('Duplicate')>=0?'367px':res.Table[0].Result==1?'290px':'314px';
              this.common.showPopupMsg(res.Table[0].ResultMsg,res.Table[0].Result,width);              
              if (res.Table[0].Result == 1) {                                
                this.GetExamSubProfessorData();
                this.ctrl['BundleCode'].setValue('');
                this.ctrl['TotalNoOfCopies'].setValue('');
                this.ctrl['NoOfCopiesInBundle'].setValue('');
                this.frmBundle.controls['PaperCode'].setValue(obj.PaperCode);
                this.totalBundle = 0;
              }
            }
            else {
              this.common.showPopupMsg('Something went wrong.',0,'300px');             
            }
          })
        );
      }
    });
  }
  calculateBundle():void{  
    let total=Number.parseInt(this.frmBundle.controls['TotalNoOfCopies'].value);
      let perBundle=Number.parseInt(this.frmBundle.controls['NoOfCopiesInBundle'].value);
    if (perBundle > 0) {
      this.totalBundle = Math.floor(total / perBundle);
      if (total % perBundle != 0) {
        this.totalBundle += 1;
      }
    }
    else{
      this.totalBundle=0;
    }   
  }
  applyFilter(subCD:string){  
    this.bundleDataSource=new MatTableDataSource();
    this.bundleDataSource=this.dtBundle.filter((el)=>{return el.SubCD==this.number(subCD)})
    if(this.ctrl['SubCD'].value>0) 
      this.frmBundle.controls['PaperCode'].setValue(this.bundleDataSource[0]?.PaperCode);
    else
      this.frmBundle.controls['PaperCode'].setValue('');
    this.bundleDataSource=new MatTableDataSource(this.bundleDataSource);    
    this.bundleDataSource.paginator=this.paginator;    
  }
  Delete(item:IBundle):void{  
    let obj:IBundle={
      Ind:3,      
      UnivCode:this.session.UnivCode,
      ExamCD:item.ExamCD,
      BundleCD:item.BundleCD,
      AcademicYear:this.session.AcademicYear,      
    };
    this._subscription.push(
      this.api.apiPostDataSet(obj,ApiUrls.bundleActivity).subscribe((res)=>{
        if(res.Table[0].Result==1){
          this.GetExamSubProfessorData();
        }
        this.common.showPopupMsg(res.Table[0].ResultMsg,res.Table[0].Result,'300px');       
      })
    );
  }
  ExamChange(){ 
    this.applyFilter("0");  
    this.frmBundle.controls['SubjectDesc'].setValue('');
    this.frmBundle.controls['SubCD'].setValue('');
    this.frmBundle.controls['PaperCode'].setValue('');
    this.bundleDataSource=new MatTableDataSource();
  }
  onSubjectChange(){
    this.frmBundle.controls['SubCD'].setValue('');
    this.frmBundle.controls['PaperCode'].setValue('');
    this.bundleDataSource=null;
  }
  clearForm():void{
    this.frmBundle.reset();
    this.totalBundle=0;
    this.bundleDataSource=new MatTableDataSource();
    this.bundleDataSource.paginator=this.paginator;
  }
  preventInvalidKey(event:KeyboardEvent,pattern:string):void{
    this.common.preventKey(event,pattern);
  }
  ngOnDestroy(): void {
    this.api.unSubscribe(this._subscription);
  }
  get ctrl(){
    return this.frmBundle.controls;
  }
  toUppper(ctrl:string):void{    
    this.ctrl[ctrl].setValue(this.ctrl[ctrl].value?.trim().toUpperCase());
  }
}

