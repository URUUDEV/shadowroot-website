export type Billing = 'ONCE' | 'MONTHLY' | 'ANNUAL' | 'HOURLY';
export type Package = {id:string;name:string;category:string;minMinor:number;maxMinor:number;scope:string;billing:string;visible:boolean};
export type Catalogue = {version:number;currency:string;minimumInitialMinor:number;maximumInitialMinor:number;packages:Package[];addons:{id:string;name:string;unitMinor:number;billing:string}[];paymentPlans:{id:string;name:string;minimumMinor:number;shares:number[]}[]};
export type QuoteSelection = {packageId:string;baseMinor:number;quantity:number;addons:{id:string;quantity:number}[];paymentPlan:string;domain:boolean};
