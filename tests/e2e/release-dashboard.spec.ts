import { test } from "@playwright/test";
import users from "../../test-data/users.json";
import { DashboardPage } from "../../src/pages/DashboardPage";
import { LoginPage } from "../../src/pages/LoginPage";

test.describe("release dashboard", () => {
  test("QA lead can sign in and see release quality status", async ({ page }) => {
    const login = new LoginPage(page);
    const dashboard = new DashboardPage(page);

    await login.goto();
    await login.signIn(users.qaLead.email, users.qaLead.password);

    await dashboard.expectLoaded();
    await dashboard.expectReleaseMetrics();
    await dashboard.expectQualityGateReady();
  });

  test("invalid user sees a validation error", async ({ page }) => {
    const login = new LoginPage(page);

    await login.goto();
    await login.signIn(users.invalidUser.email, users.invalidUser.password);

    await login.expectInvalidCredentials();
  });
});
