import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { interval, Subscription } from 'rxjs';
import { ChangePasswordComponent } from 'src/app/shared/components/change-password/change-password.component'; 
import { MessageComponent } from '../message/message.component'; 
import { ProfileSettingDialogComponent } from '../profile-setting-dialog/profile-setting-dialog.component'; 

@Component({
  selector: 'app-frm-dashboard',
  templateUrl: './frm-dashboard.component.html',
  styleUrls: ['./frm-dashboard.component.css']
})

export class FrmDashboardComponent implements OnInit {
  NodalID:number=0;
  homeLink:string='';
  navLinks:any;
  curDateTime?:string;
  UserName:string='';
  UnivName:string='';
  UserTypeID:number=0;
  UnivLogo:string='';
  session:any;
  userSession:any;
  nodalData:any;
 

  _subscriptions:Subscription[]=[];
  constructor(public dialog: MatDialog, private router: Router) {     
    // debugger;
    // this.session = sessionStorage.getItem("user") != null ? sessionStorage.getItem("user") : sessionStorage.getItem("nodal");
    // debugger;

  // if (this.nodalData != null||this.nodalData != '') {
  //   debugger;
  //   this.nodalData=atob(this.nodalData);
  //   this.nodalData = JSON.parse(this.nodalData);  
  //   //sessionStorage.clear();                  
  // }
  //  if (this.session != null||this.session != '') {

  //       this.session=atob(this.session);
  //       this.session = JSON.parse(this.session);  
  //       //sessionStorage.clear();                  
  //     }

  //   else{
  //     this.router.navigateByUrl('/login');
  //   }
   this.userSession = sessionStorage.getItem("user");
  //const nodalSession = sessionStorage.getItem("nodal") ? userSession : nodalSession;

  let sessionData: any = this.userSession ;

  if (sessionData) {
    try {
 
      sessionData = JSON.parse(atob(sessionData));
      this.session = sessionData;
    } catch (e) {
      console.error("Session parsing error", e);
      this.router.navigateByUrl('/login');
    }
  } else {
    this.router.navigateByUrl('/login');
  }
}

  dispalyDateTime():void{   
    interval(1000)
    .subscribe(x => { 
      this.curDateTime=new Date().toDateString()+" "+new Date().toLocaleTimeString();
     });     
  }
  // ngOnInit(): void {    
  //   debugger;
  //     this.dispalyDateTime();
  //     history.pushState(null, '', location.href);    
  //     this.UnivName = (this.session.UnivName !== ''? this.session.UnivName : this.session.CollegeName  );
  //     this.UserName = this.session.UserName  !== ''? this.session.UserName : this.session.CollegeName;
  //     this.UserTypeID=Number.parseInt(this.session.UserTypeID !== null ? this.session.UserTypeID : this.session.CollegeID   );
  //     this.UnivLogo=this.session.UnivLogo!=null ? this.session.UnivLogo :'http://52.172.217.244/UniversityExam/Logo/0_BU_logo.jpg';
  //     this.createNavLink(); 
  //     if(this.UserTypeID==1){        
  //       // this.router.navigateByUrl('/dashboard/allocation-summary');
  //        this.homeLink='./allocation-summary';
  //     }
  //     else if(this.UserTypeID==3)   {
  //       //this.router.navigateByUrl('/dashboard/payment');
  //       this.homeLink='./payment'
  //     }
  //     else if(this.UserTypeID==4){        
  //       //this.router.navigateByUrl('/dashboard/alloted-paper');
  //       this.homeLink='./alloted-paper'
  //     }
  //     else{
  //        this.homeLink='./university-nodal-allotment'
  //     }
  // } 


  ngOnInit(): void {
  
    this.dispalyDateTime();
    history.pushState(null, '', location.href); 
    
   //var uninave = this.session.UnivName ? this.session.UnivName : this.session.CollegeName;

  //var uninave = this.session.UnivName !== null ? this.session.UnivName : this.session.CollegeName;
//var collegename = this.session.UserName !== null ? this.session.UserName : this.session.CollegeName;
    this.UnivName =  this.session.UnivName ? this.session.UnivName : this.session.CollegeName;


    this.UserName = this.session.UserName ? this.session.UserName : this.session.InChargeName; 
    
    this.UserTypeID = Number.parseInt(this.session.UserTypeID ? this.session.UserTypeID : this.session.CollegeID );
    this.UnivLogo = this.session.UnivLogo ? this.session.UnivLogo : 'http://52.172.217.244/UniversityExam/Logo/0_BU_logo.jpg';
    this.NodalID= this.session.NodalID;
    this.createNavLink(); 
    
    switch (this.UserTypeID) {
      case 1:
        this.homeLink = './allocation-summary';
        break;
      case 3:
        this.homeLink = './payment';
        break;
      case 4:
        this.homeLink = './alloted-paper';
        break;
        case 5:
          this.homeLink = './frm-nodal-professor';
          break;
       // this.homeLink = './university-nodal-allotment';
    }
  }
  

  logout():void{
    const dialogRef = this.dialog.open(MessageComponent, {
      width: '415px',
      disableClose:true,
      data: { title: '', content: `Are you sure want to logout from Application ?`, btnYesValue: "Logout",btnNoValue: "Cancel", status:4 },
    });
    dialogRef.afterClosed().subscribe(res=>{
      if(res==1)      {
        this.clearSession();
      }
    });    
  }
  clearSession():void{
    sessionStorage.clear();  
    this.session = null; 
    
    
    sessionStorage.clear();           // Clears all sessionStorage data
    this.session = null;              // Clears the local session object
    this.UserName = ''; 
    this.UnivName = '';
    this.UserTypeID = 0;
    this.UnivLogo = '';
    this.NodalID = 0;
    this.navLinks = [];

    this.router.navigate(['/login']);
  }
  GotoNodalRecieved(){
   this.router.navigate(['nodal/frm-nodal-receive']);
  }



  changePassword():void {
    this.dialog.open(ChangePasswordComponent, { disableClose: true});
  }
  profileSetting(): void {
    const dialogRef = this.dialog.open(ProfileSettingDialogComponent, {
      disableClose: true,
      width: '500px',
    });
  }
  createNavLink():void{  
    this.navLinks = [      
      {
          label: 'User Activity',
          link: './user',
          index: 1,
          userType:1,
      }, {
          label: 'Exam Subject',
          link: './exam-subject',
          index: 3,
          userType:1,
      }, {      
        label: 'Active-Deactive Exam & Subject',
        link: './active-deactive-exam-sub',
        index: 4,
        userType: 1,
    },{
          label: 'Bundle Creation',
          link: './bundle-creation',
          index: 4,
          userType:1//this.session.IsBundleMannual?-1:1
      }, {
        label: 'Copy Allotment',
        link: './copy-allotment',
        index: 6,
        userType:1,
    }, {      
      label: 'Professor-Subject Map',
        link: './proff-mapping',
        index: 7,
        userType:1,
    },
    {      
      label: 'frm-nodal-professor',
        link: './frm-nodal-professor',
        index: 8,
        userType:5,
    }   
      
  ];
  }

}

