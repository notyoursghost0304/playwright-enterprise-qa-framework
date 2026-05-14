const http = require("http");

const port = Number(process.env.PORT || 4173);

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>QA Evidence Portal</title>
  <style>
    body { margin: 0; font-family: Arial, sans-serif; color: #1f2937; background: #f7f9fc; }
    main { max-width: 960px; margin: 0 auto; padding: 32px 20px; }
    form, section { background: white; border: 1px solid #d8dee9; border-radius: 8px; padding: 20px; }
    label { display: block; margin-top: 12px; font-weight: 700; }
    input { width: 100%; box-sizing: border-box; margin-top: 6px; padding: 10px; border: 1px solid #b8c0cc; border-radius: 6px; }
    button { margin-top: 16px; padding: 10px 14px; border: 0; border-radius: 6px; background: #0f6cbd; color: white; font-weight: 700; }
    .grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin-top: 16px; }
    .metric { border: 1px solid #d8dee9; border-radius: 8px; padding: 14px; background: #fbfcfe; }
    .hidden { display: none; }
    @media (max-width: 640px) { .grid { grid-template-columns: 1fr; } }
  </style>
</head>
<body>
  <main>
    <h1>QA Evidence Portal</h1>
    <form aria-label="Sign in">
      <label for="email">Email</label>
      <input id="email" name="email" autocomplete="username" />
      <label for="password">Password</label>
      <input id="password" name="password" type="password" autocomplete="current-password" />
      <button type="submit">Sign in</button>
      <p role="alert" id="error" class="hidden">Invalid credentials</p>
    </form>
    <section aria-label="Release dashboard" class="hidden">
      <h2>Release dashboard</h2>
      <div class="grid">
        <div class="metric"><strong>Passed tests</strong><p data-testid="passed-tests">184</p></div>
        <div class="metric"><strong>Open defects</strong><p data-testid="open-defects">3</p></div>
        <div class="metric"><strong>Quality gate</strong><p data-testid="quality-gate">Ready for release</p></div>
      </div>
    </section>
  </main>
  <script>
    const form = document.querySelector("form");
    const dashboard = document.querySelector("section");
    const error = document.querySelector("#error");
    form.addEventListener("submit", event => {
      event.preventDefault();
      const email = document.querySelector("#email").value;
      const password = document.querySelector("#password").value;
      if (email === "qa.lead@example.com" && password === "Passw0rd!") {
        form.classList.add("hidden");
        dashboard.classList.remove("hidden");
        error.classList.add("hidden");
      } else {
        error.classList.remove("hidden");
      }
    });
  </script>
</body>
</html>`;

const server = http.createServer((request, response) => {
  if (request.url === "/api/health") {
    response.writeHead(200, { "content-type": "application/json" });
    response.end(JSON.stringify({ status: "ok", service: "qa-evidence-portal" }));
    return;
  }

  if (request.url === "/api/releases/current") {
    response.writeHead(200, { "content-type": "application/json" });
    response.end(JSON.stringify({ release: "2026.05", passedTests: 184, openDefects: 3, gate: "ready" }));
    return;
  }

  response.writeHead(200, { "content-type": "text/html" });
  response.end(html);
});

server.listen(port, "127.0.0.1", () => {
  console.log(`QA Evidence Portal running on http://127.0.0.1:${port}`);
});
