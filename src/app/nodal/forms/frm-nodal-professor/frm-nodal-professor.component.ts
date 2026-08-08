// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-frm-nodal-professor',
//   templateUrl: './frm-nodal-professor.component.html',
//   styleUrls: ['./frm-nodal-professor.component.css']
// })
// export class FrmNodalProfessorComponent implements OnInit {

//   constructor() { }

//   ngOnInit(): void {
//   }
//   Goback(){

//   }
// }

import { Component, OnInit } from '@angular/core';
import{Router} from '@angular/router';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { ApiService } from 'src/app/shared/APIs/api.service';
import { CommonService } from 'src/app/shared/services/common.service';
import { Subscription } from 'rxjs';
import { INodalCopyAllotment } from 'src/app/shared/models/INodalCopyAllotment';
import { ApiUrls } from 'src/app/shared/APIs/api-urls';
import { MatCheckboxChange } from '@angular/material/checkbox';


@Component({
  selector: 'app-frm-nodal-professor',
  templateUrl: './frm-nodal-professor.component.html',
  styleUrls: ['./frm-nodal-professor.component.css']
})
export class FrmNodalProfessorComponent implements OnInit {

  constructor(private router:Router,private common : CommonService ,private api:ApiService ) {
//debugger;
   this.common.nodalRights();
   this.session =this.common.session;
       
    this.frmNodalAllotmentByUniversity=new FormGroup({
      ExamCD:new FormControl('',[Validators.required]),
      SubjectDesc:new FormControl('',[Validators.required]),
      SubCD:new FormControl('',[Validators.required]),
      CollegeID:new FormControl(''),
      SubjectDescAll:new FormControl('')  
    });

   }
  

  frmNodalAllotmentByUniversity !:FormGroup;  
  
   readonly session:INodalCopyAllotment;
   //session:any =null;
   ReturnedCount?:number;
   NewAllotmentCount?:number;
   TotalAllotcount?:number;
   ProfessorAllotedCount?:number;
   shouldBlink: boolean = false;
    dtExam:any[]=[];
   
      filteredProfessor:any[]=[];
    dropdownExamList:any;
    ddlAllSubjects:any;
    dtAllSubjects:any;
    MstAllotmentCollege:any;
    dtSubject:any[]=[{ExamCD:''}];
    dtMap:any[]=[];
    dtThPaper:any[]=[{UnivSubCode:0}];
    dtNodal:any[]=[];
    filteredNodal:any[]=[];
    dtPendingAtProff:any=[];
    filteredPending:any=[]  
    dtAlloted:any[]=[];
    AllotmentDataSource:any;
    msg=['',0];
    IsOtherProfessor:boolean=false;
    AllRejectedBundle:boolean=false;
    objDtAllotment:any[]=[];  
    readonly bundleColumns:string[]=['Sr.No.','ThPaperDesc','BundleCode','NoOfCopiesInBundle','TotalNoOfCopies','Status','ProfessorName'];
   
    dtAvailableBundle:any[]=[];
    AvailableBundles:any[]=[];
    GetAllAvailableBundles:any[]=[];
    AvailableBundlesBackup:any[]=[];

    AvailableRejectedBundles:any[]=[];

    _subscription:Subscription[]=[];
    isDisabled = true;
  ngOnInit(): void {
    //debugger;
    //this.session =this.common.session;
    this.common.showLoader(true);
    // this.common.nodalRights();
    // //this.common.getSession();
    this.GetExamSubProfessorData();
    this.common.showLoader(false);
  }

  triggerBlink() {
    this.shouldBlink = true;
  
    // Remove the class after 3 seconds to allow future triggers
    setTimeout(() => {
      this.shouldBlink = false;
    }, 10000);
  }
  NodalProfessor(){
    this.router.navigate(['/nodal-professor']);
  }
  get ctrl(){
    return this.frmNodalAllotmentByUniversity.controls;
  }
  onExamChange(){
   
    // this.AvailableBundles = this.session
   // this.filterAvailableBundle(0);
    this.frmNodalAllotmentByUniversity.controls['SubjectDesc'].setValue('');
    this.frmNodalAllotmentByUniversity.controls['SubCD'].setValue('');
    this.frmNodalAllotmentByUniversity.controls['CollegeID'].setValue('');
    //this.filteredPending=[];         
    //this.msg=[];
  }


