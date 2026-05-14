import { expect, type Page } from "@playwright/test";

export class DashboardPage {
  constructor(private readonly page: Page) {}

  async expectLoaded(): Promise<void> {
    await expect(this.page.getByRole("heading", { name: "Release dashboard" })).toBeVisible();
  }

  async expectQualityGateReady(): Promise<void> {
    await expect(this.page.getByTestId("quality-gate")).toHaveText("Ready for release");
  }

  async expectReleaseMetrics(): Promise<void> {
    await expect(this.page.getByTestId("passed-tests")).toHaveText("184");
    await expect(this.page.getByTestId("open-defects")).toHaveText("3");
  }
}
