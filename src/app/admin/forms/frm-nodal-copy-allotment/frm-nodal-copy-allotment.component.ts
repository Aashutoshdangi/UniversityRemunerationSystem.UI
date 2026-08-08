import { Component, OnDestroy, OnInit, ViewChild , ElementRef } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { INodalCopyAllotment } from 'src/app/shared/models/INodalCopyAllotment'; 
import { ApiService } from 'src/app/shared/APIs/api.service';
import { CommonService } from 'src/app/shared/services/common.service';
import { ApiUrls } from 'src/app/shared/APIs/api-urls';
import { Subscription } from 'rxjs';
import { MatPaginator } from '@angular/material/paginator';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { INodal } from 'src/app/shared/models/INodal';
import * as XLSX from 'xlsx';
import * as FileSaver from 'file-saver';
import { saveAs } from 'file-saver';


@Component({
  selector: 'app-frm-nodal-copy-allotment',
  templateUrl: './frm-nodal-copy-allotment.component.html',
  styleUrls: ['./frm-nodal-copy-allotment.component.css']
})
export class FrmNodalCopyAllotmentComponent implements OnInit,OnDestroy {
  frmNodalAllotment:FormGroup;
  readonly session:INodal;
  dtExam:any[]=[];
  dtExcelFile:any;

  dropdownExamList:any;
  NewBundleCount!:number;
  AllotedBundlecount!:number; 
  TotalBundlecount!:number; 

  ddlAllSubjects:any;
  dtAllSubjects:any;
  dtSubject:any[]=[{ExamCD:''}];
  dtMap:any[]=[];
  dtThPaper:any[]=[{UnivSubCode:0}];
  dtNodal:any[]=[];
  filteredNodal:any[]=[];
  dtPendingAtProff:any=[];
  filteredPending:any=[]  
  dtAlloted:any[]=[];
  dtmstBundleCount:any[] = [];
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
       
    this.frmNodalAllotment=new FormGroup({
      ExamCD:new FormControl('',[Validators.required]),
      SubjectDesc:new FormControl('',[Validators.required]),
      SubCD:new FormControl('',[Validators.required]),
      CollegeID:new FormControl(''),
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
    let obj:INodalCopyAllotment={
      Ind:1,
      UnivCode:this.session.UnivCode,
      AcademicYear:this.session.AcademicYear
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
          this.AvailableBundles= this.dtAvailableBundle=res.Table5;
          this.filterAvailableBundle(0)
          this.dtPendingAtProff=res.Table6; 

          this.dtAlloted=res.Table7;  
           this.dtmstBundleCount = res.Table8;
          
 var NewAllotcount = 0 ;
 NewAllotcount = this.dtAvailableBundle.length;
  this.NewBundleCount = NewAllotcount;

  var TotalBundlecount = 0 ;
  TotalBundlecount = this.dtmstBundleCount.length;
   this.TotalBundlecount = TotalBundlecount;

    var TotalBundleAllotcount = 0;
    TotalBundleAllotcount = TotalBundlecount-NewAllotcount;
    this.AllotedBundlecount = TotalBundleAllotcount;

          
        }
      })
    )
  } 
   // Table data
  //  tableData = [
  //   { Name: 'John', Age: 30, City: 'New York' },
  //   { Name: 'Alice', Age: 25, City: 'London' },
  //   { Name: 'Bob', Age: 28, City: 'Paris' }
  // ];

//   exportToExcel(): void {

//     this.msg=[];
//     let obj:INodalCopyAllotment={
//       Ind:17,
//       UnivCode:this.session.UnivCode,
//       AcademicYear:this.session.AcademicYear
//     }
//     this._subscription.push(
//       this.api.apiPostDataSet(obj, ApiUrls.NodalCopyallotmentXL).subscribe((res: any) => {       
//         if (res != null && Object.keys(res).length > 0) {
        
 
//        this.dtExcelFile =  JSON.parse(res) ;




//    // const data = this.dtExcelFile; // your JSON array

