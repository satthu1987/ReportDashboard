import * as React from "react";
import { MONTHS } from "../models/IReport";
import styles from "./ReportDashboard.module.scss";

export interface IReportFiltersProps {
    years: number[];
    selectedYear: number;
  
    // For Quarterly
    selectedQuarter: string;
    availableQuarters: string[];
    onQuarterChange: (q: string) => void;
  
    // For Monthly
    selectedMonth: number;              // 1..12, 0 = none
    availableMonths: number[];
    onMonthChange: (m: number) => void;
  
    // Controls which filter to show
    periodType: "Monthly" | "Quarterly" | "Annual";
    onYearChange: (year: number) => void;
  }


  const ReportFilters: React.FC<IReportFiltersProps> = (props) => {
    const {
      years, selectedYear,
      periodType,
      selectedMonth, availableMonths, onMonthChange,
      onYearChange
    } = props;
  
    return (
      <div className={styles.filtersContainer}>
        <div className={styles.filterGroup}>
          <span className={styles.filterLabel}>Year</span>
          <select
            className={styles.yearDropdown}
            value={selectedYear}
            onChange={(e) => onYearChange(Number(e.target.value))}
          >
            {years.map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>
  
        {/* MONTHLY */}
        {periodType === "Monthly" && (
          <div className={styles.filterGroup}>
            <span className={styles.filterLabel}>Month</span>
            <div className={styles.monthButtons}>
              {MONTHS.map(m => {
                const isAvailable = availableMonths.indexOf(m.key) > -1;
                const isActive = selectedMonth === m.key;
  
                return (
                  <button
                    key={m.key}
                    className={`${styles.monthBtn} ${isActive ? styles.activeMonth : ""} ${!isAvailable ? styles.disabledMonth : ""}`}
                    disabled={!isAvailable}
                    onClick={() => isAvailable && onMonthChange(isActive ? 0 : m.key)}
                  >
                    {m.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
  
        {/* QUARTERLY */}
       {/*  {periodType === "Quarterly" && (
          <div className={styles.filterGroup}>
            <span className={styles.filterLabel}>Quarter</span>
            <div className={styles.quarterButtons}>
              {QUARTERS.map(q => {
                const isAvailable = availableQuarters.indexOf(q) > -1;
                const isActive = selectedQuarter === q;
  
                return (
                  <button
                    key={q}
                    className={`${styles.quarterBtn} ${isActive ? styles.activeQuarter : ""} ${!isAvailable ? styles.disabledQuarter : ""}`}
                    disabled={!isAvailable}
                    onClick={() => isAvailable && onQuarterChange(isActive ? "" : q)}
                  >
                    {q}
                  </button>
                );
              })}
            </div>
          </div>
        )} */}
  
        {/* ANNUAL: no month/quarter filter */}
      </div>
    );
  };
  
  export default ReportFilters;
  