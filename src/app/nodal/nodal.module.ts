import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { NodalRoutingModule } from './nodal-routing.module';

import { FrmNodalReceiveComponent } from './forms/frm-nodal-receive/frm-nodal-receive.component';

import { FrmNodalProfessorComponent } from './forms/frm-nodal-professor/frm-nodal-professor.component';
//import { FrmUniversityNodalAllotmentComponent } from './forms/frm-university-nodal-allotment/frm-university-nodal-allotment.component';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialogModule } from '@angular/material/dialog';
import { MatRadioModule } from '@angular/material/radio';
import { MatDialog } from '@angular/material/dialog';
import { PaymentInfoDialogComponent } from 'src/app/professor/forms/payment-info-dialog/payment-info-dialog.component';

import { AllotmentInfoDialogComponent } from 'src/app/professor/forms/allotment-info-dialog/allotment-info-dialog.component'; 



import { MaterialModule } from '../material/material.module';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '../shared/shared.module';
//import { FrmUniversityNodalacceptComponent } from './forms/frm-university-nodalaccept/frm-university-nodalaccept.component';




@NgModule({
  declarations: [
   
      FrmNodalProfessorComponent,
      FrmNodalReceiveComponent
        //FrmUniversityNodalAllotmentComponent,
       
        //FrmUniversityNodalacceptComponent
  ],
  imports: [
    CommonModule,
    NodalRoutingModule,
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatIconModule,
    MatButtonModule,
    MatTooltipModule,
    MatDialogModule,
    MatRadioModule,
       CommonModule,
 
        MaterialModule,
        FormsModule,
        ReactiveFormsModule,
        SharedModule,
        MatRadioModule
  ]
})
export class NodalModule { }
