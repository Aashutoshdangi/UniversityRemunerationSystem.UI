import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FilterPipe } from './pipes/filter.pipe';
import { RouterModule } from '@angular/router';
 import { ApiService } from './APIs/api.service'; 
 import { ApiUrls } from './APIs/api-urls';
import { ChangePasswordComponent } from './components/change-password/change-password.component'; 
import { MaterialModule } from '../material/material.module';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { FrmDashboardComponent } from './components/frm-dashboard/frm-dashboard.component';
import { MessageComponent } from './components/message/message.component';
import { ProfileSettingDialogComponent } from './components/profile-setting-dialog/profile-setting-dialog.component';
import { SideMenuComponent } from './components/side-menu/side-menu.component';
import { PageNotFoundComponent } from './components/page-not-found/page-not-found.component';
import { FrmSquareLoaderComponent } from './components/frm-square-loader/frm-square-loader.component';
import { ReasonMessageComponent } from './components/reason-message/reason-message.component';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';


@NgModule({
  declarations: [
    FilterPipe,
    ChangePasswordComponent,
    FrmDashboardComponent,
    MessageComponent,
    ProfileSettingDialogComponent,
    SideMenuComponent,
    PageNotFoundComponent,
    FrmSquareLoaderComponent,
    ReasonMessageComponent,     
  ],
  imports: [
    CommonModule,
    RouterModule,
    MaterialModule,
    FormsModule,
    ReactiveFormsModule,
    FormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
  ],
  exports:[
    FilterPipe,
    FrmSquareLoaderComponent
  ],

  providers:[
    ApiService,
    ApiUrls,
  ]
})
export class SharedModule { }
