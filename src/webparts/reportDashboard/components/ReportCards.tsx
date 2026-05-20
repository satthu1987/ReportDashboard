import * as React from "react";
import { IReport } from "../models/IReport";
import styles from "./ReportDashboard.module.scss";

export interface IReportCardsProps {
  reports: IReport[];
  loading: boolean;
}

const ReportCards: React.FC<IReportCardsProps> = ({ reports, loading }) => {

  const formatDate = (dateStr: string): string => {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    const day = d.getDate() < 10 ? "0" + d.getDate() : d.getDate().toString();
    const m = d.getMonth() + 1;
    const month = m < 10 ? "0" + m : m.toString();
    return `${day}/${month}/${d.getFullYear()}`;
  };

  const getBackgroundUrl = (report: IReport): string => {
    const bg: any = (report as any).Background;
    if (!bg) return "";

    if (bg.Url) return bg.Url; // hyperlink
    if (typeof bg === "string") {
      // could be url or json
      try {
        const parsed = JSON.parse(bg);
        return parsed?.serverRelativeUrl || parsed?.Url || bg;
      } catch {
        return bg;
      }
    }
    if (bg.serverRelativeUrl) return bg.serverRelativeUrl;
    if (bg.serverUrl && bg.serverRelativeUrl) return `${bg.serverUrl}${bg.serverRelativeUrl}`;
    return "";
  };

  const openReport = (report: IReport): void => {
    const url = report.ReportFileUrl && report.ReportFileUrl.Url ? report.ReportFileUrl.Url : "";
    if (!url) return;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.spinner} />
        <span>Loading reports...</span>
      </div>
    );
  }

  if (!reports || reports.length === 0) {
    return (
      <div className={styles.emptyState}>
        <span>No reports found.</span>
      </div>
    );
  }

  return (
    <div className={styles.cardGrid}>
      {reports.map((r) => {
        const bgUrl = getBackgroundUrl(r);
        const clickable = !!(r.ReportFileUrl && r.ReportFileUrl.Url);

        return (
          <div
            key={r.Id}
            className={`${styles.reportCard} ${clickable ? styles.clickableCard : ""}`}
            style={bgUrl ? { backgroundImage: `url(${bgUrl})` } : undefined}
            onClick={() => clickable && openReport(r)}
            role={clickable ? "button" : undefined}
            tabIndex={clickable ? 0 : -1}
            onKeyDown={(e) => {
              if (!clickable) return;
              if (e.key === "Enter" || e.key === " ") openReport(r);
            }}
            title={clickable ? "Open report in new tab" : "No file"}
          >
            {/* Overlay for readability */}
            <div className={styles.cardOverlay} />

            {/* Quarter badge */}
            {r.Quarter && <div className={styles.cardQuarterBadge}>{r.Quarter}</div>}

            {/* Content */}
            <div className={styles.cardContent}>
              <div className={styles.cardBody}>
                <span className={styles.cardTitle}>{r.Title}</span>
                {r.SubLabel ? <span className={styles.cardSubLabel}>{r.SubLabel}</span> : null}
              </div>

              {/* ✅ Footer fixed: year + pdf are aligned and never overlap */}
              <div className={styles.cardFooter}>
                <span className={styles.cardDate}>{formatDate(r.Created)}</span>

                <div className={styles.cardFooterRight}>
                  <span className={styles.cardYear}>{r.ReportYear}</span>

                  {clickable ? (
                    <span className={styles.cardPdf}>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        width="18"
                        height="18"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      >
                        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                      </svg>
                      <span>PDF</span>
                    </span>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ReportCards;
``