import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatRadioModule } from '@angular/material/radio';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { DateAdapter, MatRippleModule, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {MatMenuModule} from '@angular/material/menu';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatNativeDateModule } from '@angular/material/core';
import { MomentDateAdapter } from '@angular/material-moment-adapter';//Format Change
import * as _moment from 'moment';

const My_Formate = {
  parse: {
      dateInput: ['DD/MM/YYYY', 'D/M/YY'],
  },
  display: {
      dateInput: 'DD/MM/YYYY',
      monthYearLabel: 'MMM YYYY',
      dateA11yLabel: 'LL',
      monthYearA11yLabel: 'MMMM YYYY',
  },
}

@NgModule({
  declarations: [ ],
  imports: [
    CommonModule,
    NgMultiSelectDropDownModule.forRoot(),
     MatIconModule,
    MatFormFieldModule,
    MatSelectModule,
    MatTableModule,
    MatPaginatorModule,
    MatRadioModule,    
    NgMultiSelectDropDownModule,
    MatCheckboxModule,
    MatDatepickerModule,
    MatTooltipModule,
    MatInputModule,
    MatButtonModule,
    MatDialogModule,
    MatRippleModule,
    MatProgressSpinnerModule,
    MatMenuModule,
    MatSnackBarModule,
    MatNativeDateModule
  ],
  exports:[
    MatIconModule,
    MatFormFieldModule,
    MatSelectModule,
    MatTableModule,
    MatPaginatorModule,
    MatRadioModule,    
    NgMultiSelectDropDownModule,
    MatCheckboxModule,
    MatDatepickerModule,
    MatTooltipModule,
    MatInputModule,
    MatButtonModule,
    MatDialogModule,
    MatRippleModule,
    MatProgressSpinnerModule,
    MatMenuModule,
    MatSnackBarModule,
    MatNativeDateModule
  ],
  providers:[ {
    provide: DateAdapter,
    useClass: MomentDateAdapter,
    deps: [MAT_DATE_LOCALE]
},
{
    provide: MAT_DATE_FORMATS,
    useValue: My_Formate
},]
})
export class MaterialModule { }