  uncheckIsOtherProfessor() {
  
    //this.IsOtherProfessor = true;
  if(this.IsOtherProfessor = true)
  {
    this.IsOtherProfessor = false;
  }

    // If you’re using @ViewChild to reference the checkbox
   
  }
   GetExamSubProfessorData():void{

      this.msg=[];
       //this.session.UnivCode;
       var cid = this.session.CollegeID ;
      let obj:INodalCopyAllotment={
        Ind:10,
        UnivCode:this.session.UnivCode,
        AcademicYear:this.session.AcademicYear,
        
        CollegeID:cid,
      }
  
      this._subscription.push(
        this.api.apiPostDataSet(obj, ApiUrls.NodalCopyallotmentActivity).subscribe((res: any) => {       
          if (res != null && Object.keys(res).length > 0) {

            this.dtExam = res.Table;
            this.dropdownExamList=this.dtExam.map((el:any)=>{return {ExamCD:el.ExamCD,ExamName:el.ExamName}});
            this.dtThPaper= this.sortPaper(res.Table1);
            this.dtSubject = res.Table2;
            this.dtAllSubjects=[...res.Table2];
            this.dtMap = res.Table3;
            this.dtNodal=res.Table4;            
            this.AvailableBundles=  this.dtAvailableBundle= this.AvailableBundlesBackup = res.Table5;
            //this.filterAvailableBundle(0)
            this.dtPendingAtProff=res.Table6; 
    
            this.dtAlloted=res.Table7; 
this.AvailableRejectedBundles = res.Table8;
this.MstAllotmentCollege = res.Table9;



var Rejectedcount = 0 ;
Rejectedcount = this.AvailableRejectedBundles.length;
 this.ReturnedCount = Rejectedcount;

 var NewAllotcount = 0 ;
 NewAllotcount = this.AvailableBundles.length;
  this.NewAllotmentCount = NewAllotcount;

  var TotalAllotcount = 0 ;
  TotalAllotcount = this.MstAllotmentCollege.length;
   this.TotalAllotcount = TotalAllotcount;

    var ProfessorAllotedCount = 0;
    ProfessorAllotedCount = TotalAllotcount-NewAllotcount;
    this.ProfessorAllotedCount = ProfessorAllotedCount;

 this.triggerBlink();
          }
        })
      )
    }
    
    uncheckAll() {
      const list = this.AllRejectedBundle === true ? this.GetAllAvailableBundles : this.AvailableBundles;
    
      list.forEach(b => b.checked = false);
    }
    // onCheckBoxClick(event: MatCheckboxChange, obj:any) { 
  
    //   this.msg=[];
    //   let index=this.AvailableBundles.findIndex((el:any)=>{return el.BundleID==obj.BundleID});
    //   if(index>=0){
    //     this.AvailableBundles[index].checked = event.checked;
    //   } 
    // }  
    onCheckBoxClick(event: MatCheckboxChange, obj:any) { 
     // debugger;
      this.msg=[];
      if(this.AllRejectedBundle === true){
      let index=this.GetAllAvailableBundles.findIndex((el:any)=>{return el.BundleID==obj.BundleID});
      if(index>=0){
        this.GetAllAvailableBundles[index].checked = event.checked;
      } 
      }
      else{
        this.AllRejectedBundle = false;
      let index=this.AvailableBundles.findIndex((el:any)=>{return el.BundleID==obj.BundleID});
      if(index>=0){
        this.AvailableBundles[index].checked = event.checked;
      } 
    }
    } 
   
    
    onCbkProfessorClick(event:MatCheckboxChange,item:any){  
 
      this.msg=[];
       this.filteredNodal=this.filteredNodal.map((el:any)=>{
         if(el.UserID==item.UserID){
           el.checked=event.checked;
         }else{
           el.checked=false;
         }         
         return  el;
       })
     } 
    filterAvailableBundle(subcode:number){  
      this.uncheckAll();
      this.isDisabled = false; 
     
     if( this.IsOtherProfessor = true){
      this.IsOtherProfessor = false;
     }

      this.dtAvailableBundle.map((el:any)=>{return  el.checked=false});
      this.msg=[];
        this.AvailableBundles=this.dtAvailableBundle.filter((el:any)=>{return el.ExamCD==(this.ctrl['ExamCD'].value.length>0 ?this.ctrl['ExamCD'].value[0].ExamCD:0) && el.SubCD==subcode;});
    }

