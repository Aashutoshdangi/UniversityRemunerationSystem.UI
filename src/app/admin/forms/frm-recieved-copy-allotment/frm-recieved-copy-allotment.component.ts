import { INodalCopyAllotment } from 'src/app/shared/models/INodalCopyAllotment'; 

import { AfterContentChecked, ChangeDetectorRef, Component , OnInit, ViewChild , ElementRef } from '@angular/core';
import { ApiService } from 'src/app/shared/APIs/api.service';
import { ApiUrls } from 'src/app/shared/APIs/api-urls';
import { CommonService } from 'src/app/shared/services/common.service';
import { Subject, Subscription } from 'rxjs';
import { MatTableDataSource } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';
import { MatSelectChange } from '@angular/material/select';
import { EmailValidator, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { INodal } from 'src/app/shared/models/INodal';
import { AllotmentInfoDialogComponent } from 'src/app/professor/forms/allotment-info-dialog/allotment-info-dialog.component'
import { IAllotment } from 'src/app/shared/models/IAllotment';
import { MatRadioChange } from '@angular/material/radio';

import { MatDialog } from '@angular/material/dialog';

//import { IUser } from 'src/app/shared/models/IUser';

import { HttpClient } from '@angular/common/http';
import * as XLSX from 'xlsx';
import * as FileSaver from 'file-saver';

import { saveAs } from 'file-saver';

import * as ExcelJS from 'exceljs';



interface INodalCollege {
  CollegeID: number;
  CollegeName: string;

}

@Component({
  selector: 'app-frm-recieved-copy-allotment',
  templateUrl: './frm-recieved-copy-allotment.component.html',
  styleUrls: ['./frm-recieved-copy-allotment.component.css']
})

export class FrmRecievedCopyAllotmentComponent implements OnInit {
  CollegeID!: number;
  CollegeIDforXL!: number;
  CollegeName!: string;
  frmRecievedCopy!: FormGroup;
  _subscription: Subscription[] = [];
  dtExcelFile:any[] = [];
  GetdtExcelFileData:any[] = [];

  GetdtExcelFileDataCollege:any[] = [];
  collegeFilter: string = '';
filteredColleges: any[] = [];
  //TblCollegeType!:ICollegeType;
  session:any;
  dtRecievedCheckedCopyFromNodal:any;
  dtSummaryCheckedCopyFromNodal:any;
Collegefilter:boolean = false;
  AllotmentRecievedColumns:string[]=['Sr.No.','AllotmentNo','SubjectDesc','BundleCode','Status','Action' ];
  ReceivedColumns:string[]=['Sr.No.','AllotmentNo','SubjectDesc','BundleCode','Status' ,'Action'];
  dtAllotmentSentbynodal:any;
  ReceivedDataSource:any;
  TblNodalCollege: INodalCollege[] = [];
  constructor(private api: ApiService,
    private common: CommonService,
    private changeDetector: ChangeDetectorRef,
    private fb: FormBuilder, private http: HttpClient ,private dialog:MatDialog ) {
    this.common.adminRights();
    this.session = this.common.session;
    
  }

  ngOnInit(): void {

    this.common.showLoader(true);
    this.CreateControls();
    this.GetData();
    this.filteredColleges = this.TblNodalCollege;
    this.common.showLoader(false);
  }
  onRdbChange(event:MatRadioChange):void{  

    if(event.value==2){
      this.dtAllotmentSentbynodal=this.dtSummaryCheckedCopyFromNodal.filter((el:any)=>{return   el.IsRecieveCheckedNodaltoUniv  === false && el.IsPaid  === false && el.IsSend === false});      
    }else if(event.value==3){
      this.dtAllotmentSentbynodal=this.dtSummaryCheckedCopyFromNodal.filter((el:any)=>{return  el.IsRecieveCheckedNodaltoUniv  === false && el.IsPaid  === false  && el.IsSend === true});
    }else{
      this.dtAllotmentSentbynodal=this.dtSummaryCheckedCopyFromNodal.filter((el:any)=>{return el.IsRecieveCheckedNodaltoUniv  === false && el.IsPaid  === false });
    }

  
  }

  GetData(){

    let obj: INodal = {
      Ind: 7,
      UnivCode: this.session.UnivCode,
      AcademicYear :this.session.AcademicYear,
    }
    this._subscription.push(
      this.api.apiPostDataSet(obj, ApiUrls.NodalActivity).subscribe(res => {

         this.TblNodalCollege = res.Table.sort((a: any, b: any) => (a.CollegeID < b.CollegeID) ? -1 : 1);
         this.dtSummaryCheckedCopyFromNodal = res.Table1; 

         this.dtRecievedCheckedCopyFromNodal = res.Table2; 
 
this.GetdtExcelFileData = res.Table3;

         let received=  this.dtRecievedCheckedCopyFromNodal.filter((el:any)=>{return el.IsUnversityCheckedRecieved   === true  })
       //  let SentbyNodal =this.dtRecievedCheckedCopyFromNodal.filter((el:any)=>{return el.IsUnversityCheckedRecieved === false})
       let SentbyNodal =this.dtSummaryCheckedCopyFromNodal.filter((el:any)=>{return  el.IsRecieveCheckedNodaltoUniv  === false && el.IsPaid  === false });

         //let submitted=this.dtRecievedCheckedCopyFromNodal.filter((el:any)=>{return el.IsAlloted==true && el.IsReceived==true && el.IsSubmitted==true})
         //this.CheckedCopyDataSource=new MatTableDataSource(allted);
         this.ReceivedDataSource=new MatTableDataSource(received);
         this.dtAllotmentSentbynodal=new MatTableDataSource(SentbyNodal);

        // this.dtNodal = res.Table1;
        // this.TblDistrictType = res.Table2.sort((a: any, b: any) => (a.DistrictID < b.DistrictID) ? -1 : 1);
     
        //  this.dtNodalGrid = new MatTableDataSource(res.Table3);
     
      }, error => {
        this.common.showToastMsg('Server not responding..', 0);
      }));
  }



  filterCollegeList() {
    debugger;
    const searchValue = this.collegeFilter.toLowerCase();
    this.filteredColleges = this.TblNodalCollege.filter(college =>
      college.CollegeName.toLowerCase().includes(searchValue)
    );
  }



  exportToExcel(): void {
    if(this.Collegefilter === true){

      let obj:INodalCopyAllotment={
       
        Ind:8,
        UnivCode:this.session.UnivCode,
        AcademicYear:this.session.AcademicYear,
        CollegeID: this.CollegeIDforXL 


      }
      this._subscription.push(
        this.api.apiPostDataSet(obj, ApiUrls.NodalActivity).subscribe((res: any) => {       
          if (res != null && Object.keys(res).length > 0) {

         this.GetdtExcelFileDataCollege =  res.Table;   // JSON.parse(res) ;
         if(this.GetdtExcelFileDataCollege[0]["Result"] === 0 ){
          this.common.showPopupMsg('No Allotment Available',0,'300px');    
          return;
         }

          var lastline = this.GetdtExcelFileDataCollege.length + 3;
           var clgname = this.GetdtExcelFileDataCollege[0]["CollegeName"];


           const workbook = new ExcelJS.Workbook();
              const worksheet = workbook.addWorksheet('Collegewise');
              
              // Step 1: Define columns first (this sets the structure of the worksheet)
              const columns = Object.keys(this.GetdtExcelFileDataCollege[0] || {})
                .filter(key => key !== 'AcademicYear' && key !== 'IsActive' && key !== 'DistrictID')
                .map(key => ({ header: key, key, width: 20 }));
              
              worksheet.columns = columns;
              
              // Step 2: Add a title row AFTER setting the columns
              worksheet.insertRow(1, []); // Blank row to reserve space for merging
              const lastCol = worksheet.getColumn(columns.length).letter;
              worksheet.mergeCells(`A1:${lastCol}1`);
              worksheet.getCell('A1').value =  clgname +'(Allotment List)'; // ✅ Your custom heading
              worksheet.getCell('A1').font = { size: 14, bold: true };
              worksheet.getCell('A1').alignment = { horizontal: 'center', vertical: 'middle' };
              worksheet.getCell('A1').fill = {
                type: 'pattern',
                pattern: 'solid',
                fgColor: { argb: 'FFFFCC00' } // Yellow
              };
              const now = new Date();
          const downloadDate = `${now.getDate().toString().padStart(2, '0')}/${
            (now.getMonth() + 1).toString().padStart(2, '0')}/${now.getFullYear()}`;// or use .toISOString() for full date-time
          worksheet.insertRow(2, [`Download Date: ${downloadDate}`]);
          worksheet.mergeCells(`A2:${worksheet.getColumn(columns.length).letter}2`);
          worksheet.getCell('A2').font = { italic: true, size: 12 };
          worksheet.getCell('A2').alignment = { horizontal: 'center' };
          worksheet.getCell('A2').fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: 'FFD9EAD3' } // light green
          };
              // Step 3: Add your data starting from row 3
              this.GetdtExcelFileDataCollege.forEach(item => worksheet.addRow(item));
              
              // Step 4: Style the header row (row 2)
              const headerRow = worksheet.getRow(3);
              headerRow.eachCell(cell => {
                cell.font = { bold: true, color: { argb: 'FFFFFFFF' } };
                cell.fill = {
                  type: 'pattern',
                  pattern: 'solid',
                  fgColor: { argb: 'FF0070C0' }
                };
                cell.alignment = { horizontal: 'center', vertical: 'middle' };
              });
              const LastRow = worksheet.getRow(lastline);
         LastRow.eachCell(cell => {
           cell.font = { bold: true, color: { argb: 'FFFFFFFF' } };      // white, bold
           cell.fill = {
             type: 'pattern',
             pattern: 'solid',
             fgColor: { argb: 'FF0070C0' }  // blue background (#0070C0)
           };
           cell.alignment = { horizontal: 'center', vertical: 'middle' };
         });
              // Step 5: Style data rows
              worksheet.eachRow((row, rowNumber) => {
                if (rowNumber <= 2) return;
                row.eachCell(cell => {
                  cell.alignment = { horizontal: 'center', vertical: 'middle' };
                });
              });
              
              // Step 6: Save to file
              workbook.xlsx.writeBuffer().then(buffer => {
                const blob = new Blob([buffer], { type: 'application/octet-stream' });
                saveAs(blob,  clgname +' AllotmentMIS.xlsx');
              });
              
  
      //    const workbook = new ExcelJS.Workbook();
      //    const worksheet = workbook.addWorksheet('Collegewise');

         
       
      //    // 2) Define columns based on your first row's keys
      //    const columns = Object.keys(this.dtExcelFile[0] || {}).map(key => ({
      //      header: key,
      //      key,
      //      width: 20   // you can adjust widths
      //    }));
      //    worksheet.columns = columns;
      
      //    // 3) Add your data rows
      //    this.dtExcelFile.forEach(item => worksheet.addRow(item));
       
      //    // 4) Style the header row (row 1) lastline
      //    const headerRow = worksheet.getRow(1);
      //    headerRow.eachCell(cell => {
      //      cell.font = { bold: true, color: { argb: 'FFFFFFFF' } };      // white, bold
      //      cell.fill = {
      //        type: 'pattern',
      //        pattern: 'solid',
      //        fgColor: { argb: 'FF0070C0' }  // blue background (#0070C0)
      //      };
      //      cell.alignment = { horizontal: 'center', vertical: 'middle' };
      //    });
      //    const LastRow = worksheet.getRow(lastline);
      //    LastRow.eachCell(cell => {
      //      cell.font = { bold: true, color: { argb: 'FFFFFFFF' } };      // white, bold
      //      cell.fill = {
      //        type: 'pattern',
      //        pattern: 'solid',
      //        fgColor: { argb: 'FF0070C0' }  // blue background (#0070C0)
      //      };
      //      cell.alignment = { horizontal: 'center', vertical: 'middle' };
      //    });

      //    // 5) Center-align all other cells
      //    worksheet.eachRow((row, rowNumber) => {
      //      if (rowNumber === 1) return;  // skip header
      //      row.eachCell(cell => {
      //        cell.alignment = { horizontal: 'center', vertical: 'middle' };
      //      });
      //    });

      //    // 6) Write the workbook to a buffer and trigger download
      //    workbook.xlsx.writeBuffer().then(buffer => {
      //      const blob = new Blob([buffer], { type: 'application/octet-stream' });
      //      saveAs(blob,'AllomentReport.xlsx' );
      //    }).catch(err => {
      //      console.error('Excel export failed:', err);
      //    });
        
           }
        })
       )
    
      }
    
    else{
      // let obj:INodalCopyAllotment={
       
      //   Ind:17,
      //   UnivCode:this.session.UnivCode,
      //   AcademicYear:this.session.AcademicYear
      // }
    

      // this._subscription.push(
      //   this.api.apiPostDataSet(obj, ApiUrls.NodalCopyallotmentXL).subscribe((res: any) => {       
      //     if (res != null && Object.keys(res).length > 0) {


       //  this.dtExcelFile =   this.GetdtExcelFileData //    JSON.parse(res) ;

         
         var lastline = this.GetdtExcelFileData.length + 3;
        

         const workbook = new ExcelJS.Workbook();
            const worksheet = workbook.addWorksheet('Collegewise');
            
            // Step 1: Define columns first (this sets the structure of the worksheet)
            const columns = Object.keys(this.GetdtExcelFileData[0] || {})
              .filter(key => key !== 'AcademicYear' && key !== 'IsActive' && key !== 'DistrictID')
              .map(key => ({ header: key, key, width: 20 }));
            
            worksheet.columns = columns;
            
            // Step 2: Add a title row AFTER setting the columns
            worksheet.insertRow(1, []); // Blank row to reserve space for merging
            const lastCol = worksheet.getColumn(columns.length).letter;
            worksheet.mergeCells(`A1:${lastCol}1`);
            worksheet.getCell('A1').value =  ' College Wise Allotment List'; // ✅ Your custom heading
            worksheet.getCell('A1').font = { size: 14, bold: true };
            worksheet.getCell('A1').alignment = { horizontal: 'center', vertical: 'middle' };
            worksheet.getCell('A1').fill = {
              type: 'pattern',
              pattern: 'solid',
              fgColor: { argb: 'FFFFCC00' } // Yellow
            };
            const now = new Date();
        const downloadDate = `${now.getDate().toString().padStart(2, '0')}/${
          (now.getMonth() + 1).toString().padStart(2, '0')}/${now.getFullYear()}`;// or use .toISOString() for full date-time
        worksheet.insertRow(2, [`Download Date: ${downloadDate}`]);
        worksheet.mergeCells(`A2:${worksheet.getColumn(columns.length).letter}2`);
        worksheet.getCell('A2').font = { italic: true, size: 12 };
        worksheet.getCell('A2').alignment = { horizontal: 'center' };
        worksheet.getCell('A2').fill = {
          type: 'pattern',
          pattern: 'solid',
          fgColor: { argb: 'FFD9EAD3' } // light green
        };
            // Step 3: Add your data starting from row 3
            this.GetdtExcelFileData.forEach(item => worksheet.addRow(item));
            
            // Step 4: Style the header row (row 2)
            const headerRow = worksheet.getRow(3);
            headerRow.eachCell(cell => {
              cell.font = { bold: true, color: { argb: 'FFFFFFFF' } };
              cell.fill = {
                type: 'pattern',
                pattern: 'solid',
                fgColor: { argb: 'FF0070C0' }
              };
              cell.alignment = { horizontal: 'center', vertical: 'middle' };
            });
            const LastRow = worksheet.getRow(lastline);
       LastRow.eachCell(cell => {
         cell.font = { bold: true, color: { argb: 'FFFFFFFF' } };      // white, bold
         cell.fill = {
           type: 'pattern',
           pattern: 'solid',
           fgColor: { argb: 'FF0070C0' }  // blue background (#0070C0)
         };
         cell.alignment = { horizontal: 'center', vertical: 'middle' };
       });
            // Step 5: Style data rows
            worksheet.eachRow((row, rowNumber) => {
              if (rowNumber <= 2) return;
              row.eachCell(cell => {
                cell.alignment = { horizontal: 'center', vertical: 'middle' };
              });
            });
            
            // Step 6: Save to file
            workbook.xlsx.writeBuffer().then(buffer => {
              const blob = new Blob([buffer], { type: 'application/octet-stream' });
              saveAs(blob, 'CollegeWiseAllotment(MIS).xlsx');
            });
            
        //   var lastline = this.dtExcelFile.length + 1;
  
        //  const workbook = new ExcelJS.Workbook();
        //  const worksheet = workbook.addWorksheet('Collegewise');
       
        //  // 2) Define columns based on your first row's keys
        //  const columns = Object.keys(this.dtExcelFile[0] || {}).map(key => ({
        //    header: key,
        //    key,
        //    width: 20   // you can adjust widths
        //  }));
        //  worksheet.columns = columns;
       
        //  // 3) Add your data rows
        //  this.dtExcelFile.forEach(item => worksheet.addRow(item));
       
        //  // 4) Style the header row (row 1) lastline
        //  const headerRow = worksheet.getRow(1);
        //  headerRow.eachCell(cell => {
        //    cell.font = { bold: true, color: { argb: 'FFFFFFFF' } };      // white, bold
        //    cell.fill = {
        //      type: 'pattern',
        //      pattern: 'solid',
        //      fgColor: { argb: 'FF0070C0' }  // blue background (#0070C0)
        //    };
        //    cell.alignment = { horizontal: 'center', vertical: 'middle' };
        //  });
        //  const LastRow = worksheet.getRow(lastline);
        //  LastRow.eachCell(cell => {
        //    cell.font = { bold: true, color: { argb: 'FFFFFFFF' } };      // white, bold
        //    cell.fill = {
        //      type: 'pattern',
        //      pattern: 'solid',
        //      fgColor: { argb: 'FF0070C0' }  // blue background (#0070C0)
        //    };
        //    cell.alignment = { horizontal: 'center', vertical: 'middle' };
        //  });

        //  // 5) Center-align all other cells
        //  worksheet.eachRow((row, rowNumber) => {
        //    if (rowNumber === 1) return;  // skip header
        //    row.eachCell(cell => {
        //      cell.alignment = { horizontal: 'center', vertical: 'middle' };
        //    });
        //  });

        //  // 6) Write the workbook to a buffer and trigger download
        //  workbook.xlsx.writeBuffer().then(buffer => {
        //    const blob = new Blob([buffer], { type: 'application/octet-stream' });
        //    saveAs(blob,'AllomentReport.xlsx' );
        //  }).catch(err => {
        //    console.error('Excel export failed:', err);
        //  });
        
    //     })
    //   )
    
    // }
  }
     
    }
  
   
      
  
    @ViewChild('excelTable', { static: false }) excelTable!: ElementRef;
    exportTableToExcel(): void {
      debugger;
      const ws: XLSX.WorkSheet = XLSX.utils.table_to_sheet(this.excelTable.nativeElement);
      const wb: XLSX.WorkBook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'StyledSheet');
  
      const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
      const blob = new Blob([wbout], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });
  
      FileSaver.saveAs(blob, 'StyledExport.xlsx');
    }
  
  
    view(allotmentObj:any){
  
      const dialogRef= this.dialog.open(AllotmentInfoDialogComponent,{
        disableClose:true,
        width:'600px',  
        data:allotmentObj,                            
      });
    }
    receive(item:IAllotment):void{

        const dialogRef = this.common.showPopupMsg('Are you sure want to receive allotment ?',4,'371px','Yes','No');    
        dialogRef.afterClosed().subscribe(result => {
          if (result == 1) { 
            let obj:IAllotment={
              Ind:8,          
              AllotmentID:item.AllotmentID, 
              UnivCode:this.session.UnivCode 
            }
            this._subscription.push(
              this.api.apiPostDataSet(obj, ApiUrls.allotmentActivity).subscribe((res: any) => {                   
                if(res != null && Object.keys(res).length > 0) {
                  if(res.Table[0].Result==1){
                    this.GetData();
                  }
                  this.common.showPopupMsg(res.Table[0].ResultMsg,res.Table[0].Result,'330px');                                
                }
                else{
                  this.common.showPopupMsg('Internal Server Error',0,'300px');               
                }
              })
            );
          }
        });    
      }
  
  get frm() {
    return this.frmRecievedCopy.controls;
  }
  CreateControls() {
    this.frmRecievedCopy = this.fb.group({
      CollegeTypeID: [""],
      EmailID: [''],
      ContactNo: [""],
      Address: [''],
      DistrictTypeID: [""],
      InChargeName: [''],
      InChargeContactNo: [''],
    })
  }

  filterCollegeType(e: MatSelectChange) 
  {
   // this.dtNodalFilter = new MatTableDataSource(this.dtNodal.filter((el:any)=>{return e.value==el.CollegeID}));
    
    let received=this.dtRecievedCheckedCopyFromNodal.filter((el:any)=>{return el.IsUnversityCheckedRecieved === true && el.CollegeID == e.value})
   // let SentbyNodal =this.dtRecievedCheckedCopyFromNodal.filter((el:any)=>{return el.IsUnversityCheckedRecieved === false && el.CollegeID == e.value})
   let SentbyNodal =this.dtSummaryCheckedCopyFromNodal.filter((el:any)=>{return  el.IsRecieveCheckedNodaltoUniv  === false && el.IsPaid  === false  && el.CollegeID == e.value});

    //let submitted=this.dtRecievedCheckedCopyFromNodal.filter((el:any)=>{return el.IsAlloted==true && el.IsReceived==true && el.IsSubmitted==true})
    //this.CheckedCopyDataSource=new MatTableDataSource(allted);
    this.ReceivedDataSource=new MatTableDataSource(received);
    this.dtAllotmentSentbynodal=new MatTableDataSource(SentbyNodal);

this.Collegefilter = true;
this.CollegeIDforXL =  e.value;

  

  }

  
  SaveNodal(){

  }
  
  
  clearForm(){  
  
    this.frmRecievedCopy.reset();
    let received=this.dtRecievedCheckedCopyFromNodal.filter((el:any)=>{return el.IsUnversityCheckedRecieved === true})
   // let SentbyNodal =this.dtRecievedCheckedCopyFromNodal.filter((el:any)=>{return el.IsUnversityCheckedRecieved === false})
   let SentbyNodal =this.dtSummaryCheckedCopyFromNodal.filter((el:any)=>{return  el.IsRecieveCheckedNodaltoUniv  === false && el.IsPaid  === false });

    //let submitted=this.dtRecievedCheckedCopyFromNodal.filter((el:any)=>{return el.IsAlloted==true && el.IsReceived==true && el.IsSubmitted==true})
    //this.CheckedCopyDataSource=new MatTableDataSource(allted);
    this.ReceivedDataSource=new MatTableDataSource(received);
    this.dtAllotmentSentbynodal=new MatTableDataSource(SentbyNodal);

    this.Collegefilter = false;

   
   
  }
}

    
  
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
     //  const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(this.dtExcelFile);

        //  // 2) Compute the full range
        //  const range = XLSX.utils.decode_range(ws['!ref']!);
       
        //  // 3) Loop through every cell and apply center alignment
        //  for (let R = range.s.r; R <= range.e.r; ++R) {
        //    for (let C = range.s.c; C <= range.e.c; ++C) {
        //      const addr = XLSX.utils.encode_cell({ r: R, c: C });
        //      const cell = ws[addr];
        //      if (!cell) continue;
       
        //      cell.s = cell.s || {};
        //      // Center horizontally (and vertically if you like)
        //      cell.s.alignment = { horizontal: 'center', vertical: 'center' };
       
        //      // If it’s the header row (row 0), add blue fill + white bold font
        //      if (R === range.s.r) {
        //        cell.s.font = {
        //          bold: true,
        //          color: { rgb: 'FFFFFFFF' }    // white
        //        };
        //        cell.s.fill = {
        //          fgColor: { rgb: 'FF0070C0' } // blue (hex #0070C0)
        //        };
        //      }
        //    }
        //  }
       
        //  // 4) Create workbook & append sheet
        //  const wb: XLSX.WorkBook = XLSX.utils.book_new();
        //  XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
       
        //  // 5) Write with styles enabled
        //  const wbout: ArrayBuffer = XLSX.write(wb, {
        //    bookType: 'xlsx',
        //    type: 'array',
        //    cellStyles: true
        //  });
       
        //  // 6) Trigger download
        //  const blob = new Blob([wbout], { type: 'application/octet-stream' });
        //  saveAs(blob, 'Finaldata AllomentReport.xlsx');
  
  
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
  //     saveAs(blob, 'AllomentReport.xlsx');
             
  // // this.dtExcelFile = typeof res === 'string' ? JSON.parse(res) : res;
  
  // // // Step 1: Generate worksheet
  // // const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(this.dtExcelFile);
  
  // // // Step 2: Get header keys
  // // const headerKeys = Object.keys(this.dtExcelFile[0]);
  
  // // // Step 3: Apply style to headers (first row A1, B1, etc.)
  // headerKeys.forEach((key, index) => {
  
  //   const cellAddress = XLSX.utils.encode_cell({ r: 0, c: index });
  //   if (!worksheet[cellAddress]) return;
  
  //   worksheet[cellAddress].s = {
  //     fill: { fgColor: { rgb: 'ADD8E6' } }, // light blue background
  //     font: { color: { rgb: '000000' }, bold: true }, // black font, bold
  //     alignment: { horizontal: 'center' }
  //   };
  // });
  // debugger;
  // // Step 4: Create workbook
  // const workbook: XLSX.WorkBook = {
  //   Sheets: { 'Sheet1': worksheet },
  //   SheetNames: ['Sheet1']
  // };
  
  // // Step 5: Write buffer and save
  // const excelBuffer: any = XLSX.write(workbook, {
  //   bookType: 'xlsx',
  //   type: 'array',
  //   cellStyles: true // IMPORTANT: enable cell styles
  // });
  
  // const blob: Blob = new Blob([excelBuffer], {
  //   type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  // });
  
  // FileSaver.saveAs(blob, 'AllotedData.xlsx');
  
  
  
  //            this.dtExcelFile = typeof res === 'string' ? JSON.parse(res) : res;
  
  // const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(this.dtExcelFile);
  // worksheet['!rows']?.fill.apply
  // const workbook: XLSX.WorkBook = {
  //   Sheets: { 'Sheet1': worksheet },
  //   SheetNames: ['Sheet1']
  // };
  
  // const excelBuffer: any = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  // const blob: Blob = new Blob([excelBuffer], {
  //   type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  // });
  
  // FileSaver.saveAs(blob, 'AllotedData.xlsx');
  
          
            // const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(res);
            // const workbook: XLSX.WorkBook = {
            //   Sheets: { 'Sheet1': worksheet },
            //   SheetNames: ['Sheet1']
            // };
            // debugger;
            // const excelBuffer: any = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
        
            // const blob: Blob = new Blob([excelBuffer], {
            //   type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
            // });
        
            // FileSaver.saveAs(blob, 'TableData.xlsx');
  
  