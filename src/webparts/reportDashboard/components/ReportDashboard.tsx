import * as React from "react";
import { IReportDashboardProps } from "./IReportDashboardProps";
import { IReport,REPORT_CATEGORIES } from "../models/IReport";
import { SharePointService } from "../services/SharePointService";
import ReportTabs from "./ReportTabs";
import ReportFilters from "./ReportFilters";
import ReportList from "./ReportList";
import styles from "./ReportDashboard.module.scss";
import ReportCards from "./ReportCards";

export interface IReportDashboardState {
  activeCategory: string;
  periodType: "Monthly" | "Quarterly" | "Annual";
  selectedYear: number;
  selectedQuarter: string;
  selectedMonth: number;
  availableQuarters: string[];
  availableMonths: number[];
  reports: IReport[];
  years: number[];
  loading: boolean;
  error: string;
}

export default class ReportDashboard extends React.Component<
  IReportDashboardProps,
  IReportDashboardState
> {
  private spService: SharePointService;

  private _updateState(
    partialState: Partial<IReportDashboardState>,
    callback?: () => void
  ): void {
    this.setState(partialState as IReportDashboardState, callback);
  }

  
public state: IReportDashboardState = {
  activeCategory: REPORT_CATEGORIES[0].key,
  periodType: "Monthly",
  selectedYear: new Date().getFullYear(),
  selectedQuarter: "",
  selectedMonth: 0,
  reports: [],
  years: [new Date().getFullYear()],
  availableQuarters: [],
  availableMonths: [],
  loading: true,
  error: "",
};


  constructor(props: IReportDashboardProps) {
    super(props);
  
    this.spService = new SharePointService(props.context, props.listName);
  
  }

  private async _loadAvailablePeriods(): Promise<void> {
    const { activeCategory, selectedYear } = this.state;
  
    if (activeCategory === "Monthly") {
      const months = await this.spService.getAvailableMonths(activeCategory, selectedYear);
      this._updateState({ availableMonths: months, availableQuarters: [] });
      return;
    }
  
    if (activeCategory === "Quarterly") {
      const quarters = await this.spService.getAvailableQuarters(activeCategory, selectedYear);
      this._updateState({ availableQuarters: quarters, availableMonths: [] });
      return;
    }
  
    // Annual
    this._updateState({ availableMonths: [], availableQuarters: [] });
  }
  
  public async componentDidMount(): Promise<void> {
    await this._loadYears();
    await this._loadAvailableQuarters();
    await this._loadReports();
    await this._loadAvailablePeriods();
  }

  private async _loadYears(): Promise<void> {
    try {
      const years = await this.spService.getAvailableYears();
      if (years.length > 0) {
        this._updateState({ years, selectedYear: years[0] });
      }
    } catch (err) {
      console.error("Error loading years:", err);
    }
  }

  private async _loadAvailableQuarters(): Promise<void> {
    const { activeCategory, selectedYear } = this.state;
    try {
      const availableQuarters = await this.spService.getAvailableQuarters(
        activeCategory,
        selectedYear
      );
      this.setState({ availableQuarters });
    } catch (err) {
      console.error("Error loading quarters:", err);
    }
  }

  private async _loadReports(): Promise<void> {
    const { activeCategory, selectedYear, selectedMonth } = this.state;
  
    this._updateState({ loading: true, error: "" });
  
    try {
      // ✅ Quarterly: no quarter filter (show all quarters)
      // Monthly: filter by selected month
      const quarter = "";  // removed quarter filter
      const month = activeCategory === "Monthly" ? selectedMonth : 0;
  
      const reports = await this.spService.getReports(
        activeCategory,
        selectedYear,
        quarter,
        month
      );
  
      this._updateState({ reports, loading: false });
    } catch (e) {
      this._updateState({ loading: false, error: "Failed to load reports." });
    }
  }

  private _onCategoryChange = async (category: string): Promise<void> => {
  
    this._updateState(
      {
        activeCategory: category,
        selectedQuarter: "",
        selectedMonth: 0,
      },
      async () => {
        await this._loadAvailablePeriods();
        await this._loadReports();
      }
    );
  };
  
  private _onMonthChange = async (month: number): Promise<void> => {
    this._updateState({ selectedMonth: month }, async () => {
      await this._loadReports();
    });
  };


  private _onYearChange = async (year: number): Promise<void> => {
    this._updateState(
      { selectedYear: year, selectedQuarter: "", selectedMonth: 0 },
      async () => {
        await this._loadAvailablePeriods();
        await this._loadReports();
      }
    );
  };

  private _onQuarterChange = async (quarter: string): Promise<void> => {
    this._updateState({ selectedQuarter: quarter }, async () => {
      await this._loadReports();
    });
  };

  public render(): React.ReactElement<IReportDashboardProps> {
    const {
      activeCategory,
      selectedYear,
      selectedQuarter,
      selectedMonth,
      reports,
      years,
      availableQuarters,
      availableMonths,
      loading,
      error,
    } = this.state;
  
    const periodType =
      activeCategory === "Monthly" ? "Monthly" :
      activeCategory === "Quarterly" ? "Quarterly" : "Annual";
  
    return (
      <div className={styles.reportDashboard}>
        <div className={styles.dashboardContainer}>
          {/* Category Tabs */}
          <ReportTabs
            categories={REPORT_CATEGORIES}
            activeCategory={activeCategory}
            onCategoryChange={this._onCategoryChange}
          />
  
          {/* Filters */}
          <ReportFilters
            years={years}
            selectedYear={selectedYear}
            periodType={periodType}
            selectedQuarter={selectedQuarter}
            availableQuarters={availableQuarters}
            onQuarterChange={this._onQuarterChange}
            selectedMonth={selectedMonth}
            availableMonths={availableMonths}
            onMonthChange={this._onMonthChange}
            onYearChange={this._onYearChange}
          />
  
          {/* Error */}
          {error && <div className={styles.errorMessage}>{error}</div>}
  
          {/* ✅ Quarterly → Card view */}
          {periodType === "Quarterly" && (
            <ReportCards reports={reports} loading={loading} />
          )}
  
          {/* ✅ Monthly & Annual → Row view */}
          {periodType !== "Quarterly" && (
            <ReportList reports={reports} loading={loading} />
          )}
        </div>
      </div>
    );
  }
}