import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FrmDashboardComponent } from '../shared/components/frm-dashboard/frm-dashboard.component';
// import { FrmDashboardComponent } from '../commonForms/frm-dashboard/frm-dashboard.component'; 
import { FrmAllocatedPaperComponent } from './forms/frm-allocated-paper/frm-allocated-paper.component';
import { FrmMarksPunchingComponent } from './forms/frm-marks-punching/frm-marks-punching.component';
import { RptMarksComponent } from './forms/rpt-marks/rpt-marks.component';

const routes: Routes = [
  {
    path:'',component:FrmDashboardComponent,
    children:[
      {path:'',redirectTo:'alloted-paper',pathMatch:'full'},
      {path:'alloted-paper',component:FrmAllocatedPaperComponent,data:{title:'Allotments'}},
      {path:'marks-punching',component:FrmMarksPunchingComponent,data:{title:'Marks-Punching'}},
      {path:'rpt-marks',component:RptMarksComponent,data:{title:'Report-Marks'}},
      {path:'university-nodalmap',component:RptMarksComponent,data:{title:'University-Nodal'}}

      
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProfessorRoutingModule { }
