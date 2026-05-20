import { WebPartContext } from "@microsoft/sp-webpart-base";
import { SPHttpClient } from "@microsoft/sp-http";
import { IReport } from "../models/IReport";

export class SharePointService {
  private context: WebPartContext;
  private listName: string;

  constructor(context: WebPartContext, listName: string) {
    this.context = context;
    this.listName = listName;
  }

  public async getReports(
    category: string,
    year: number,
    quarter?: string,
    month?: number,
    periodType?: string
  ): Promise<IReport[]> {
    const filterParts: string[] = [];
  
    if (category) {
      const safeCategory = category.replace(/'/g, "''");
      filterParts.push(`ReportCategory eq '${safeCategory}'`);
    }
  
    if (year) filterParts.push(`ReportYear eq ${year}`);
  
    if (quarter) filterParts.push(`Quarter eq '${quarter}'`);
    if (month) filterParts.push(`ReportMonth eq ${month}`);
  
    const filterQuery = filterParts.length ? `&$filter=${filterParts.join(" and ")}` : "";
  
    const select = `$select=Id,Title,ReportCategory,Created,ReportYear,Quarter,ReportMonth,SubLabel,ReportFileUrl,Status,Background`;
    const orderBy = `$orderby=Created desc`;
    const top = `$top=500`;
  
    const apiUrl =
      `${this.context.pageContext.web.absoluteUrl}` +
      `/_api/web/lists/getbytitle('${this.listName}')/items?${select}&${orderBy}&${top}${filterQuery}`;
  
    const response = await this.context.spHttpClient.get(
      apiUrl,
      SPHttpClient.configurations.v1,
      { headers: { Accept: "application/json;odata=nometadata", "odata-version": "" } }
    );
  
    if (!response.ok) throw new Error(await response.text());
  
    const data = await response.json();
    return data.value as IReport[];
  }
  

  public async getAvailableYears(): Promise<number[]> {
    const apiUrl = `${this.context.pageContext.web.absoluteUrl}/_api/web/lists/getbytitle('${this.listName}')/items?$select=ReportYear&$top=5000`;
  
    const response = await this.context.spHttpClient.get(
      apiUrl,
      SPHttpClient.configurations.v1,
      { headers: { Accept: "application/json;odata=nometadata", "odata-version": "" } }
    );
  
    if (!response.ok) {
      return [new Date().getFullYear()];
    }
  
    const data: { value: Array<{ ReportYear: number }> } = await response.json();
  
    // ✅ Set<number> then Array.from => number[]
    const years = Array.from(
      new Set<number>(data.value.map((item) => item.ReportYear))
    ).sort((a, b) => b - a);
  
    return years.length ? years : [new Date().getFullYear()];
  }

  public async getAvailableQuarters(category: string, year: number): Promise<string[]> {
    let filterParts: string[] = [];
    if (category) filterParts.push(`ReportCategory eq '${category.replace(/'/g, "''")}'`);
    if (year) filterParts.push(`ReportYear eq ${year}`);
  
    const filterQuery = filterParts.length ? `&$filter=${filterParts.join(" and ")}` : "";
    const apiUrl = `${this.context.pageContext.web.absoluteUrl}/_api/web/lists/getbytitle('${this.listName}')/items?$select=Quarter&$top=5000${filterQuery}`;
  
    const response = await this.context.spHttpClient.get(
      apiUrl,
      SPHttpClient.configurations.v1,
      { headers: { Accept: "application/json;odata=nometadata", "odata-version": "" } }
    );
  
    if (!response.ok) return [];
  
    const data: { value: Array<{ Quarter: string }> } = await response.json();
  
    const quarters = Array.from(
      new Set<string>(data.value.map((item) => item.Quarter).filter(Boolean))
    );
  
    return quarters;
  }

  public async getAvailableMonths(category: string, year: number): Promise<number[]> {
    const filterParts: string[] = [];
  
    if (category) {
      const safeCategory = category.replace(/'/g, "''");
      filterParts.push(`ReportCategory eq '${safeCategory}'`);
    }
    if (year) {
      filterParts.push(`ReportYear eq ${year}`);
    }

  
    const filterQuery = filterParts.length
      ? `&$filter=${filterParts.join(" and ")}`
      : "";
  
    const apiUrl =
      `${this.context.pageContext.web.absoluteUrl}` +
      `/_api/web/lists/getbytitle('${this.listName}')/items?$select=ReportMonth&$top=5000${filterQuery}`;

      console.log("getAvailableMonths URL:", apiUrl);
  
    const response = await this.context.spHttpClient.get(
      apiUrl,
      SPHttpClient.configurations.v1,
      { headers: { Accept: "application/json;odata=nometadata", "odata-version": "" } }
    );
  
    if (!response.ok) {
        console.log("getAvailableMonths error:", response.status);
        return [];
    }
  
    const data: { value: Array<{ ReportMonth: number }> } = await response.json();
    console.log("getAvailableMonths raw data:", data.value);
  
    const months = Array.from(
      new Set<number>(data.value.map(v => v.ReportMonth).filter(m => !!m))
    ).sort((a, b) => a - b);
    console.log("getAvailableMonths result:", months);
  
    return months;
  }
  
}