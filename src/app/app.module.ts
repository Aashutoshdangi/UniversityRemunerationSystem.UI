import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
 import { ReactiveFormsModule } from '@angular/forms';
// Material
import { MaterialModule } from './material/material.module';
//import { FormsModule } from '@angular/forms';
import { __importDefault } from 'tslib';
import { HttpClientModule } from '@angular/common/http';

import { LoginComponent } from './login/login.component';
//Disable Back Button -https://www.npmjs.com/package/angular-disable-browser-back-button
import { BackButtonDisableModule } from 'angular-disable-browser-back-button';
import { NgxSpinnerModule } from 'ngx-spinner';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
//import { MAT_DATE_LOCALE } from '@angular/material/core';
import { SharedModule } from './shared/shared.module';
import { FrmDashboardComponent } from './shared/components/frm-dashboard/frm-dashboard.component';
import { MatDialogModule } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

;


@NgModule({
  declarations: [
    AppComponent,   
    LoginComponent, 
              
  ],
  entryComponents: [
   
  ],

  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,   
    //FormsModule,
    HttpClientModule,
    ReactiveFormsModule,   
    NgxSpinnerModule,   
    MaterialModule,  
    SharedModule,
    FormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    NgMultiSelectDropDownModule.forRoot(),
    BackButtonDisableModule.forRoot({
      preserveScrollPosition: true
    })    
  ], 
 
  providers: [   
  ],
  bootstrap: [AppComponent],
  
})
export class AppModule { }
