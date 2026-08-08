import { Component, OnInit } from '@angular/core';
import { ApiService } from 'src/app/shared/APIs/api.service';
import { ApiUrls } from 'src/app/shared/APIs/api-urls';
import { IMap } from 'src/app/shared/models/IMap'; 
import { MatCheckboxChange } from '@angular/material/checkbox/checkbox';
import { CommonService } from 'src/app/shared/services/common.service';
import { IUser } from 'src/app/shared/models/IUser';

@Component({
  selector: 'app-frm-proff-sub-mapping',
  templateUrl: './frm-proff-sub-mapping.component.html',
  styleUrls: ['./frm-proff-sub-mapping.component.css']
})
export class FrmProffSubMappingComponent implements OnInit {
  _subscriptions:any=[];  
  dtProfessor:any=[];
  dtSubject:any=[];
  msg:any[]=[];
  dtMap:any=[];
  SubjectDesc:string='';
  AvailableProfessor:any=[]
  AllocatedProfessor:any=[];
  readonly session:IUser;
  isDisabled:boolean=false;  
  dropdownList = [];
  selectedItems:any;
  constructor(private common:CommonService, private api: ApiService) {
    this.common.adminRights();
    this.session =this.common.session;            
  }     
  ngOnInit(): void { 
    this.common.showLoader(true);    
    this.getSubProfessorMap();         
    this.common.showLoader(false);
  }
  ddlSearchSettings(){
    return {
      singleSelection: true,
      idField: 'SubjectDesc',
      textField: 'SubjectDesc',
      selectAllText: 'Select All',
      unSelectAllText: 'UnSelect All',
      itemsShowLimit: 3,
      allowSearchFilter: true,
      closeDropDownOnSelection:true
    };    
  }
  getSubProfessorMap():void{
    let obj:IMap={
      Ind:1,
      UnivCode:this.session.UnivCode,      
    }    
    this._subscriptions.push(
      this.api.apiPostDataSet(obj, ApiUrls.mappingActivity).subscribe(res => {      
        this.dtSubject=res.Table;
        this.dropdownList=res.Table;
        this.dtMap=res.Table1;
        this.dtProfessor = res.Table2;             
      })
    );
  }
  ShowMap():void{       
    //let check=this.selectedItems;
    this.AllocatedProfessor=[];
    this.AvailableProfessor=[...this.dtProfessor];
    this.dtProfessor.forEach((el:any)=>{ el.checked=false});  
    this.isDisabled=true;  
    if(this.dtMap!=null && this.dtMap.length>0)
    {
      this.dtMap.forEach((prof: any) => {
        if (prof.SubjectDesc == this.selectedItems[0]?.SubjectDesc) {
          let arr = this.dtProfessor.filter((el: any) => { return el.ProfessorID == prof.ProfessorID })
          this.AllocatedProfessor.push(arr[0]);
        }        
      });               
      this.dtMap.forEach((prof:any) => {          
          let i=this.AvailableProfessor.findIndex((el:any)=>{return el.ProfessorID==prof.ProfessorID})
          if(i>=0)
          {
            this.AvailableProfessor.splice(i,1);
          }      
      });
      if(this.AvailableProfessor.length==0 && this.AllocatedProfessor.length==0){
        this.msg=['Record not found !!',0]
      }
    }
    else{
      this.AllocatedProfessor=[];
      this.AvailableProfessor=this.dtProfessor;
    }   
  }
  onClickAvailableUser(event: MatCheckboxChange, availableUser: any, index: number) {    
    this.AvailableProfessor[index].checked = event.checked;
  }
  onClickAllocatedUser(event: MatCheckboxChange, availableUser: any, index: number) {
    this.AllocatedProfessor[index].checked = event.checked;
  }
  AddUser(): void {      
    let removed: number[] = [];
    let checked = this.AvailableProfessor.filter((e: any) => { return e.checked === true });
    if (checked.length >= 1) {
      this.AvailableProfessor.forEach((el: any) => {
        if (el.checked == true) {
          el.checked = false;
          this.AllocatedProfessor.push(el);
          removed.push(el.ProfessorID);
        }
      });
    }
    else {
      this.msg = ['Select atleast 1 available Professor.', 0]
    }
    for (let c of removed) {
      let i = this.AvailableProfessor.findIndex((e: any) => { return e.ProfessorID == c })
      this.AvailableProfessor.splice(i, 1);
    }
    this.AllocatedProfessor.forEach((el: any) => { el.checked = false });
    this.AvailableProfessor.forEach((el: any) => { el.checked = false });
  }
  RemoveUser(): void {
    let removed: number[] = [];
    let checked = this.AllocatedProfessor.findIndex((e: any) => { return e.checked === true });
    if (checked >= 0) {
      this.AllocatedProfessor.forEach((el: any, index: number) => {
        if (el.checked == true) {
          el.checked = false;
          this.AvailableProfessor.push(el);
          removed.push(el.ProfessorID);
        }
      });
    }
    else {
      this.msg = ['Select atleast 1 allocated Professor.', 0]
    }
    for (let c of removed) {
      let i = this.AllocatedProfessor.findIndex((e: any) => { return e.ProfessorID == c })
      this.AllocatedProfessor.splice(i, 1);
    }
    this.AllocatedProfessor.forEach((el: any) => { el.checked = false });
    this.AllocatedProfessor.forEach((el: any) => { el.checked = false });
  }
  SaveMapping():void{       
    const dialogRef = this.common.showPopupMsg('Are you sure want to submit ?',4,'310px','Yes','No');    
    dialogRef.afterClosed().subscribe(res=>{     
      if(res==1){
        let obj={Ind:2,UnivCode:this.session.UnivCode,dtMap:[{ProfessorID:0,SubjectDesc:this.selectedItems[0]?.SubjectDesc}]};
        if(this.AllocatedProfessor.length>0){
          obj.dtMap.splice(0);
        }
        this.AllocatedProfessor.forEach((el:any) => {      
          obj.dtMap.push({ProfessorID:el.ProfessorID,SubjectDesc:this.selectedItems[0]?.SubjectDesc});
        });
        this._subscriptions.push(
        this.api.apiPostDataSet(obj,ApiUrls.mappingActivity).subscribe({next:(res)=>{
          if(res!=null){
            this.common.showPopupMsg(res.Table[0].ResultMsg,res.Table[0].Result,'290px');            
            if(res.Table[0].Result==1){
              this.getSubProfessorMap();
              this.Clear();          
            }          
          }
        },error:()=>this.common.showToastMsg('Server not responding...',0)}));
      }
    })        
  }
  Clear():void{
    this.AllocatedProfessor=[];
    this.AvailableProfessor=[];
    this.msg=[];
    this.selectedItems=null;
    this.isDisabled=false;
  }
  ngOnDestroy():void{
    this.api.unSubscribe(this._subscriptions);    
  }
}