      onCbkOtherSubChange(event: MatCheckboxChange) {
        if (event.checked == true) {
          this.filteredNodal = [];
        } else {
          this.filterProfessor(this.ctrl['SubjectDesc'].value?.toUpperCase())
        }
      }
      onCbkRejectedBundle(event: MatCheckboxChange) {
      
        this.uncheckAll();
        this.IsOtherProfessor = true;
        this.AllRejectedBundle = false;
        if (event.checked == true) {
          this.AllRejectedBundle = false;
          this.AvailableBundles = [];

          this.AvailableBundles = this.AvailableRejectedBundles;
      //     //this.AvailableBundles = this.dtAvailableBundle.filter((el:any)=>{return el.ExamCD==(this.ctrl['ExamCD'].value.length>0 ?this.ctrl['ExamCD'].value[0].ExamCD:0) && el.ISRejected ==1;});
      // let selectedBundle =this.AvailableBundles.filter((el:any)=>{return el.ISRejected==1});
      // this.AvailableBundles  = selectedBundle;
          
          //this.AvailableBundles  =  this.dtAvailableBundle.map((el:any)=>{return  el.ISRejected=1}); // = [];
        } else {
          this.IsOtherProfessor = false;
          this.AvailableBundles = [];

          this.AvailableBundles = this.AvailableBundlesBackup;
         // this.filterProfessor(this.ctrl['SubjectDesc'].value?.toUpperCase())
        }
      }

      ShowAllRejectedBundle (event: MatCheckboxChange) {
       this.uncheckAll();

        if (event.checked == true) {
          this.IsOtherProfessor = false;
          this.AllRejectedBundle = true;
          //this.AvailableBundles = [];

          this.GetAllAvailableBundles = this.AvailableRejectedBundles;
        }
        else{
          this.AllRejectedBundle = false;
          this.GetAllAvailableBundles = [];
          this.AvailableBundles = this.AvailableRejectedBundles;
        }

         
      //     //this.AvailableBundles = this.dtAvailableBundle.filter((el:any)=>{return el.ExamCD==(this.ctrl['ExamCD'].value.length>0 ?this.ctrl['ExamCD'].value[0].ExamCD:0) && el.ISRejected ==1;});
      // let selectedBundle =this.AvailableBundles.filter((el:any)=>{return el.ISRejected==1});
      // this.AvailableBundles  = selectedBundle;
          
          //this.AvailableBundles  =  this.dtAvailableBundle.map((el:any)=>{return  el.ISRejected=1}); // = [];
       
      }
  //     get filteredBundles() {
  //  debugger;
  //       if (this.AllRejectedBundle  === true) {
  //         return this.GetAllAvailableBundles;
  //       }
      
  //       const examCD = this.ctrl['ExamCD']?.value[0]?.ExamCD;
  //       const subCD = this.ctrl['SubCD']?.value;
      
  //       // Assuming `AvailableBundles` is already available and you have a filter pipe,
  //       // you might want to do manual filtering here if needed:
  //       return this.AvailableBundles
  //         ?.filter(b => b.ExamCD === examCD)
  //         ?.filter(b => b.SubCD === subCD);
  //     }
     
      
    sortPaper(arr:any[]){
      return arr.sort((a, b) => a.ThPaperDesc.localeCompare(b.ThPaperDesc));    
    }

