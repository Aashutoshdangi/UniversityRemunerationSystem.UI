import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfessorRoutingModule } from './professor-routing.module';
import { FrmAllocatedPaperComponent } from './forms/frm-allocated-paper/frm-allocated-paper.component';
import { MaterialModule } from '../material/material.module';
import { FrmMarksPunchingComponent } from './forms/frm-marks-punching/frm-marks-punching.component';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '../shared/shared.module';
import { RptMarksComponent } from './forms/rpt-marks/rpt-marks.component';
import { PaymentInfoDialogComponent } from './forms/payment-info-dialog/payment-info-dialog.component';
import { AllotmentInfoDialogComponent } from './forms/allotment-info-dialog/allotment-info-dialog.component';
import { FrmUniversityNodalmapComponent } from './forms/frm-university-nodalmap/frm-university-nodalmap.component'; 

@NgModule({
  declarations: [
    FrmAllocatedPaperComponent,
    FrmMarksPunchingComponent,
    RptMarksComponent,
    PaymentInfoDialogComponent,
    AllotmentInfoDialogComponent,
    FrmUniversityNodalmapComponent
  ],
  imports: [
    CommonModule,
    ProfessorRoutingModule,
    MaterialModule,
    ReactiveFormsModule,
    SharedModule
  ]
})
export class ProfessorModule { }
