import { AfterContentChecked, ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ApiService } from 'src/app/shared/APIs/api.service';
import { ApiUrls } from 'src/app/shared/APIs/api-urls';
import { CommonService } from 'src/app/shared/services/common.service';
import { Subject, Subscription } from 'rxjs';
import { MatTableDataSource } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';
import { MatSelectChange } from '@angular/material/select';
import { EmailValidator, FormBuilder, FormGroup, Validators } from '@angular/forms';
//import { IUser } from 'src/app/shared/models/IUser';
import { INodal } from 'src/app/shared/models/INodal';
import { HttpClient } from '@angular/common/http';
import * as XLSX from 'xlsx';
import * as FileSaver from 'file-saver';

import { saveAs } from 'file-saver';

import * as ExcelJS from 'exceljs';


// import * as XLSX from 'xlsx';
// import { Console } from 'console';
interface ICollegeType {
  CollegeID: number;
  CollegeName: string;

}
interface IDistrictType {
  DistrictID: number;
  DistrictName: string;
}
export interface NodalData {
  NodalID: number;
  CollegeID: number;
  CollegeName: string;
  EmailID: string;
  Address: string;
  ContactNo: string;
  DistrictName: string;
  InChargeName: string;
  InChargeContactNo: string;
  IsActive: Number;
}

@Component({
  selector: 'app-frm-nodal-creation',
  templateUrl: './frm-nodal-creation.component.html',
  styleUrls: ['./frm-nodal-creation.component.css']
})
export class FrmNodalCreationComponent implements OnInit, OnDestroy, AfterContentChecked {

  frmNodal!: FormGroup;
  TblCollegeType!: ICollegeType[];
  TblDistrictType!: IDistrictType[];
  dtNodal!: INodal[];
  dtNodalFilter!:any;
  TblNodal!: any;
  dtNodalGridForXL :any[] = [];
  dtNodalGridForXLtry :any[] = [];

  NodalIDForCss!:any;
  noduleData:any=[];
 
  displayedColumns: string[] = [
    'NodalID', 'CollegeID', 'CollegeName', 'EmailID', 
    'Address', 'ContactNo', 'DistrictName', 
    'InChargeName', 'InChargeContactNo', 'LoginPassword',  'Active', 'Edit'
  ];
  dtNodalGrid = new MatTableDataSource<NodalData>([]);
  
  session: INodal;
  isEdit: boolean = false;
  msg: any[] = ['', 0];
  _subscription: Subscription[] = [];

  sort: any;

  constructor(private api: ApiService,
    private common: CommonService,
    private changeDetector: ChangeDetectorRef,
    private fb: FormBuilder, private http: HttpClient) {
    this.common.adminRights();
    this.session = this.common.session;
  }
  ngOnInit(): void {
    
    this.common.showLoader(true);
    this.CreateControls();
    this.GetNodalData();
    this.common.showLoader(false);

    this.dtNodalGrid.filterPredicate = (data: NodalData, filter: string) => {
            return Object.values(data).some(value => 
             value != null && value.toString().toLowerCase().includes(filter)
          );
          };
    
    
  }
  ShowPassword(pass: any) {

    this.common.showPopupMsg(`Password is : ${pass}`,2,'237px');       
  }

  clearSearch() {
    // Clear the text box
  
    this.dtNodalGrid.filter = ''; // Clear the filter on the grid
    this.dtNodalGrid.paginator?.firstPage(); // Reset to first page (if paginator exists)
  }

//   ngOnInit(): void {
//     this.common.showLoader(true);
//     this.CreateControls();
//     this.GetNodalData();
//     this.common.showLoader(false);

//     // Set up custom filterPredicate for filtering across all columns
//     this.dtNodalGrid.filterPredicate = (data: NodalData, filter: string) => {
//       return Object.values(data).some(value => 
//         value != null && value.toString().toLowerCase().includes(filter)
//       );
//     };
// }
ngAfterViewInit() {
  this.dtNodalGrid.paginator = this.paginator;
}

