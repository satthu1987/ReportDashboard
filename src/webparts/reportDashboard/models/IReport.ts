
export interface IReport {
    Id: number;
    Title: string;
    ReportCategory: string;     // or your tab category field
    PeriodType?: string;        // Monthly / Quarterly / Annual (optional)
    Created: string;
    ReportYear: number;
    Quarter?: string;           // Q1..Q4 (for quarterly)
    ReportMonth?: number;       // 1..12 (for monthly)
    SubLabel?: string;
    ReportFileUrl?: { Url: string; Description: string; };
    Status?: string;
    Background?: any;
  }
  
  
  export interface IReportCategory {
    key: string;
    label: string;
  }
  
  export const REPORT_CATEGORIES: IReportCategory[] = [
    { key: "Monthly", label: "Monthly Reports" },
    { key: "Quarterly", label: "Quarterly Reports" },
    { key: "Yearly", label: "Annual Reports" },
  ];
  
  export const QUARTERS: string[] = ["Q1", "Q2", "Q3", "Q4"];

  
export const MONTHS: Array<{ key: number; label: string }> = [
    { key: 1, label: "Jan" }, { key: 2, label: "Feb" }, { key: 3, label: "Mar" },
    { key: 4, label: "Apr" }, { key: 5, label: "May" }, { key: 6, label: "Jun" },
    { key: 7, label: "Jul" }, { key: 8, label: "Aug" }, { key: 9, label: "Sep" },
    { key:10, label: "Oct" }, { key:11, label: "Nov" }, { key:12, label: "Dec" }
  ];
  