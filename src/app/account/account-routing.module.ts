import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FrmDashboardComponent } from '../shared/components/frm-dashboard/frm-dashboard.component';
// import { FrmDashboardComponent } from '../commonForms/frm-dashboard/frm-dashboard.component';
import { FrmPaymentComponent } from './forms/frm-payment/frm-payment.component';
const routes: Routes = [
  {
    path:'',component:FrmDashboardComponent,
    children:[
      {path:'',redirectTo:'payment',pathMatch:'full'},
      {path:'payment',component:FrmPaymentComponent,data:{title:'Payment'}},
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AccountRoutingModule { }
