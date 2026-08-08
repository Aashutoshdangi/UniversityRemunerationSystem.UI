import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminRoutingModule } from './admin-routing.module';
import { MaterialModule } from '../material/material.module';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { FrmUserComponent } from './forms/frm-user/frm-user.component';
import { FrmActiveDeactiveExamSubjectComponent } from './forms/frm-active-deactive-exam-subject/frm-active-deactive-exam-subject.component';
import { FrmAllotmentSummaryComponent } from './forms/frm-allotment-summary/frm-allotment-summary.component';
import { FrmBundleCreationComponent } from './forms/frm-bundle-creation/frm-bundle-creation.component';
import { FrmCopyAllotmentComponent } from './forms/frm-copy-allotment/frm-copy-allotment.component';
import { FrmDispatchDetailsComponent } from './forms/frm-dispatch-details/frm-dispatch-details.component';
import { FrmExamSubjectPaperComponent } from './forms/frm-exam-subject-paper/frm-exam-subject-paper.component';
import { FrmProffSubMappingComponent } from './forms/frm-proff-sub-mapping/frm-proff-sub-mapping.component';
import { SharedModule } from '../shared/shared.module';
import { FrmImportExcelComponent } from './forms/frm-import-excel/frm-import-excel.component';
import { FrmNodalCreationComponent } from './forms/frm-nodal-creation/frm-nodal-creation.component';
import { FrmNodalCopyAllotmentComponent } from './forms/frm-nodal-copy-allotment/frm-nodal-copy-allotment.component';
import { FrmRecievedCopyAllotmentComponent } from './forms/frm-recieved-copy-allotment/frm-recieved-copy-allotment.component';

@NgModule({
  declarations: [
    FrmUserComponent,
    FrmActiveDeactiveExamSubjectComponent,
    FrmAllotmentSummaryComponent,
    FrmBundleCreationComponent,
    FrmCopyAllotmentComponent,
    FrmDispatchDetailsComponent,
    FrmExamSubjectPaperComponent,
    FrmProffSubMappingComponent,
    FrmImportExcelComponent,
    FrmNodalCreationComponent,
    FrmNodalCopyAllotmentComponent,
    FrmRecievedCopyAllotmentComponent,
   
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    MaterialModule,
    FormsModule,
    ReactiveFormsModule,
    SharedModule
  ]
})
export class AdminModule { }