  @ViewChild(MatPaginator) paginator!: MatPaginator;
applyFilter(event: Event) {       
  const filterValue = (event.target as HTMLInputElement).value;
  this.dtNodalGrid.filter = filterValue.trim().toLowerCase();
}

  ngAfterContentChecked(): void {
    this.changeDetector.detectChanges();

    
   }
  preventInvalidKey(event: KeyboardEvent, pattern: string) {
    this.common.preventKey(event,pattern);    
  }
  CreateControls() {
    this.frmNodal = this.fb.group({
      CollegeTypeID: [""],
      EmailID: [''],
      ContactNo: [""],
      Address: [''],
      DistrictTypeID: [""],
      InChargeName: [''],
      InChargeContactNo: [''],
    })
  }
  
  GetNodalData() {
    let obj: INodal = {
      Ind: 1,
      UnivCode: this.session.UnivCode,
    }
    this._subscription.push(
      this.api.apiPostDataSet(obj, ApiUrls.NodalActivity).subscribe(res => {
       
        this.TblCollegeType = res.Table.sort((a: any, b: any) => (a.CollegeID < b.CollegeID) ? -1 : 1);
        this.TblNodal = res.Table1;
        this.dtNodal = res.Table1;
        this.TblDistrictType = res.Table2.sort((a: any, b: any) => (a.DistrictID < b.DistrictID) ? -1 : 1);
     
         this.dtNodalGrid = new MatTableDataSource(res.Table3);

          this.dtNodalGridForXLtry  = res.Table3;
     
      }, error => {
        this.common.showToastMsg('Server not responding..', 0);
      }));
  }


  GetNodalXL() {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Collegewise');
    
    // Step 1: Define columns first (this sets the structure of the worksheet)
    const columns = Object.keys(this.dtNodalGridForXLtry[0] || {})
      .filter(key => key !== 'LoginPassword' && key !== 'IsActive' && key !== 'DistrictID')
      .map(key => ({ header: key, key, width: 20 }));
    
    worksheet.columns = columns;
    
    // Step 2: Add a title row AFTER setting the columns
    worksheet.insertRow(1, []); // Blank row to reserve space for merging
    const lastCol = worksheet.getColumn(columns.length).letter;
    worksheet.mergeCells(`A1:${lastCol}1`);
    worksheet.getCell('A1').value = 'Nodal College List'; // ✅ Your custom heading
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
    this.dtNodalGridForXLtry.forEach(item => worksheet.addRow(item));
    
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
      saveAs(blob, 'NodalColleges.xlsx');
    });
    

        //          const workbook = new ExcelJS.Workbook();
        //          const worksheet = workbook.addWorksheet('Collegewise');
               
        //          // 2) Define columns based on your first row's keys
              
        //         const columns = Object.keys(this.dtNodalGridForXLtry[0] || {})
        //             .filter(key => key !== 'LoginPassword' &&  key !== 'IsActive'  &&  key !== 'DistrictID').map(key => ({    header: key,    key,    width: 20  }));// skip this column
                  
        //             worksheet.columns = columns;
       
        //          // 3) Add your data rows
        //          this.dtNodalGridForXLtry.forEach(item => worksheet.addRow(item));
               
        //          // 4) Style the header row (row 1) lastline
        //          const headerRow = worksheet.getRow(1);
        //          headerRow.eachCell(cell => {
        //            cell.font = { bold: true, color: { argb: 'FFFFFFFF' } };      // white, bold
        //            cell.fill = {
        //              type: 'pattern',
        //              pattern: 'solid',
        //              fgColor: { argb: 'FF0070C0' }  // blue background (#0070C0)
        //            };
        //            cell.alignment = { horizontal: 'center', vertical: 'middle' };
        //          });
                
        
        //          // 5) Center-align all other cells
        //          worksheet.eachRow((row, rowNumber) => {
        //            if (rowNumber === 1) return;  // skip header
   
        //            row.eachCell(cell => {
        //              cell.alignment = { horizontal: 'center', vertical: 'middle' };
        //            });
        //          });
        //          worksheet.columns;
        //          // 6) Write the workbook to a buffer and trigger download
        //          workbook.xlsx.writeBuffer().then(buffer => {
        //            const blob = new Blob([buffer], { type: 'application/octet-stream' });
        //            saveAs(blob,'NodalColleges.xlsx' );
        //          }).catch(err => {
        //            console.error('Excel export failed:', err);
        //          });
                
        //         //  }
        //       //   )
        //       // )
          }


         //////////////////this is for column skip in xl 

