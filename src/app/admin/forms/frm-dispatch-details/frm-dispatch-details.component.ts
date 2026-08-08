import { Component, OnInit, } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { IDispatch } from 'src/app/shared/models/IDispatch';
import { ApiService } from 'src/app/shared/APIs/api.service';
import { ApiUrls } from 'src/app/shared/APIs/api-urls';
import { CommonService } from 'src/app/shared/services/common.service';
import { IUser } from 'src/app/shared/models/IUser';


@Component({
  selector: 'app-frm-dispatch-details',
  templateUrl: './frm-dispatch-details.component.html',
  styleUrls: ['./frm-dispatch-details.component.css']
})
export class FrmDispatchDetailsComponent implements OnInit {
  

  frmDispatch:any;
  readonly session:IUser;
  msg: any[]=[];
  readonly maxDate=new Date();
  _subscription:Subscription[]=[];
  dtExam: any;
  dropdownExamList: any;
  dtThPaper: any;
  dtSubject: any;
  dtAllotment:any;
 
  constructor(
    private fb: FormBuilder,    
    private api: ApiService,    
    private common:CommonService
  ) {
    this.common.adminRights();
    this.session = this.common.session;
  }

  ngOnInit(): void {
    this.common.showLoader(true);
    this.GetExamSubDispatchData();    
    this.setControls();
    this.common.showLoader(false);
  }
  setControls():void{
    this.frmDispatch=this.fb.group({
      ExamCD:['',Validators.required],
      SubjectDesc:['',Validators.required],
      SubCD:['',Validators.required],
      AllotmentNo:['',Validators.required], 
      DispatchDate:['',Validators.required],
      DispatchBy:['',Validators.required],
      VehicleNo:['',Validators.required],
      Bilty:['',Validators.required], 
    });
  }
  GetExamSubDispatchData():void{
    this.msg=[];
    let obj:IDispatch={
      Ind:1,
      UnivCode:this.session.UnivCode,
      DispatchDate:new Date("1900-01-01"),
      AcademicYear:this.session.AcademicYear
    }
    this._subscription.push(
      this.api.apiPostDataSet(obj, ApiUrls.dispatchActivity).subscribe((res: any) => {            
        if (res != null && Object.keys(res).length > 0) {
          this.dtExam = res.Table;
          this.dropdownExamList=this.dtExam.map((el:any)=>{return {ExamCD:el.ExamCD,ExamName:el.ExamName}});
          this.dtSubject = res.Table1;
          this.dtThPaper= this.sortPaper(res.Table2);
          this.dtAllotment=res.Table4
        }
      })
    )
  }  
  sortPaper(arr:any[]){
    if(arr!=null && arr.length>0){
      return arr.sort((a, b) => a.ThPaperDesc.localeCompare(b.ThPaperDesc));    
    }else{
      return [];
    }
  } 

  getDate(event:Event){
    console.log(event);
  console.log(this.frmDispatch);  
  }
  onExamChange(){   
    this.frmDispatch.controls['SubjectDesc'].setValue('');
    this.frmDispatch.controls['SubCD'].setValue('');
    this.frmDispatch.controls['AllotmentNo'].setValue('');
    this.frmDispatch=[];          
    this.msg=[];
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

  onDispatchByChange():void{
    let dipatchBy=this.ctrl['DispatchBy'].value;
    if(dipatchBy==3){
      this.frmDispatch.addControl('VehicleNo',this.fb.control('',Validators.required));
      this.frmDispatch.addControl('Bilty',this.fb.control('',Validators.required))
    }
    else{     
       this.frmDispatch.removeControl('VehicleNo');
       this.frmDispatch.removeControl('Bilty');
     }
     this.frmDispatch.updateValueAndValidity();
  }
  onSave():void{    
    if(this.frmDispatch.valid){      
      this.msg = [];
      let obj: IDispatch = {
        Ind: 2,
        UnivCode: this.session.UnivCode,
        AcademicYear: this.session.AcademicYear,
        ExamCD: this.ctrl['ExamCD'].value[0].ExamCD,
        SubCD: this.ctrl['SubCD'].value,
        AllotmentNo: this.ctrl['AllotmentNo'].value,
        DispatchDate: this.common.toIsoDate(this.ctrl['DispatchDate'].value._d),
        DispatchBy: this.ctrl['DispatchBy'].value,       
      }
      if(this.ctrl['DispatchBy'].value==3){
        obj.VehicleNo= this.ctrl['VehicleNo'].value,
        obj.Bilty= this.ctrl['Bilty'].value
      }
      this._subscription.push(
        this.api.apiPostDataSet(obj, ApiUrls.dispatchActivity).subscribe((res: any) => {          
          if (res != null && Object.keys(res).length > 0) { 
            if(res.Table[0].Result==1){
              this.GetExamSubDispatchData();
              this.clearForm();            
            }
            this.common.showPopupMsg(res.Table[0].ResultMsg,res.Table[0].Result,'347px');            
          }
        })
      )
    }
  }
  clearForm():void{    
    this.frmDispatch.reset();
    this.ctrl['ExamCD'].setValue('');
  }
  get ctrl(){
    return this.frmDispatch.controls;
  }
  toUppper(ctrl:string):void{    
    this.ctrl[ctrl]?.setValue(this.ctrl[ctrl]?.value?.trim()?.toUpperCase());
  }
}