//     const ws = XLSX.utils.json_to_sheet(this.dtExcelFile);
//     //const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(res);

  
//     // Make header bold
//     const range = XLSX.utils.decode_range(ws['!ref']!);
//     for (let C = range.s.c; C <= range.e.c; ++C) {
//       const cellAddress = XLSX.utils.encode_cell({ r: 0, c: C });
//       if (!ws[cellAddress]) continue;
//       if (!ws[cellAddress].s) ws[cellAddress].s = {};
//       ws[cellAddress].s.font = { bold: true, color: { rgb: "000000" } };
//     }
  
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
  
//     const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array', cellStyles: true });
//     const blob = new Blob([wbout], { type: 'application/octet-stream' });
//     saveAs(blob, 'DataExport.xlsx');
           
// // this.dtExcelFile = typeof res === 'string' ? JSON.parse(res) : res;

// // // Step 1: Generate worksheet
// // const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(this.dtExcelFile);

// // // Step 2: Get header keys
// // const headerKeys = Object.keys(this.dtExcelFile[0]);

// // // Step 3: Apply style to headers (first row A1, B1, etc.)
// // headerKeys.forEach((key, index) => {

// //   const cellAddress = XLSX.utils.encode_cell({ r: 0, c: index });
// //   if (!worksheet[cellAddress]) return;

// //   worksheet[cellAddress].s = {
// //     fill: { fgColor: { rgb: 'ADD8E6' } }, // light blue background
// //     font: { color: { rgb: '000000' }, bold: true }, // black font, bold
// //     alignment: { horizontal: 'center' }
// //   };
// // });
// // debugger;
// // // Step 4: Create workbook
// // const workbook: XLSX.WorkBook = {
// //   Sheets: { 'Sheet1': worksheet },
// //   SheetNames: ['Sheet1']
// // };

// // // Step 5: Write buffer and save
// // const excelBuffer: any = XLSX.write(workbook, {
// //   bookType: 'xlsx',
// //   type: 'array',
// //   cellStyles: true // IMPORTANT: enable cell styles
// // });

// // const blob: Blob = new Blob([excelBuffer], {
// //   type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
// // });

// // FileSaver.saveAs(blob, 'AllotedData.xlsx');



// //            this.dtExcelFile = typeof res === 'string' ? JSON.parse(res) : res;

// // const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(this.dtExcelFile);
// // worksheet['!rows']?.fill.apply
// // const workbook: XLSX.WorkBook = {
// //   Sheets: { 'Sheet1': worksheet },
// //   SheetNames: ['Sheet1']
// // };

// // const excelBuffer: any = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
// // const blob: Blob = new Blob([excelBuffer], {
// //   type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
// // });

// // FileSaver.saveAs(blob, 'AllotedData.xlsx');

        
//           // const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(res);
//           // const workbook: XLSX.WorkBook = {
//           //   Sheets: { 'Sheet1': worksheet },
//           //   SheetNames: ['Sheet1']
//           // };
//           // debugger;
//           // const excelBuffer: any = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
      
//           // const blob: Blob = new Blob([excelBuffer], {
//           //   type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
//           // });
      
//           // FileSaver.saveAs(blob, 'TableData.xlsx');

          
//         }
//       })
//     )
  
    
   