//          const workbook = new ExcelJS.Workbook();
// const worksheet = workbook.addWorksheet('Collegewise');

// // 1) Exclude the 'loginpasswrd' column from the columns list
// const columns = Object.keys(this.dtNodalGridForXLtry[0] || {})
//   .filter(key => key !== 'loginpasswrd')  // skip this column
//   .map(key => ({
//     header: key,
//     key,
//     width: 20
//   }));

// worksheet.columns = columns;

// // 2) Add your data rows, excluding the 'loginpasswrd' field
// this.dtNodalGridForXLtry.forEach(item => {
//   const filteredItem = Object.fromEntries(
//     Object.entries(item).filter(([key]) => key !== 'loginpasswrd')
//   );
//   worksheet.addRow(filteredItem);
// });

// // 3) Style the header row
// const headerRow = worksheet.getRow(1);
// headerRow.eachCell(cell => {
//   cell.font = { bold: true, color: { argb: 'FFFFFFFF' } }; // white text
//   cell.fill = {
//     type: 'pattern',
//     pattern: 'solid',
//     fgColor: { argb: 'FF0070C0' } // blue background
//   };
//   cell.alignment = { horizontal: 'center', vertical: 'middle' };
// });

// // 4) Center-align all other rows
// worksheet.eachRow((row, rowNumber) => {
//   if (rowNumber === 1) return;  // skip header row
//   row.eachCell(cell => {
//     cell.alignment = { horizontal: 'center', vertical: 'middle' };
//   });
// });