      // ResetPassword(UserID: number) {
      //   const dialogRef=this.common.showPopupMsg('Are you sure to reset the password ?',4,'348px','Yes','No');   
      //   dialogRef.afterClosed().subscribe(result => {
      //     if(result==1){
      //       let obj: IUser = {
      //         Ind: 7, 
      //         UserID: UserID, 
      //         UnivCode:this.session.UnivCode
      //       }       
      //       this._subscription.push(
      //       this.api.apiPostDataSet(obj,ApiUrls.userActivity).subscribe(data => {          
      //         if (data.Table.length > 0) {          
      //           if (data.Table[0].hasOwnProperty("Result")) {
      //             this.common.showPopupMsg(data.Table[0].ResultMsg,data.Table[0].Result,'305px');                         
      //             //this.GetUserData();          
      //           }
      //           else {
      //             this.common.showPopupMsg('Something went wrong !!',data.Table[0].Result,'250px');                                             
      //           }
      //         }
      //       }));
      //     }
      //   });
      // }

//     filterProfessor(subname:string):void{
// debugger;
//       //this.ctrl['SubCD'].setValue('');
//       //this.ctrl['ProfessorID'].setValue('');
//       this.filterAvailableBundle(0);
//       this.msg=[];
//       this.filteredProfessor=[];
//       let profid:any[]= this.dtMap.filter((el)=>{ return el.SubjectDesc.toUpperCase()==subname.toUpperCase()});
//       profid.forEach((pr)=>{
//        let obj=this.dtNodal.find((el)=>{return el.UserID==pr.UserID});
//        obj.checked=false;
//        if(obj!=null){      
//         this.filteredProfessor.push(obj);
//        }
//      });
//      this.filterOtherSubject();
//     }
//     filterOtherSubject(){       
//       this.ddlAllSubjects=this.dtAllSubjects.filter((el:any)=>{return el.SubjectDesc!=this.ctrl['SubjectDesc'].value});
//     }
    filterProfessor(subname:string):void{
      this.isDisabled = false; 
    
      if(this.IsOtherProfessor == true){
        this.IsOtherProfessor = false;

      }
      else{

      }
      //this.ctrl['SubCD'].setValue('');
      //this.ctrl['CollegeID'].setValue('');
      //this.filterAvailableBundle(0);
      this.msg=[];
      this.filteredNodal= this.dtNodal;
    //   let profid:any[]= this.dtMap.filter((el)=>{ return el.SubjectDesc.toUpperCase()==subname.toUpperCase()});
    //   profid.forEach((pr)=>{
    //     debugger;
    //    let obj=this.dtNodal.find((el)=>{return el.IsActive ==1});
    //    obj.checked=false;
    //    if(obj!=null){      
    //     this.filteredNodal.push(obj);
    //    }
    //  });
     //this.filterOtherSubject();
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

    filterProfessorOtherSub(subname:string):void{     
      this.msg=[];
      this.filteredNodal=[];
  
      
      let profid:any[]= this.dtMap.filter((el)=>{ return el.SubjectDesc.toUpperCase()==subname.toUpperCase()});
      
      
      
      profid.forEach((pr)=>{
       let obj=this.dtNodal.find((el)=>{return el.IsActive==1});
       obj.checked=false;
       if(obj!=null){      
        this.filteredNodal.push(obj);
       }
     });
    }

    GotoAcceptPage(){
      this.router.navigate(['/university-nodalaccept']);
    }

    Save(value: any):void{  

     var v = null;
      v = value;

     if(v == 1){
      let allotment:any[]=[];
      let obj:INodalCopyAllotment;
      let selectedBundle:any ;
      if(this.AllRejectedBundle === true){
       selectedBundle = this.GetAllAvailableBundles.filter((el:any)=>{return  el.checked==true});

      }
      else{
       selectedBundle=this.AvailableBundles.filter((el:any)=>{return el.ExamCD==this.ctrl['ExamCD']?.value[0]?.ExamCD && el.SubCD==this.ctrl['SubCD'].value && el.checked==true});
      }
      if(selectedBundle.length>0){     
        let prof= this.filteredNodal.find((pro:any)=>{return pro.checked==true});
        if(prof==null || Object.keys(prof).length==0){
          this.msg=['Select Professor !!',0]
        }
        else{
          const dialogRef = this.common.showPopupMsg('Are you sure want to Reallot ?',4,'300px','Yes','No');      
        dialogRef.afterClosed().subscribe(res=>{
          if(res==1){ 
   
            if(this.AllRejectedBundle === true)               
              {
            
                const examCDtest = this.GetAllAvailableBundles.filter((el: any) => el.checked).map((el: any) => el.ExamCD)[0];
               // var examCDs = this.GetAllAvailableBundles.filter((el: any) => el.checked).map((el: any) => el.ExamCD );
                var SubCDS = this.GetAllAvailableBundles.filter((el: any) => el.checked).map((el: any) => el.SubCD)[0];
 var i = 0;
                selectedBundle.forEach((el:any) => { 
                      
                  allotment.push({
                    AllotmentID :el.AllotmentID ,
                    AllotmentNo:0,
                    BundleCD:el.BundleCD,
                    ExamCD: selectedBundle.filter((el: any) => el.checked).map((el: any) => el.ExamCD)[i],
                    SubCD:  selectedBundle.filter((el: any) => el.checked).map((el: any) => el.SubCD) [i],
                    BundleCode:el.BundleCode,
                    NoOfCopiesInBundle:el.NoOfCopiesInBundle,
                    RatePerCopy:el.RatePerCopy,
                    IsAlloted:true,
                    IsReceived:false,
                    IsSubmitted:false,
                    professorID:this.filteredNodal.find((pro:any)=>{return pro.checked==true}).UserID,
                    //CollegeID:this.AvailableBundles.find((pro:any)=>{return pro.checked==true}).CollegeID,
    
                  
                  });
                  i++; 
                });

              }
        else{
            selectedBundle.forEach((el:any) => {       
              allotment.push({
                AllotmentID :el.AllotmentID ,
                AllotmentNo:0,
                BundleCD:el.BundleCD,
                ExamCD:this.ctrl['ExamCD'].value.length>0?this.ctrl['ExamCD'].value[0].ExamCD:0,
                SubCD:this.ctrl['SubCD'].value,
                BundleCode:el.BundleCode,
                NoOfCopiesInBundle:el.NoOfCopiesInBundle,
                RatePerCopy:el.RatePerCopy,
                IsAlloted:true,
                IsReceived:false,
                IsSubmitted:false,
                professorID:this.filteredNodal.find((pro:any)=>{return pro.checked==true}).UserID,
                //CollegeID:this.AvailableBundles.find((pro:any)=>{return pro.checked==true}).CollegeID,

              
              });
            });
          }
    
            if(allotment.length>0){
              var a = selectedBundle.find((pro:any)=>{return pro.checked==true}).CollegeID;
              var p =  this.filteredNodal.find((pro:any)=>{return pro.checked==true}).UserID;
              var noofcoppies = selectedBundle.find((pro:any)=>{return pro.checked==true}).NoOfCopiesInBundle;
             
              if(this.AllRejectedBundle === true)               
             {

              obj={
                Ind:15,
                UnivCode:this.session.UnivCode,
                ExamCD:this.ctrl['ExamCD'].value.length>0?this.ctrl['ExamCD'].value[0].ExamCD:0, 
                SubCD:this.ctrl['SubCD'].value,                               
                dtAllotmentNodalToProfessor:allotment,  
                          
                AcademicYear:this.session.AcademicYear,
                CollegeID: a,
                ProfessorID : p,
                NoOfCopiesInBundle: noofcoppies,

              }

              }

             else{

                    
               obj={
                Ind:14,
                UnivCode:this.session.UnivCode,
                ExamCD:this.ctrl['ExamCD'].value.length>0?this.ctrl['ExamCD'].value[0].ExamCD:0, 
                SubCD:this.ctrl['SubCD'].value,                               
                dtAllotmentNodalToProfessor:allotment,  
                          
                AcademicYear:this.session.AcademicYear,
                CollegeID: a,
                ProfessorID : p,
                NoOfCopiesInBundle: noofcoppies,
               
              }
            }

         
              this.api.apiPostDataSet(obj,ApiUrls.NodalCopyallotmentActivity).subscribe((res)=>{
         
                if(res!=null && res.Table.length>0){
                  this.common.showPopupMsg(res.Table[0].ResultMsg,res.Table[0].Result,'300px');               
                  if (res.Table[0].Result == 1) {
                    this.IsOtherProfessor = false;
                    this.ctrl['SubjectDesc'].setValue('');
                    this.ctrl['SubCD'].setValue('');
                    this.ctrl['SubjectDescAll'].setValue('');
                    this.GetAllAvailableBundles = [];
                    this.AllRejectedBundle = false;
                    this.GetExamSubProfessorData();
                    this.filteredNodal = [];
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
     else if(v == 0)
     {

      let allotment:any[]=[];
      let obj:INodalCopyAllotment;
      let selectedBundle=this.AvailableBundles.filter((el:any)=>{return el.ExamCD==this.ctrl['ExamCD']?.value[0]?.ExamCD && el.SubCD==this.ctrl['SubCD'].value && el.checked==true});
      if(selectedBundle.length>0){     
        let prof=this.filteredNodal.find((pro:any)=>{return pro.checked==true});
        if(prof==null || Object.keys(prof).length==0){
          this.msg=['Select Professor !!',0]
        }
        else{
          const dialogRef = this.common.showPopupMsg('Are you sure want to allot ?',4,'300px','Yes','No');      
        dialogRef.afterClosed().subscribe(res=>{
          if(res==1){      
          
 


            selectedBundle.forEach((el:any) => {       
              allotment.push({
                AllotmentID :el.AllotmentID ,
                AllotmentNo:0,
                BundleCD:el.BundleCD,
                ExamCD:this.ctrl['ExamCD'].value.length>0?this.ctrl['ExamCD'].value[0].ExamCD:0,
                SubCD:this.ctrl['SubCD'].value,
                BundleCode:el.BundleCode,
                professorID:this.filteredNodal.find((pro:any)=>{return pro.checked==true}).UserID,
                NoOfCopiesInBundle:el.NoOfCopiesInBundle,
                RatePerCopy:el.RatePerCopy,
                IsAlloted:true,
                IsReceived:false,
                IsSubmitted:false,
                //CollegeID:this.AvailableBundles.find((pro:any)=>{return pro.checked==true}).CollegeID,


              });
            });

            if(allotment.length>0){
              var a = selectedBundle.find((pro:any)=>{return pro.checked==true}).CollegeID;
              var p =  this.filteredNodal.find((pro:any)=>{return pro.checked==true}).UserID;
              var noofcoppies = selectedBundle.find((pro:any)=>{return pro.checked==true}).NoOfCopiesInBundle;
               obj={
                Ind:11,
                UnivCode:this.session.UnivCode,
                ExamCD:this.ctrl['ExamCD'].value.length>0?this.ctrl['ExamCD'].value[0].ExamCD:0, 
                SubCD:this.ctrl['SubCD'].value,                               
                dtAllotmentNodalToProfessor:allotment,             
                AcademicYear:this.session.AcademicYear,
                CollegeID: a,
                ProfessorID : p,
                NoOfCopiesInBundle: noofcoppies,
               
              }
    
              this.api.apiPostDataSet(obj,ApiUrls.NodalCopyallotmentActivity).subscribe((res)=>{
         
                if(res!=null && res.Table.length>0){
            
                  this.common.showPopupMsg(res.Table[0].ResultMsg,res.Table[0].Result,'300px');               
                  if (res.Table[0].Result == 1) {
                    this.IsOtherProfessor = false;
                    this.ctrl['SubjectDesc'].setValue('');
                    this.ctrl['SubCD'].setValue('');
                    this.ctrl['SubjectDescAll'].setValue('');
                    this.GetExamSubProfessorData();
                    this.filteredNodal = [];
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
    else{

    }
    }
    clearForm(){   
      this.frmNodalAllotmentByUniversity.reset();
      this.ctrl['ExamCD'].setValue('');
      this.dtAvailableBundle.map((el:any)=>{return el.checked=false});
      this.filterAvailableBundle(0);
      this.filteredPending=[];
      this.filteredNodal=[];
      this.msg=[];
      this.IsOtherProfessor =false;
      this.isDisabled = true;
      this.AllRejectedBundle = false;  this.GetAllAvailableBundles = [];
    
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
}