//   }

 
    
  

  // exportToExcel(): void {
  //   const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(this.AvailableBundles);
  //   const workbook: XLSX.WorkBook = {
  //     Sheets: { 'Sheet1': worksheet },
  //     SheetNames: ['Sheet1']
  //   };
  //   const excelBuffer: any = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });

  //   const blob: Blob = new Blob([excelBuffer], {
  //     type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  //   });

  //   FileSaver.saveAs(blob, 'data_export.xlsx');
  // }


  // @ViewChild('excelTable', { static: false }) excelTable!: ElementRef;
  // exportTableToExcel(): void {
  //   debugger;
  //   const ws: XLSX.WorkSheet = XLSX.utils.table_to_sheet(this.excelTable.nativeElement);
  //   const wb: XLSX.WorkBook = XLSX.utils.book_new();
  //   XLSX.utils.book_append_sheet(wb, ws, 'StyledSheet');

  //   const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
  //   const blob = new Blob([wbout], {
  //     type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  //   });

  //   FileSaver.saveAs(blob, 'StyledExport.xlsx');
  // }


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
    this.frmNodalAllotment.controls['SubjectDesc'].setValue('');
    this.frmNodalAllotment.controls['SubCD'].setValue('');
    this.frmNodalAllotment.controls['CollegeID'].setValue('');
    this.filteredPending=[];         
    this.msg=[];
  }
  filterProfessor(subname:string):void{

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
  onCbkOtherSubChange(event: MatCheckboxChange) {
    if (event.checked == true) {
      this.filteredNodal = [];
    } else {
      this.filterProfessor(this.ctrl['SubjectDesc'].value?.toUpperCase())
    }
  }
  filterOtherSubject(){    
  
    this.ddlAllSubjects=this.dtAllSubjects.filter((el:any)=>{return el.SubjectDesc!=this.ctrl['SubjectDesc'].value});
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
  onCbkProfessorClick(event:MatCheckboxChange,item:any){  

   this.msg=[];
    this.filteredNodal=this.filteredNodal.map((el:any)=>{
      if(el.CollegeID==item.CollegeID){
        el.checked=event.checked;
      }else{
        el.checked=false;
      }         
      return  el;
    })
  }  
  Save():void{  


    let allotment:any[]=[];
    let obj:INodalCopyAllotment;
    let selectedBundle=this.AvailableBundles.filter((el:any)=>{return el.ExamCD==this.ctrl['ExamCD']?.value[0]?.ExamCD && el.SubCD==this.ctrl['SubCD'].value && el.checked==true});

   //let selectedBundle=this.AvailableBundles.filter((el:any)=>{return el.ExamCD==this.ctrl['ExamCD']?.value[0]?.ExamCD && el.SubCD==this.ctrl['SubCD'].value && el.checked==true});
    if(selectedBundle.length>0){     
      let prof=this.filteredNodal.find((pro:any)=>{return pro.checked==true});
      if(prof==null || Object.keys(prof).length==0){
        this.msg=['Select Nodal College !!',0]
      }
      else{
        const dialogRef = this.common.showPopupMsg('Are you sure want to allot ?',4,'300px','Yes','No');      
      dialogRef.afterClosed().subscribe(res=>{
        if(res==1){      

          selectedBundle.forEach((el:any) => {       
            allotment.push({
            


              AllotmentNo:0,
              BundleCD:el.BundleCD,
              BundleCode:el.BundleCode,

              BundleID: el.BundleID , //selectedBundle.find((pro:any)=>{return pro.checked==true}).BundleID,
              ExamCD:this.ctrl['ExamCD'].value.length>0?this.ctrl['ExamCD'].value[0].ExamCD:0,
              SubCD:this.ctrl['SubCD'].value,
              CollegeID:this.filteredNodal.find((pro:any)=>{return pro.checked==true}).CollegeID,
              NoOfCopiesInBundle:el.NoOfCopiesInBundle,
              RatePerCopy:el.RatePerCopy,
              IsAlloted:true,
              IsReceived:false,
              IsSubmitted:false
            });
          });
       
          var BundleID = selectedBundle.find((pro:any)=>{return pro.checked==true}).BundleID;
          var CID = this.filteredNodal.find((pro:any)=>{return pro.checked==true}).CollegeID;
          var NoOfCopies =  selectedBundle.find((pro:any)=>{return pro.checked==true}).NoOfCopiesInBundle;
          if(allotment.length>0){
             obj={
              Ind:2,
              UnivCode:this.session.UnivCode,
             BundleID: BundleID,
              CollegeID:CID,
              NoOfCopiesInBundle : NoOfCopies,
              ExamCD:this.ctrl['ExamCD'].value.length>0?this.ctrl['ExamCD'].value[0].ExamCD:0, 
              SubCD:this.ctrl['SubCD'].value,                               
              dtAllotment:allotment,             
              AcademicYear:this.session.AcademicYear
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
  
    this.frmNodalAllotment.reset();
    this.ctrl['ExamCD'].setValue('');
    this.dtAvailableBundle.map((el:any)=>{return el.checked=false});
    this.filterAvailableBundle(0);
    this.filteredPending=[];
    this.filteredNodal=[];
    this.msg=[];
  }
  get ctrl(){
    return this.frmNodalAllotment.controls;
  }
  preventInvalidKey(event:KeyboardEvent,pattern:string):void{
    this.common.preventKey(event,pattern);
  }
  ngOnDestroy(): void {
    this.api.unSubscribe(this._subscription);
  }
}