// // 5) Export to Excel
// workbook.xlsx.writeBuffer().then(buffer => {
//   const blob = new Blob([buffer], { type: 'application/octet-stream' });
//   saveAs(blob, 'NodalColleges.xlsx');
// }).catch(err => {
//   console.error('Excel export failed:', err);
// });



  sortNodal(arrNodal: any[]) {
    return arrNodal.sort((a, b) => a.CollegeName.localeCompare(b.CollegeName));
  }
   SaveNodal() {
 
    let editCollegeFill = this.TblCollegeType.find(item => item.CollegeID == this.frm['CollegeTypeID'].value);
    let editDistrictFill = this.TblDistrictType.find(item => item.DistrictID == this.frm['DistrictTypeID'].value);
    if (this.frmNodal.valid) {
      let obj: INodal = {
        Ind: this.isEdit ? 3 : 2,
    
        UnivCode: this.session.UnivCode,
        CollegeID: this.frm['CollegeTypeID'].value,
        CollegeName: editCollegeFill?.CollegeName,
        EmailID: this.frm['EmailID'].value,
        ContactNo: this.frm['ContactNo'].value,
        Address: this.frm['Address'].value,
        DistrictID: this.frm['DistrictTypeID'].value,
        DistrictName: editDistrictFill?.DistrictName,
        InChargeContactNo: this.frm['InChargeContactNo'].value,
        InChargeName: this.frm['InChargeName'].value
      };
      
      this._subscription.push(
        this.api.apiPostDataSet(obj, ApiUrls.NodalActivity).subscribe(res => {
          if (res.Table[0] != null ) {
            
              this.GetNodalData();
              this.isEdit = false;
              this.frmNodal.get('CollegeTypeID')?.enable();
              this.common.showPopupMsg(res.Table[0].ResultMsg, res.Table[0].Result, '320px');
              this.frmNodal.reset(); 
              this.NodalIDForCss = null;
              this.clearSearch();
              if(res.Table[0].Result ==0){
                this.frmNodal.markAsPristine(); // Mark the form as pristine (untouched)
                this.frmNodal.markAsUntouched(); // Mark all fields as untouched
                this.frmNodal.updateValueAndValidity();
                
              }
          }
          else {
            this.msg = [res.status, 0];
          }
        }, error => {
          this.common.showToastMsg('Server not responding..', 0);
        })
      );
    }
  }
  filterCollegeType(e: MatSelectChange) 
  {
    this.dtNodalFilter =new MatTableDataSource(this.dtNodal.filter((el:any)=>{return e.value==el.CollegeID}));
     var id =this.dtNodalFilter.filteredData[0].DistrictID;
     let editCollegeFill = this.TblDistrictType.find(item => item.DistrictID == id);
      this.frmNodal.patchValue({
       EmailID: this.dtNodalFilter.filteredData[0].EmailID,
       ContactNo: this.dtNodalFilter.filteredData[0].ContactNo,
       Address: this.dtNodalFilter.filteredData[0].Address,
       DistrictTypeID: editCollegeFill ? editCollegeFill.DistrictID : "",
       InChargeName: this.dtNodalFilter.filteredData[0].InChargeName,
       InChargeContactNo: this.dtNodalFilter.filteredData[0].InChargeContactNo
    })

  }

  ActiveDeactiveNodal(Ndl: any) {

    let obj: INodal = {
      Ind: 4,
      NodalID: Ndl.NodalID,
      IsActive: !Ndl.IsActive,
      UnivCode: this.session.UnivCode,
     CollegeID:Ndl.CollegeID
    }
    this._subscription.push(
      this.api.apiPostDataSet(obj, ApiUrls.NodalActivity).subscribe(data => {
        if (data.Table.length > 0) {
          if (data.Table[0].Result == 1) {
            this.GetNodalData();
          }
          this.common.showPopupMsg(data.Table[0].ResultMsg, data.Table[0].Result, '311px');
        }
      })
    );
  }
 
  EditNodal(obj: any, i: number): void {
    this.frmNodal.reset
    this.NodalIDForCss = obj.NodalID;
    let editCollegeBind = this.TblCollegeType.find(item => item.CollegeID == obj.CollegeID);
    let editDistrictBind = this.TblDistrictType.find(item => item.DistrictID == obj.DistrictID);
    this.frmNodal.patchValue({

      CollegeTypeID : editCollegeBind?.CollegeID,
      DistrictTypeID :  obj.DistrictID,

      InChargeName: obj.InChargeName,
      InChargeContactNo: obj.InChargeContactNo,
      ContactNo: obj.ContactNo,
      Address: obj.Address,
      EmailID: obj.EmailID,
    })
    this.frmNodal.get('CollegeTypeID')?.disable(); 
    this.isEdit = true;
  }
  clearForm(): void {
    // this.frmNodal.reset();
    // this.isEdit = false;
    // this.frmNodal.get('CollegeTypeID')?.enable();
    //this.frmNodal.markAsPristine(); // Mark the form as pristine (untouched)
    //this.frmNodal.markAsUntouched(); // Mark all fields as untouched
    //this.frmNodal.updateValueAndValidity(); // Recalculate validation state
  //
  this.NodalIDForCss  = null;
    this.isEdit = false;
    this.frmNodal.get('CollegeTypeID')?.enable();
    this.frmNodal.reset(); // Reset form values
    this.clearSearch();
   

   
  }
  get frm() {
    return this.frmNodal.controls;
  }
  toUppper(ctrl: string): void {
    this.frm[ctrl].setValue(this.frm[ctrl]?.value?.toUpperCase());
  }

  ngOnDestroy(): void {
    this.api.unSubscribe(this._subscription);
  }
}


