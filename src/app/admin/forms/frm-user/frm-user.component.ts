import { AfterContentChecked,ChangeDetectorRef,Component, OnDestroy, OnInit,ViewChild } from '@angular/core';
import { ApiService } from 'src/app/shared/APIs/api.service';
import { ApiUrls } from 'src/app/shared/APIs/api-urls';
import { CommonService } from 'src/app/shared/services/common.service';
import { Subject, Subscription } from 'rxjs';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSelectChange } from '@angular/material/select';
import { FormBuilder, FormGroup,Validators } from '@angular/forms';
import { IUser } from 'src/app/shared/models/IUser';


import * as XLSX from 'xlsx';



interface IUserType
{
  UserTypeID:number;
  UserType:string;
  FacultyID:number;
  Faculty:string;
  SubjectID:string;
  Subject:string;

//export class FrmNodalCreationComponent implements OnInit {
  //
}

@Component({
  selector: 'app-frm-user',
  templateUrl: './frm-user.component.html',
  styleUrls: ['./frm-user.component.css']
})
export class FrmUserComponent implements OnInit,OnDestroy ,AfterContentChecked {
  frmUser!:FormGroup;  
  TblUserType!: IUserType[];
  TblSubjectType!: IUserType[];
  TblFacultyType!: IUserType[];


  dtUsers!:IUser[];
  dtSubjectFilter!:any;
  // dtFaculty!:IUser[];


  TblSubject!:any;

  TblUsers!:any;
  displayedColumns:string[]=['SN.','UserName','UserType','MobileNo','LoginID','LoginPassword','ResetPass','Active','Edit'];
  UserID?: number;  
  session:IUser;
  isEdit:boolean=false;
  msg:any[]=['',0];
  _subscription:Subscription[]=[];
  //@ViewChild(MatPaginator) paginator!:MatPaginator;
   sort: any;

  constructor(private api: ApiService,   
    private common: CommonService,   
    private changeDetector: ChangeDetectorRef,
    private fb: FormBuilder) {
      this.common.adminRights();
      this.session = this.common.session;
  } 
  ngOnInit(): void {     
    this.common.showLoader(true);
    this.CreateControls(); 
    this.GetUserData();
    this.common.showLoader(false);   
  }

ngAfterContentChecked(): void {
  this.changeDetector.detectChanges()
  // this.setAddControlForUserType(0); 
}

  CreateControls(){ 
    this.frmUser= this.fb.group({
      UserTypeID:[""],
      UserName: [''],
      LoginID: [''],
      MobileNo: [''],
      AltMobileNo: [''],
      AccountNo: [''],
      IFSCCode: [''],
      BankName: [''],
      Address: [''],
      Subject: [""],
      Faculty: [""]
    })
  }
  //Get Data From API
  GetUserData()
  {
    let obj:IUser = {
      Ind:3,
      UnivCode:this.session.UnivCode,
    }     
 
       this._subscription.push(
       this.api.apiPostDataSet(obj, ApiUrls.userActivity).subscribe(res => {
        this.TblUserType = res.Table.sort((a: any, b: any) => (a.UserType < b.UserType) ? -1 : 1);       
        this.TblUsers = this.dtUsers = res.Table1;
        this.TblFacultyType =  res.Table2.sort((a: any, b: any) => (a.FacultyName < b.FacultyName) ? -1 : 1); 

               // res.Table2;   //  = this.dtFaculty
this.TblSubject =  res.Table3;
        // this.TblSubjectType=  this.dtSubjectFilter=   res.Table3.sort((a: any, b: any) => (a.SubjectName < b.SubjectName) ? -1 : 1);       //  res.Table3;  //  =  this.dtSubject 

         //console.log(this.TblUsers);
        this.TblUsers = new MatTableDataSource(this.sortUser(this.TblUsers));
        this.getTblForSpecificFilter();
        //this.TblUsers.paginator = this.paginator;
      },error=>{
        this.common.showToastMsg('Server not responding..',0);
      }));
  }

  // SubjectFilter(){


  //   let obj:IUser = {
  //     Ind:3,
  //     UnivCode:this.session.UnivCode,
  //   }      
  //   this._subscription.push(
  //     this.api.apiPostDataSet(obj.f, ApiUrls.userActivity).subscribe(res => {
  //       this.TblUserType = res.Table.sort((a: any, b: any) => (a.UserType < b.UserType) ? -1 : 1);       
  //       this.TblUsers = this.dtUsers = res.Table1;

       
  //       this.TblFacultyType =  res.Table2.sort((a: any, b: any) => (a.FacultyName < b.FacultyName) ? -1 : 1); 
  //              // res.Table2;   //  = this.dtFaculty
         
  //       this.TblSubjectType=  this.dtSubjectFilter=   res.Table3.sort((a: any, b: any) => (a.SubjectName < b.SubjectName) ? -1 : 1);       //  res.Table3;  //  =  this.dtSubject 

