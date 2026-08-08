import { environment } from "src/environments/environment";

export class ApiUrls {
    private static readonly apiBaseUrl=environment.baseUrl;
    private static readonly rptBaseUrl=environment.reportUrl;
    
    static readonly userActivity=this.apiBaseUrl+'/User/UserActivity';
    static readonly examSubActivity=this.apiBaseUrl+'/Exam/ExamSubjectActivity';
    static readonly bundleActivity=this.apiBaseUrl+'/Bundle/BundleActivity';
    static readonly allotmentActivity=this.apiBaseUrl+'/CopyAllotment/CopyAllotmentActivity';
    static readonly NodalCopyallotmentActivity=this.apiBaseUrl+'/NodalCopyAllotment/NodalCopyAllotmentActivityCL';
    // static readonly NodalCopyallotmentXL=this.apiBaseUrl+'/NodalCopyAllotment/NodalCopyAllotmentXL';


    static readonly dispatchActivity=this.apiBaseUrl+'/DispatchDetails/DispatchActivity';
    static readonly mappingActivity=this.apiBaseUrl+'/Mapping/MapActivity';
    static readonly marksPunchActivity=this.apiBaseUrl+'/MarksPunching/MarksPunchActivity';
    static readonly accountActivity=this.apiBaseUrl+'/Account/AccountActivity';
    static readonly NodalActivity=this.apiBaseUrl+'/Nodal/NodalActivity';
    static readonly NodalActivityXL=this.apiBaseUrl+'/Nodal/NodalActivityXL';

}