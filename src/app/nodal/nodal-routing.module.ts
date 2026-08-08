// import { NgModule } from '@angular/core';
// import { RouterModule, Routes } from '@angular/router';
// import { FrmDashboardComponent } from '../shared/components/frm-dashboard/frm-dashboard.component';
// import { FrmNodalProfessorComponent } from './forms/frm-nodal-professor/frm-nodal-professor.component';
// import { FrmUniversityNodalAllotmentComponent } from './forms/frm-university-nodal-allotment/frm-university-nodal-allotment.component';


// debugger;

// const routes: Routes = [
// {
//     path:'',component:FrmDashboardComponent,
//     children:[
//       //{path:'',redirectTo:'university-nodal-allotment',pathMatch:'full'},
//       {path:'nodal-professor',component:FrmNodalProfessorComponent,data:{title:'Nodal-Professor'}},
//        {path:'university-nodal-allotment',component:FrmUniversityNodalAllotmentComponent,data:{title:'University-Nodal'}},
//       // {path:'rpt-marks',component:RptMarksComponent,data:{title:'Report-Marks'}}
      
//     ]
//   }

// ];

// @NgModule({
//   imports: [RouterModule.forChild(routes)],
//   exports: [RouterModule]
// })
// export class NodalRoutingModule { }
import { Router } from '@angular/router';
import { ApiService } from 'src/app/shared/APIs/api.service';
import { CommonService } from 'src/app/shared/services/common.service';
import { MatRadioChange } from '@angular/material/radio';

import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { FrmDashboardComponent } from '../shared/components/frm-dashboard/frm-dashboard.component';

import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
//import { FrmUniversityNodalAllotmentComponent } from './forms/frm-university-nodal-allotment/frm-university-nodal-allotment.component';
import { FrmNodalProfessorComponent } from './forms/frm-nodal-professor/frm-nodal-professor.component';
import { FrmNodalReceiveComponent } from './forms/frm-nodal-receive/frm-nodal-receive.component';
import { MatRadioModule } from '@angular/material/radio';

// const routes: Routes = [
//   {
//     path: 'university-allotment',
//     component: FrmUniversityNodalAllotmentComponent
//   },
//   // Optional: set default route for /nodal
//   {
//     path: '',
//     redirectTo: 'university-allotment',
//     pathMatch: 'full'
//   },
//   {path:'nodal-professor',component:FrmNodalProfessorComponent,data:{title:'Nodal-Professor'}}
// ];




// acha code for to working code
// const routes: Routes = [
//   {
//     path:'',component:FrmDashboardComponent,
//     children:[
//       {path:'',redirectTo:'frm-university-nodal-allotment',pathMatch:'full'},
   
//       {path:'frm-university-nodal-allotment',component:FrmUniversityNodalAllotmentComponent,data:{title:'Nodal-Creation'}},

      
//     ]
//   } 
// ];


const routes: Routes = [
  {
    path:'',component:FrmDashboardComponent,
    children:[
      {path:'',redirectTo:'frm-nodal-professor',pathMatch:'full'},
   
      {path:'frm-nodal-professor',component:FrmNodalProfessorComponent,data:{title:'Nodal-Professor'}},
      {path:'frm-nodal-receive',component:FrmNodalReceiveComponent,data:{title:'Nodal-Recieved'}}, 


    ]
  } 
];

// debugger;
// const routes: Routes = [
//   {
//     path:'',component:FrmDashboardComponent,
//     children:[
//       {path:'',redirectTo:'frm-university-nodalaccept',pathMatch:'full'},
   
//       {path:'frm-university-nodalaccept',component:FrmUniversityNodalacceptComponent,data:{title:'Nodal-Creation'}},

      
//     ]
//   } 
// ];








// const routes: Routes = [
//   {
//     path:'',component:FrmDashboardComponent,
//     children:[
//       {
//             path: 'university-allotment',
//             component: FrmUniversityNodalAllotmentComponent
//           },
//           // Optional: set default route for /nodal
//           {
//             path: '',
//             redirectTo: 'university-allotment',
//             pathMatch: 'full'
//           }
      
//     ]
//   }
// ];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule , MatButtonModule,MatToolbarModule ,MatRadioModule],
  
   
    // Add more here
  
})
export class NodalRoutingModule { }

// import { NgModule } from '@angular/core';
// import { RouterModule, Routes } from '@angular/router';
// import { FrmUniversityNodalAllotmentComponent } from './forms/frm-university-nodal-allotment/frm-university-nodal-allotment.component';
// //import { DashboardLayoutComponent } from ''; // import the layout
// import { FrmDashboardComponent } from '../shared/components/frm-dashboard/frm-dashboard.component';


// const routes: Routes = [
//   {
//     path: '',
//     component: FrmDashboardComponent, // this wraps all below routes with header/sidebar
//     children: [
//       {
//         path: 'university-allotment',
//         component: FrmUniversityNodalAllotmentComponent
//       },
//       {
//         path: '',
//         redirectTo: 'university-allotment',
//         pathMatch: 'full'
//       }
//     ]
//   }
// ];

// @NgModule({
//   imports: [RouterModule.forChild(routes)],
//   exports: [RouterModule]
// })
// export class NodalRoutingModule {}
