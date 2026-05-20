import * as React from "react";
import * as ReactDom from "react-dom";
import { Version } from "@microsoft/sp-core-library";
import {
  type IPropertyPaneConfiguration,
  PropertyPaneTextField,
} from "@microsoft/sp-property-pane";
import { BaseClientSideWebPart } from "@microsoft/sp-webpart-base";
import ReportDashboard from "./components/ReportDashboard";
import { IReportDashboardProps } from "./components/IReportDashboardProps";

export interface IReportDashboardWebPartProps {
  listName: string;
}

export default class ReportDashboardWebPart extends BaseClientSideWebPart<IReportDashboardWebPartProps> {
  public render(): void {
    const element: React.ReactElement<IReportDashboardProps> =
      React.createElement(ReportDashboard, {
        context: this.context,
        listName: this.properties.listName || "ReportDashboard",
      });

    ReactDom.render(element, this.domElement);
  }

  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement);
  }

  protected get dataVersion(): Version {
    return Version.parse("1.0");
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: {
            description: "Configure the Report Dashboard web part",
          },
          groups: [
            {
              groupName: "Settings",
              groupFields: [
                PropertyPaneTextField("listName", {
                  label: "SharePoint List Name",
                  value: this.properties.listName || "ReportDashboard",
                  description:
                    'The name of the SharePoint list (default: "ReportDashboard")',
                }),
              ],
            },
          ],
        },
      ],
    };
  }
}