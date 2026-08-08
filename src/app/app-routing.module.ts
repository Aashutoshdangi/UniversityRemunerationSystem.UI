import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { PageNotFoundComponent } from './shared/components/page-not-found/page-not-found.component';
import { FrmDashboardComponent } from './shared/components/frm-dashboard/frm-dashboard.component';
// import { PageNotFoundComponent } from './commonForms/page-not-found/page-not-found.component'; 

const routes: Routes = [
 
  { path: '', redirectTo: 'login', pathMatch: 'full'},
  { path: 'login', component: LoginComponent ,data:{title:"University Remuneration System"}},
  {
    path:'admin',
    loadChildren:()=>import('./admin/admin.module').then(m=>m.AdminModule),
    data:{title:"Admin"}
  },
  {
    
    path:'professor',
    loadChildren:()=>import('./professor/professor.module').then(m=>m.ProfessorModule),
    data:{title:"Professor"}
  },
  {
    path:'account',
    loadChildren:()=>import('./account/account.module').then(m=>m.AccountModule),
    data:{title:"Account"}
  },
 
  {
    
    path:'nodal',
    loadChildren:()=>import('./nodal/nodal.module').then(m=>m.NodalModule),
    data:{title:"Nodal"}
  },
  // { path: 'nodal', loadChildren: () => import('./nodal/nodal.module').then(m => m.NodalModule) },
  // { path: '', redirectTo: 'nodal', pathMatch: 'full' }, 
  
  { path: '**', component: PageNotFoundComponent,data:{title:"Not Found"} }
];

@NgModule({
  imports: [RouterModule.forRoot(routes,{useHash:true})],
  exports: [RouterModule]
})
export class AppRoutingModule { }
