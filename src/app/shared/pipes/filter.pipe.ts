import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {

  transform(dt: any, ...args: any[]): any[] {    
    try{
    let [key,value,operator]=args;
    value=key=='IsActive' && value==null?true:value;
    let res;
    let tp=typeof(value);
    switch(operator){
      case 'not':res= dt.filter((obj:any)=>{return obj[key]!=value});
      break;
      case 'gthan':res=  dt.filter((obj:any)=>{return obj[key]>value});
      break;
      case 'lthan':res=  dt.filter((obj:any)=>{return obj[key]<value});
      break
      case 'not but active':res=  dt.filter((obj:any)=>{return obj[key]!=value && obj.IsActive==true});
      break;      
      default:res=  dt.filter((obj:any)=>{return obj[key]==value});
      break;
    }
    if(tp=="string" && dt.length>0){
      res= dt.filter((obj:any)=>{return obj[key].toString().toUpperCase()==value.toUpperCase()});
    }
    return res;
  }
    catch{
      return [];
    }
    //return dt.filter((obj:any)=>{return obj[key]==value});
  }

}
