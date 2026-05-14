import { expect, test } from "@playwright/test";

test.describe("release API", () => {
  test("health endpoint returns ok", async ({ request }) => {
    const response = await request.get("/api/health");
    expect(response.ok()).toBeTruthy();

    const body = await response.json();
    expect(body).toMatchObject({
      status: "ok",
      service: "qa-evidence-portal"
    });
  });

  test("current release endpoint exposes quality metrics", async ({ request }) => {
    const response = await request.get("/api/releases/current");
    expect(response.ok()).toBeTruthy();

    const body = await response.json();
    expect(body.passedTests).toBeGreaterThan(100);
    expect(body.openDefects).toBeLessThan(5);
    expect(body.gate).toBe("ready");
  });
});
