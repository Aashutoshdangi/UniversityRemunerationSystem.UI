import { Component,OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router, RouterState } from '@angular/router';
import { Title } from '@angular/platform-browser';



@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})

export class AppComponent implements OnInit {
  
  title = 'UniversityRemunerationSystem'; 
  constructor(private router: Router, private titleService: Title){
   
  }
  ngOnInit() {


    // const nodal = sessionStorage.getItem('nodal');
    // if (nodal) {
    //   this.router.navigate(['/nodal']);
    // } 

    this.router.events.subscribe(event => {     
      if (event instanceof NavigationEnd) {
        let title = this.getPageTitle(this.router.routerState, this.router.routerState.root);
        if(title.length>1){
          title.splice(0,1);
        }
        this.titleService.setTitle(title.join(':'));
      }
    });
  }
 
  getPageTitle(state:any, parent: ActivatedRoute):any {    
    const data = [];
    if (parent && parent.snapshot.data && parent.snapshot.data['title']) {
      data.push(parent.snapshot.data['title']);      
      //console.log(parent.snapshot.data);
    }  
    if (state && parent) {
      data.push(...this.getPageTitle(state, state.firstChild(parent)));
    }  
    return data;
  }
}


