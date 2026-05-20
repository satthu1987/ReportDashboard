import * as React from "react";
import { IReportCategory } from "../models/IReport";
import styles from "./ReportDashboard.module.scss";

export interface IReportTabsProps {
  categories: IReportCategory[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

const ReportTabs: React.FC<IReportTabsProps> = ({
  categories,
  activeCategory,
  onCategoryChange,
}) => {
  return (
    <div className={styles.tabsContainer}>
      {categories.map((cat) => (
        <button
          key={cat.key}
          className={`${styles.tab} ${activeCategory === cat.key ? styles.activeTab : ""}`}
          onClick={() => onCategoryChange(cat.key)}
          title={cat.label}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
};

export default ReportTabs;