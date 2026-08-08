import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Observable, Subscription } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private readonly reportUrl:SafeResourceUrl=environment.reportUrl;
  constructor(
    private http:HttpClient,
    private _domSanitizer:DomSanitizer
  ) { }

  apiPostDataSet(obj:any,url:string):Observable<any>{
    return this.http.post(url,obj);
  }
  unSubscribe(_subscriptions: Subscription[]): void {
    _subscriptions.forEach((s: Subscription) => {
      s.unsubscribe();
    });
  }
  callReport(HT:any):SafeResourceUrl{
    let queryString:string="";
    let keys=Object.keys(HT);
    if (keys.length > 0) {
      keys.forEach((key,index:number) => {        
        queryString += `${index>0?'&':''}${key}=${HT[key]}`;
      });        
      return  this._domSanitizer.bypassSecurityTrustResourceUrl(this.reportUrl+queryString);    
    }
    else{
        return "";
    }
  }
}
