import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FrmAllotmentSummaryComponent } from './forms/frm-allotment-summary/frm-allotment-summary.component';
import { FrmDashboardComponent } from '../shared/components/frm-dashboard/frm-dashboard.component';
// import { FrmDashboardComponent } from '../commonForms/frm-dashboard/frm-dashboard.component'; 
import { FrmUserComponent } from './forms/frm-user/frm-user.component';
import { FrmExamSubjectPaperComponent } from './forms/frm-exam-subject-paper/frm-exam-subject-paper.component';
import { FrmActiveDeactiveExamSubjectComponent } from './forms/frm-active-deactive-exam-subject/frm-active-deactive-exam-subject.component';
import { FrmBundleCreationComponent } from './forms/frm-bundle-creation/frm-bundle-creation.component';
import { FrmCopyAllotmentComponent } from './forms/frm-copy-allotment/frm-copy-allotment.component';
import { FrmNodalCopyAllotmentComponent } from './forms/frm-nodal-copy-allotment/frm-nodal-copy-allotment.component';
import { FrmRecievedCopyAllotmentComponent } from './forms/frm-recieved-copy-allotment/frm-recieved-copy-allotment.component';


import { FrmDispatchDetailsComponent } from './forms/frm-dispatch-details/frm-dispatch-details.component';
import { FrmProffSubMappingComponent } from './forms/frm-proff-sub-mapping/frm-proff-sub-mapping.component';
import { FrmNodalCreationComponent } from './forms/frm-nodal-creation/frm-nodal-creation.component';

const routes: Routes = [
  {
    path:'',component:FrmDashboardComponent,
    children:[
      {path:'',redirectTo:'allocation-summary',pathMatch:'full'},
      {path:'allocation-summary',component:FrmAllotmentSummaryComponent,data:{title:'Summary'}},
      {path:'user',component:FrmUserComponent,data:{title:'User'}},
      {path:'exam-subject',component:FrmExamSubjectPaperComponent,data:{title:'Exam-Subject'}},
      {path:'active-deactive-exam-sub',component:FrmActiveDeactiveExamSubjectComponent,data:{title:'Exam-Subject Active-Deactive'}},
      {path:'bundle-creation',component:FrmBundleCreationComponent,data:{title:'Bundle Creation'}},
      {path:'copy-allotment',component:FrmCopyAllotmentComponent,data:{title:'Allotment'}},
      {path:'nodal-copy-allotment',component:FrmNodalCopyAllotmentComponent,data:{title:'Nodal-copy-allotment'}},
      {path:'recieved-copy-allotment',component:FrmRecievedCopyAllotmentComponent,data:{title:'Recieved-copy-allotment'}},

      {path:'dispatch-details',component:FrmDispatchDetailsComponent,data:{title:'Dispatch'}},
      {path:'proff-mapping',component:FrmProffSubMappingComponent,data:{title:'Professor-Subject-Mapping'}},
      {path:'nodal-creation',component:FrmNodalCreationComponent,data:{title:'Nodal-Creation'}},
      {path:'university-allotment',component:FrmNodalCreationComponent,data:{title:'Nodal-Creation'}},

      
    ]
  } 
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
