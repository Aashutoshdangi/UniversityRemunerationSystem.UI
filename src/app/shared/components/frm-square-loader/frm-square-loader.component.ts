import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { CommonService } from 'src/app/shared/services/common.service';

@Component({
  selector: 'app-frm-square-loader',
  templateUrl: './frm-square-loader.component.html',
  styleUrls: ['./frm-square-loader.component.css']
})
export class FrmSquareLoaderComponent implements OnInit {

   profLoader:Observable<boolean>;
  constructor(private common: CommonService) {
     this.profLoader = this.common.loading$;
    
  }
  
  ngOnInit(): void {
    
  }

}
