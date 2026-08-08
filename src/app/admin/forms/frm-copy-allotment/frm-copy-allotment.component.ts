import { Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { IAllotment } from 'src/app/shared/models/IAllotment'; 
import { ApiService } from 'src/app/shared/APIs/api.service';
import { CommonService } from 'src/app/shared/services/common.service';
import { ApiUrls } from 'src/app/shared/APIs/api-urls';
import { Subscription } from 'rxjs';
import { MatPaginator } from '@angular/material/paginator';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { IUser } from 'src/app/shared/models/IUser';

@Component({
  selector: 'app-frm-copy-allotment',
  templateUrl: './frm-copy-allotment.component.html',
  styleUrls: ['./frm-copy-allotment.component.css']
})
export class FrmCopyAllotmentComponent implements OnInit,OnDestroy {
  frmAllotment:FormGroup;
  readonly session:IUser;
  dtExam:any[]=[];
  dropdownExamList:any;
  ddlAllSubjects:any;
  dtAllSubjects:any;
  dtSubject:any[]=[{ExamCD:''}];
  dtMap:any[]=[];
  dtThPaper:any[]=[{UnivSubCode:0}];
  dtProfessor:any[]=[];
  filteredProfessor:any[]=[];
  dtPendingAtProff:any=[];
  filteredPending:any=[]  
  dtAlloted:any[]=[];
  AllotmentDataSource:any;
  msg=['',0];
  IsOtherProfessor:boolean=false;
  objDtAllotment:any[]=[];  
  readonly bundleColumns:string[]=['Sr.No.','ThPaperDesc','BundleCode','NoOfCopiesInBundle','TotalNoOfCopies','Status','ProfessorName'];
  @ViewChild(MatPaginator) paginator?:MatPaginator
  dtAvailableBundle:any[]=[];
  AvailableBundles:any[]=[];
  _subscription:Subscription[]=[];
  constructor(private common:CommonService,private api:ApiService) { 


    this.common.adminRights();
    this.session =this.common.session;
       
    this.frmAllotment=new FormGroup({
      ExamCD:new FormControl('',[Validators.required]),
      SubjectDesc:new FormControl('',[Validators.required]),
      SubCD:new FormControl('',[Validators.required]),
      ProfessorID:new FormControl(''),
      SubjectDescAll:new FormControl('')  
    });
   }
  
  ngOnInit(): void {
   this.common.showLoader(true);
    this.GetExamSubProfessorData(); 
    this.common.showLoader(false);
  }
  GetExamSubProfessorData():void{
    this.msg=[];
    let obj:IAllotment={
      Ind:1,
      UnivCode:this.session.UnivCode,
      AcademicYear:this.session.AcademicYear
    }
    this._subscription.push(
      this.api.apiPostDataSet(obj, ApiUrls.allotmentActivity).subscribe((res: any) => {       
        if (res != null && Object.keys(res).length > 0) {
 
          this.dtExam = res.Table;
          this.dropdownExamList=this.dtExam.map((el:any)=>{return {ExamCD:el.ExamCD,ExamName:el.ExamName}});
          this.dtThPaper= this.sortPaper(res.Table1);
          this.dtSubject = res.Table2;
          this.dtAllSubjects=[...res.Table2];
          this.dtMap = res.Table3;
          this.dtProfessor=res.Table4;            
          this.AvailableBundles= this.dtAvailableBundle=res.Table5;
          this.filterAvailableBundle(0)
       
          this.dtPendingAtProff=res.Table6; 
          this.dtAlloted=res.Table7;          
        }
      })
    )
  } 
  filterPending(profID:number):string{
    let arr=this.filteredPending=this.dtPendingAtProff.filter((el:any)=>{return el.ProfessorID==profID});
    let total:number=0;
    if(arr.length>0){            
      arr.forEach((el:any)=>{
        total+=Number.parseInt(el.NoOfCopiesInBundle)
      });     
    }
    else{
      total=0;
    }    
    return arr.length+'/'+total;
  }  
  sumBundle():number{
    let total:number=0;
    if(this.filteredPending.length>0){            
      this.filteredPending.forEach((el:any)=>{       
        total+=Number.parseInt(el.NoOfCopiesInBundle)
      });
      return total;
    }
    else{
      return total;
    }
  }
  onCheckBoxClick(event: MatCheckboxChange, obj:any) { 
    this.msg=[];
    let index=this.AvailableBundles.findIndex((el:any)=>{return el.BundleID==obj.BundleID});
    if(index>=0){
      this.AvailableBundles[index].checked = event.checked;
    } 
  }  
  filterAvailableBundle(subcode:number){ 
   
    this.dtAvailableBundle.map((el:any)=>{return  el.checked=false});
    this.msg=[];
      this.AvailableBundles=this.dtAvailableBundle.filter((el:any)=>{return el.ExamCD==(this.ctrl['ExamCD'].value.length>0 ?this.ctrl['ExamCD'].value[0].ExamCD:0) && el.SubCD==subcode;});
  }
  onExamChange(){
    this.filterAvailableBundle(0);
    this.frmAllotment.controls['SubjectDesc'].setValue('');
    this.frmAllotment.controls['SubCD'].setValue('');
    this.frmAllotment.controls['ProfessorID'].setValue('');
    this.filteredPending=[];         
    this.msg=[];
  }
  filterProfessor(subname:string):void{

    this.ctrl['SubCD'].setValue('');
    this.ctrl['ProfessorID'].setValue('');
    this.filterAvailableBundle(0);
    this.msg=[];
    this.filteredProfessor=[];
    let profid:any[]= this.dtMap.filter((el)=>{ return el.SubjectDesc.toUpperCase()==subname.toUpperCase()});
    profid.forEach((pr)=>{
     let obj=this.dtProfessor.find((el)=>{return el.UserID==pr.UserID});
     obj.checked=false;
     if(obj!=null){      
      this.filteredProfessor.push(obj);
     }
   });
   this.filterOtherSubject();
  }
  onCbkOtherSubChange(event: MatCheckboxChange) {
    if (event.checked == true) {
      this.filteredProfessor = [];
    } else {
      this.filterProfessor(this.ctrl['SubjectDesc'].value?.toUpperCase())
    }
  }
  filterOtherSubject(){       
    this.ddlAllSubjects=this.dtAllSubjects.filter((el:any)=>{return el.SubjectDesc!=this.ctrl['SubjectDesc'].value});
  }
  filterProfessorOtherSub(subname:string):void{     
    this.msg=[];
    this.filteredProfessor=[];
    let profid:any[]= this.dtMap.filter((el)=>{ return el.SubjectDesc.toUpperCase()==subname.toUpperCase()});
    profid.forEach((pr)=>{
     let obj=this.dtProfessor.find((el)=>{return el.UserID==pr.UserID});
     obj.checked=false;
     if(obj!=null){      
      this.filteredProfessor.push(obj);
     }
   });
  }
  onCbkProfessorClick(event:MatCheckboxChange,item:any){  

   this.msg=[];
    this.filteredProfessor=this.filteredProfessor.map((el:any)=>{
      if(el.UserID==item.UserID){
        el.checked=event.checked;
      }else{
        el.checked=false;
      }         
      return  el;
    })
  }  
  Save():void{     

    let allotment:any[]=[];
    let obj:IAllotment;
    let selectedBundle=this.AvailableBundles.filter((el:any)=>{return el.ExamCD==this.ctrl['ExamCD']?.value[0]?.ExamCD && el.SubCD==this.ctrl['SubCD'].value && el.checked==true});
    if(selectedBundle.length>0){     
      let prof=this.filteredProfessor.find((pro:any)=>{return pro.checked==true});
      if(prof==null || Object.keys(prof).length==0){
        this.msg=['Select Professor !!',0]
      }
      else{
        const dialogRef = this.common.showPopupMsg('Are you sure want to allot ?',4,'300px','Yes','No');      
      dialogRef.afterClosed().subscribe(res=>{
        if(res==1){ 
            



          // BundleCD =
          // 100038
          // BundleCode =
          // '101'
          // BundleID =
          // 1064
          // BundleName =
          // '101 ---> Copies 101'
          // checked =
          // true
          // ExamCD =
          // 100001
          // NoOfCopiesInBundle =
          // 101
          // RatePerCopy =
          // 7.12
          // SubCD =
          // 10002




          selectedBundle.forEach((el:any) => {       
            allotment.push({
            
              AllotmentNo:0,
              BundleCD:el.BundleCD,
              ExamCD:this.ctrl['ExamCD'].value.length>0?this.ctrl['ExamCD'].value[0].ExamCD:0,
              SubCD:this.ctrl['SubCD'].value,
              BundleCode:el.BundleCode,
              ProfessorID:this.filteredProfessor.find((pro:any)=>{return pro.checked==true}).UserID,
              NoOfCopiesInBundle:el.NoOfCopiesInBundle,
              RatePerCopy:el.RatePerCopy,
              IsAlloted:true,
              IsReceived:false,
              IsSubmitted:false
            });
          });
     
          if(allotment.length>0){
        
             obj={
              Ind:2,
              UnivCode:this.session.UnivCode,
              ExamCD:this.ctrl['ExamCD'].value.length>0?this.ctrl['ExamCD'].value[0].ExamCD:0, 
              SubCD:this.ctrl['SubCD'].value,                               
              dtAllotment:allotment,             
              AcademicYear:this.session.AcademicYear
            }
            this.api.apiPostDataSet(obj,ApiUrls.allotmentActivity).subscribe((res)=>{
              if(res!=null && res.Table.length>0){
             
                this.common.showPopupMsg(res.Table[0].ResultMsg,res.Table[0].Result,'300px');               
                if (res.Table[0].Result == 1) {
                  this.IsOtherProfessor = false;
                  this.ctrl['SubjectDesc'].setValue('');
                  this.ctrl['SubCD'].setValue('');
                  this.ctrl['SubjectDescAll'].setValue('');
                  this.GetExamSubProfessorData();
                  this.filteredProfessor = [];
                }
              }
              else{
                this.common.showPopupMsg('Something went wrong.',0,'250px');                
              }
            }); 
          }
        }
      });
    }            
    }
    else{
      this.msg=['Select atleast 1 Bundle !!',0]  
    }    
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
  sortPaper(arr:any[]){
    return arr.sort((a, b) => a.ThPaperDesc.localeCompare(b.ThPaperDesc));    
  }
  clearForm(){   
    this.frmAllotment.reset();
    this.ctrl['ExamCD'].setValue('');
    this.dtAvailableBundle.map((el:any)=>{return el.checked=false});
    this.filterAvailableBundle(0);
    this.filteredPending=[];
    this.filteredProfessor=[];
    this.msg=[];
  }
  get ctrl(){
    return this.frmAllotment.controls;
  }
  preventInvalidKey(event:KeyboardEvent,pattern:string):void{
    this.common.preventKey(event,pattern);
  }
  ngOnDestroy(): void {
    this.api.unSubscribe(this._subscription);
  }
}