  //        //console.log(this.TblUsers);
  //       this.TblUsers = new MatTableDataSource(this.sortUser(this.TblUsers));
  //       this.getTblForSpecificFilter();
  //       //this.TblUsers.paginator = this.paginator;
  //     },error=>{
  //       this.common.showToastMsg('Server not responding..',0);
  //     }));



  // }
  // Sort user by username
  sortUser(arrUser:any[]){
    return arrUser.sort((a, b) => a.UserName.localeCompare(b.UserName));
  }
  SaveUser() {        
    if(this.frmUser.valid) {
      let obj: IUser = {
        Ind: this.isEdit ? 10 : 4,
        UserID: this.isEdit ? this.UserID : 0,
        UnivCode: this.session.UnivCode,
        UserTypeID: this.frm['UserTypeID'].value,
        UserName: this.frm['UserName'].value,
        LoginID: this.frm['LoginID'].value,
        MobileNo: this.frm['MobileNo'].value,
        AltMobileNo: this.frm['AltMobileNo'].value,
      };
      if (this.frm['UserTypeID'].value == 4) {
        obj.AccountNo = this.frm['AccountNo'].value;
        obj.IFSCCode = this.frm['IFSCCode'].value;
        obj.BankName = this.frm['BankName'].value;
        obj.Address = this.frm['Address'].value;
        obj.Subject = this.frm['Subject'].value;
        obj.Faculty = this.frm['Faculty'].value;
      }
      else {
        obj.AccountNo = '';
        obj.IFSCCode = '';
        obj.BankName = '';
        obj.Address = '';
        obj.Subject = '';
        obj.Faculty = '';
      }        
      this._subscription.push(
        this.api.apiPostDataSet(obj, ApiUrls.userActivity).subscribe(res => {
          if (res != null && res.Table.length > 0) {
            if (res.Table[0].Result == 1) {
              this.UserID=0;
              this.frmUser.reset();
              this.GetUserData();
              this.isEdit=false;
            }
            this.common.showPopupMsg(res.Table[0].ResultMsg,res.Table[0].Result,'320px');            
          }
          else {
            this.msg=[res.status,0];           
          }
        },error=>{
          this.common.showToastMsg('Server not responding..',0);
        })
      );
    }
  }
  filterUserType(e:MatSelectChange){ 

    this.setAddControlForUserType(e.value); 
    this.TblUsers =new MatTableDataSource(this.dtUsers.filter((el:any)=>{return e.value==el.UserTypeID}));
  }

  filterSubjectType(e:MatSelectChange)
  { 
    this.dtSubjectFilter = new MatTableDataSource(this.TblSubject.filter((el:any)=>{return e.value==el.SubjectID}));
    this.TblSubjectType = this.dtSubjectFilter.filteredData;

  }                                                                                                                                                                                                                                                                                                                                 

  applyFilter(event: Event) {       
    const filterValue = (event.target as HTMLInputElement).value;
    this.TblUsers.filter = filterValue.trim().toLowerCase();
  }
  ActiveDeactiveUser(usr:any){   

    let obj:IUser={
      Ind:6,
      UserID:usr.UserID,
      IsActive:!usr.IsActive,
      UnivCode:this.session.UnivCode,
      UserTypeID:usr.UserTypeID
    }         
    this._subscription.push(
      this.api.apiPostDataSet(obj, ApiUrls.userActivity).subscribe(data => {
        if (data.Table.length > 0) {
          if (data.Table[0].Result == 1) {
            this.GetUserData();
          }
          this.common.showPopupMsg(data.Table[0].ResultMsg, data.Table[0].Result, '311px');
        }
      })
    );
  }
  ShowPassword(pass: any) {
    this.common.showPopupMsg(`Password is : ${pass}`,2,'237px');       
  }
  ResetPassword(UserID: number) {
    const dialogRef=this.common.showPopupMsg('Are you sure to reset the password ?',4,'348px','Yes','No');   
    dialogRef.afterClosed().subscribe(result => {
      if(result==1){
        let obj: IUser = {
          Ind: 7, 
          UserID: UserID, 
          UnivCode:this.session.UnivCode
        }       
        this._subscription.push(
        this.api.apiPostDataSet(obj,ApiUrls.userActivity).subscribe(data => {          
          if (data.Table.length > 0) {          
            if (data.Table[0].hasOwnProperty("Result")) {
              this.common.showPopupMsg(data.Table[0].ResultMsg,data.Table[0].Result,'305px');                         
              this.GetUserData();          
            }
            else {
              this.common.showPopupMsg('Something went wrong !!',data.Table[0].Result,'250px');                                             
            }
          }
        }));
      }
    });
  }
 setAddControlForUserType(userTypeID:number){
  if(userTypeID===4){
   this.frmUser.addControl('IFSCCode',this.fb.control('',[Validators.required]))
   this.frmUser.addControl('BankName',this.fb.control('',[Validators.required]))
   this.frmUser.addControl('Address',this.fb.control('',[Validators.required]))
   this.frmUser.addControl('AccountNo',this.fb.control('',[Validators.required])) 
   this.frmUser.addControl('Faculty',this.fb.control('',[Validators.required])) 
   this.frmUser.addControl('Subject',this.fb.control('',[Validators.required]))   
  }else{
    this.frmUser.removeControl('IFSCCode')
    this.frmUser.removeControl('BankName')
    this.frmUser.removeControl('Address')
    this.frmUser.removeControl('AccountNo')
    this.frmUser.removeControl('Subject')
    this.frmUser.removeControl('Faculty')
  }
  this.frmUser.updateValueAndValidity();  
 }

