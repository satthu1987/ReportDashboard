import * as React from "react";
import { IReport } from "../models/IReport";
import styles from "./ReportDashboard.module.scss";

export interface IReportListProps {
  reports: IReport[];
  loading: boolean;
}

const ReportList: React.FC<IReportListProps> = ({ reports, loading }) => {
  const formatDate = (dateStr: string): string => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    const formatNumber = (num: number): string => {
        return num < 10 ? "0" + num : num.toString();
      };
      
      const day = formatNumber(date.getDate());
      const month = formatNumber(date.getMonth() + 1);
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const getStatusColor = (status: string): string => {
    switch (status) {
      case "Published":
        return "#c86e25"; // gold/olive
      case "Draft":
        return "#999999"; // grey
      case "Archived":
        return "#666666"; // dark grey
      default:
        return "#b8a94e";
    }
  };

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.spinner} />
        <span>Loading reports...</span>
      </div>
    );
  }

  if (reports.length === 0) {
    return (
      <div className={styles.emptyState}>
        <span>No reports found for the selected filters.</span>
      </div>
    );
  }

  return (
    <div className={styles.reportList}>
      {reports.map((report) => (
        <div key={report.Id} className={styles.reportRow}>
          {/* Status Indicator */}
          <div className={styles.statusIndicator}>
            <span
              className={styles.statusDot}
              style={{ backgroundColor: getStatusColor(report.Status || "") }}
            />
          </div>

          {/* Date */}
          <div className={styles.reportDate}>
            {formatDate(report.Created)}
          </div>

          {/* Year Badge */}
          <div className={styles.yearBadge}>{report.ReportYear}</div>

          {/* Quarter Badge */}
          <div className={styles.quarterBadge}>{report.Quarter}</div>

          {/* Report Info */}
          <div className={styles.reportInfo}>
            <span className={styles.reportTitle}>{report.Title}</span>
            {report.SubLabel && (
              <span className={styles.reportSubLabel}>{report.SubLabel}</span>
            )}
          </div>

          {/* PDF View Link */}
          <div className={styles.reportAction}>
            {report.ReportFileUrl && report.ReportFileUrl.Url ? (
              <a
                href={report.ReportFileUrl.Url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.viewLink}
                title={`View ${report.Title}`}
              >
                <svg
                  className={styles.pdfIcon}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <text
                    x="8"
                    y="17"
                    fontSize="6"
                    fill="currentColor"
                    stroke="none"
                    fontWeight="bold"
                  >
                    PDF
                  </text>
                </svg>
                <span>View</span>
              </a>
            ) : (
              <span className={styles.noFile}>No file</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ReportList;