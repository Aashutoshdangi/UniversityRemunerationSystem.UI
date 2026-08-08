import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { IAllotment } from 'src/app/shared/models/IAllotment';
import { ApiService } from 'src/app/shared/APIs/api.service';
import { ApiUrls } from 'src/app/shared/APIs/api-urls';
import { CommonService } from 'src/app/shared/services/common.service'; 
import { IUser } from 'src/app/shared/models/IUser';

export interface ISummary {
  CreatedBundles?: number,
  CreatedCopies?: number,  
  AllotedBundles?: number,
  AllotedCopies?: number,
  PendingBundles?: number,
  PendingCopies?: number,
  ReceivedBundles?: number,
  ReceivedCopies?: number,
  PaidBundles?: number,
  PaidCopies?: number,
}
@Component({
  selector: 'app-frm-allotment-summary',
  templateUrl: './frm-allotment-summary.component.html',
  styleUrls: ['./frm-allotment-summary.component.css']
})
export class FrmAllotmentSummaryComponent implements OnInit,OnDestroy {  
  readonly session: IUser; 
  dtSummary:ISummary={};
  _subscription:Subscription[]=[];
  constructor(private common: CommonService,
    private api: ApiService,
  ) {
    this.common.adminRights();
    this.session = this.common.session;        
  }

  ngOnInit(): void {    
    this.common.showLoader(true);
    this.GetSummaryData();
    this.common.showLoader(false);
  }
  GetSummaryData(){    
    let obj:IAllotment={
      Ind:9,//5,
      UnivCode:this.session.UnivCode,
      AcademicYear:this.session.AcademicYear
    }
    this._subscription.push(
      this.api.apiPostDataSet(obj, ApiUrls.allotmentActivity).subscribe((res: any) => {     
        if (res != null && Object.keys(res).length > 0) {   
       
          this.dtSummary=res.Table[0];
        }
      })
    )
  }
  // test() {
  //   let h2: HTMLElement = (document.getElementById("myh2") as HTMLElement);
  //   h2.innerText = "Radhe Radhe";
  // }
  ngOnDestroy(): void {
    this.api.unSubscribe(this._subscription);
  }
}
