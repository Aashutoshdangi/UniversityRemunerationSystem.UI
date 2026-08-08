import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

declare var $: any; 
@Component({
  selector: 'app-side-menu',
  templateUrl: './side-menu.component.html',
  styleUrls: ['./side-menu.component.css']
})
export class SideMenuComponent implements OnInit {
  navLinks:any[]=[];
  session:any;
  constructor(private router:Router) { 
    this.session = sessionStorage.getItem("user");
    if (this.session != null) {
      this.session = JSON.parse(atob(this.session));                  
    }
    else {
      this.router.navigateByUrl('/login');
    }
  }

  ngOnInit(): void {
    this.createNavLink();
    $(document).ready(() => {
      $('.headCbk').click((cbk: any) => {
        //debugger        
        if ($(cbk.target).prop('checked') == true) {
          $('.headCbk').prop('checked', false);
          $(cbk.target).prop('checked', true);
        }
        else {
          $(cbk.target).prop('checked', false);
        }
      });     
    });
  }
 
  createNavLink():void{ 

      this.navLinks = [
        {//Admin Link
          heading: 'User Activity', userType: 1, childMenu: [
            {
              label: 'User',
              link: './user',
              isActive: true,
            }           
          ]
        },
        {//Admin Link
          heading: 'Exam & Subject', userType: 1, childMenu: [            
           {
              label: 'Exam Subject',
              link: './exam-subject',
              isActive: true,
            }, {
              label: 'Active-Deactive Exam & Subject',
              link: './active-deactive-exam-sub',
              isActive: true,
            }
          ]
        },
        {//Admin Link
          heading: 'Bundle Activity', userType: 1, childMenu: [
            {
              label: 'Bundle Creation',
              link: './bundle-creation',
              isActive: true,
            }, 
            
            {
              label: 'Nodal Copy Allotment',
              link: './nodal-copy-allotment',
              isActive: true,
            },
            {
              label: 'Copy Allotment',
              link: './copy-allotment',
              isActive: true,
            },

            {
              label: 'Summary Allotment ( Recieved ) ',
              link: './recieved-copy-allotment',
              isActive: true,
            },
            {
              label: 'Dispatch-Details',
              link: './dispatch-details',
              isActive: this.session.IsDispatchRequired,
            }     
          ]
        },
        {//Admin
          heading: 'Mapping', userType: 1, childMenu: [
            {
              label: 'Professor-Subject Map',
              link: './proff-mapping',
              isActive: 1,
            }  
          ]
        },        
        {//Professor Link
          heading: 'Professor Activity', userType: 4, childMenu: [
            {
              label: 'Alloted Papers',
              link: './alloted-paper',
              isActive: 1,
            }
          ]
        },
         {//Nodle
          heading: 'Nodal Activity', userType: 1, childMenu: [
            {
              label: 'Nodal Creation',
              link: './nodal-creation',
              isActive: 1,
            }
          ]
        },


        
    ];
    }
}