 //isUserInvalid:boolean=false

  EditUser(obj:any,i:number):void{   

    this.frmUser.reset
    this.UserID=obj.UserID;
    this.setAddControlForUserType(obj.UserTypeID)
    this.frmUser.patchValue({
      UserTypeID:obj.UserTypeID,
      UserName:obj.UserName,
      LoginID:obj.LoginID,
      MobileNo:obj.MobileNo,
      AltMobileNo:obj.AltMobileNo,
      IFSCCode:obj.IFSCCode,
      BankName:obj.BankName,
      Address:obj.Address,
      AccountNo:obj.AccountNo,
      Subject:obj.Subject,
      Faculty:obj.Faculty
    })
    //this.isUserInvalid=this.frmUser.invalid     
    this.isEdit=true;
  }
  clearForm():void{
    
    this.frmUser.reset();
    this.TblUsers=new MatTableDataSource(this.dtUsers);
    //this.TblUsers.paginator=this.paginator;
    this.isEdit=false;
    this.UserID=0;
    this.getTblForSpecificFilter();
  }
  get frm(){    
    return this.frmUser.controls;
  }
  toUppper(ctrl:string):void{    
    this.frm[ctrl].setValue(this.frm[ctrl]?.value?.toUpperCase());
  }
  preventInvalidKey(event: KeyboardEvent, pattern: string) {
    this.common.preventKey(event,pattern);    
  }
  ngOnDestroy():void{
    this.api.unSubscribe(this._subscription);    
  }

  getTblForSpecificFilter() {    
    //this.TblUsers.paginator = this.paginator;
    this.TblUsers.sort = this.sort;
    this.TblUsers.filterPredicate = (data: any, filter: string) => {          
      let matchFound = false;
      for (let column of ['SN.','UserName','UserType','MobileNo','LoginID']) {
        if(column in data) {
          if(data[column]) {
            matchFound = (matchFound || data[column].toString().trim().toLowerCase().indexOf(filter.trim().toLowerCase()) !== -1)
          }
        }
      }
      return matchFound;
    }
  }

    downloadExcel()
    {  

      
      const colmns=['ProfessorName','EmailID','MobileNo','AccountNo','IFSCCode','BankName','Address','Faculty','Subject'];
      const filename= 'BlankStructure.xlsx';
      const workbook = XLSX.utils.book_new();//Creating new work book
      //Creating new worksheet with columns/data
      let arrRrow:any[][]=[colmns]; 
      let  arrColWidth:number[]=[colmns[0].length,colmns[1].length,colmns[2].length,colmns[3].length,colmns[4].length,colmns[5].length,colmns[6].length,colmns[7].length,colmns[8].length]; 
       //arrRrow.push(colmns);
      //  if(this.frm['UserTypeID'].value > 0 && this.dtUsers.length>0)
      //   {      
          
      //     debugger;
      //     let row  : any[];
          
      //   //   this.dtUsers.forEach((el: any) => {
      //   //   // if (this.frm['UserTypeID'].value  == el.UserTypeID) {
           
      //   //   //   if(this.frm['UserTypeID'].value==4)
      //   //   //     row = [el.UserName,el.LoginID, el.MobileNo, el.AltMobileNo,el.AccountNo,el.IFSCCode, el.BankName,el.Address,el.Faculty,el.Subject];
      //   //   //   else if(this.frm['UserTypeID'].value==2 || this.frm['UserTypeID'].value==3 ){
      //   //   //     row = [el.UserName,el.LoginID, el.MobileNo];
      //   //   //   }
      //   //   //   arrRrow.push(row);
      //   //   // }        
      //   // });
      //  }
       
      const worksheet = XLSX.utils.aoa_to_sheet(arrRrow);     
      let colInfo=[];   
      for(let width of arrColWidth){
       colInfo.push({wch:width, bold: true,horizontal: 'center'});//Defining columns width
      }
      worksheet["!cols"] = colInfo; //assigning with array to worksheet  
      console.log(worksheet);
      //Adding worksheet into workbook   
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Data');     
      //Writing File to browser        
      XLSX.writeFileXLSX(workbook, filename);//{ bookType: 'xlsx', type: 'buffer' }
    } 
}


