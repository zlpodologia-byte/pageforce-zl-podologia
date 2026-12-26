import { expect, test } from "@playwright/test";
import { PUBLIC_STATIC_ROUTES } from "../lib/site";

test.use({
  viewport: { width: 390, height: 844 },
  contextOptions: { reducedMotion: "reduce" },
});

test("mobile navigation and booking stay accessible", async ({ page }) => {
  await page.goto("/");
  const heading = page.locator("h1");
  await expect(heading).toHaveCount(1);
  await expect(page.locator(".clinic-actions .clinic-book")).toBeInViewport();
  await expect(page.getByText(/Atendimento imediato/i)).toHaveCount(0);
  await page.getByRole("button", { name: "Próxima foto" }).click();
  await expect(page.locator("figcaption strong").first()).toHaveText(
    "A clínica",
  );
  await page.getByRole("button", { name: "Foto anterior" }).click();
  await page.getByRole("button", { name: "Abrir menu" }).click();
  await page
    .getByRole("link", { name: "Serviços e preços", exact: true })
    .click();
  await expect(page.locator("#precos h2")).toBeInViewport();
  await page.getByText("Tabela completa e formas de pagamento").click();
  await expect(page.locator(".clinic-prices dl")).toBeVisible();
  await page.locator(".clinic-prices a").first().click();
  await expect(page).toHaveURL(/unha-encravada-fortaleza$/);
});

test("consent gates analytics and one WhatsApp click records one event", async ({
  page,
  context,
}) => {
  const events: Record<string, unknown>[] = [];
  await context.route("**/api/wa?*", (route) => route.fulfill({ status: 204 }));
  await context.route("**/api/zl-events", (route) => {
    events.push(route.request().postDataJSON());
    return route.fulfill({ status: 204 });
  });
  await page.goto("/?utm_source=test");
  await page.getByText("Recusar", { exact: true }).click();
  await page.locator(".clinic-actions .clinic-book").click();
  expect(events).toHaveLength(0);
  await page.getByText("Preferências de cookies", { exact: true }).click();
  await page.getByText("Aceitar", { exact: true }).click();
  for (const [path, source] of [
    ["/", "hero_primary"],
    ["/unha-encravada-fortaleza", "service_ingrown_page"],
    ["/onicomicose-fortaleza", "service_fungus_page"],
  ]) {
    await page.goto(path + "?utm_source=test");
    await page
      .locator(".clinic-actions .clinic-book, [data-cta-placement=hero] a")
      .first()
      .click();
    await expect
      .poll(
        () =>
          events.filter((e) => e.event === "wa_click" && e.source === source)
            .length,
      )
      .toBe(1);
  }
  expect(events.filter((e) => e.event === "wa_click")).toHaveLength(3);
  expect(JSON.stringify(events)).not.toMatch(/utm_source|session_id/);
});

test("retains canonical redirects and rejects nonexistent pages", async ({
  request,
}) => {
  const old = await request.get("/lab/zl-podologia", { maxRedirects: 0 });
  expect(old.status()).toBe(308);
  expect((await request.get("/pricing", { maxRedirects: 0 })).status()).toBe(
    404,
  );
  const wa = await request.get("/api/wa?source=hero_primary", {
    maxRedirects: 0,
  });
  expect(wa.status()).toBe(307);
  expect(new URL(wa.headers().location).searchParams.get("phone")).toBe(
    "5585994358505",
  );
  expect(wa.headers()["x-robots-tag"]).toContain("noindex");
});

test("no horizontal overflow on the 14 public routes", async ({ page }) => {
  for (const path of PUBLIC_STATIC_ROUTES) {
    await page.goto(path);
    for (const width of [360, 390, 430, 768, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        path,
      ).toBeLessThanOrEqual(width);
    }
  }
});

test("homepage preserves the full clinic journey and service shortcuts", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByText("Recusar", { exact: true }).click();
  for (const id of [
    "servicos",
    "storyteller-encravada",
    "biosseguranca",
    "ambiente",
    "equipe",
    "cuidados-podologicos-fortaleza",
    "quiz",
    "duvidas",
    "fechar",
    "zl-project-credits-title",
  ]) {
    await expect(page.locator("#" + id)).toBeVisible();
  }
  await expect(page.locator(".clinic-botanical")).not.toHaveAttribute(
    "data-ready",
    "true",
  );
  const links = page.locator('nav[aria-label^="Atalhos"] a');
  for (const [i, service] of [
    "ingrown",
    "fungus",
    "podoprofilaxia",
  ].entries()) {
    await links.nth(i).click();
    await expect(
      page.locator("#panel-" + service + "-atendimento"),
    ).toBeVisible();
    await expect(page.locator("#servicos")).toBeInViewport();
  }
  await page.route("https://www.google.com/maps**", (route) =>
    route.fulfill({ body: "map" }),
  );
  await expect(page.locator("#zl-map iframe")).toHaveCount(0);
  await page
    .getByRole("button", { name: "Carregar mapa do Google aqui" })
    .click();
  await expect(page.locator("#zl-map iframe")).toBeVisible();
});

test("all eight services fit, with readable prices and keyboard tabs", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByText("Recusar", { exact: true }).click();
  const picker = page.locator(".clinic-service-picker button");
  await expect(picker).toHaveCount(8);
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    for (const item of await picker.all()) {
      await item.click();
      await expect(item).toHaveAttribute("aria-pressed", "true");
      const heading = page.locator("#service-summary h3");
      expect(await heading.evaluate((e) => e.clientWidth)).toBeGreaterThan(210);
      const broken = await page
        .locator("#servicos")
        .evaluate((e) =>
          [...e.querySelectorAll("button,h3,p,[role=tablist]")]
            .filter(
              (node) =>
                node.clientWidth && node.scrollWidth > node.clientWidth + 3,
            )
            .map((n) => n.textContent),
        );
      expect(broken).toEqual([]);
    }
  }
  await page.locator(".clinic-protocol-link").click();
  const current = page.getByRole("tab", { selected: true });
  await expect(current).toHaveText("Protocolo");
  await current.press("ArrowRight");
  await expect(current).toHaveText("Preço e agendar");
});

test("collapsed FAQs fully hide answers and the footer clears the mobile bar", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByText("Recusar", { exact: true }).click();
  const faq = page.locator("#duvidas [data-zl-faq-item]").nth(1);
  const answer = faq.locator("[data-zl-faq-answer]");
  await expect(answer).toBeHidden();
  await faq.getByRole("button").click();
  await expect(answer).toBeVisible();
  await faq.getByRole("button").click();
  await expect(answer).toBeHidden();
  await expect(page.locator("[data-storyteller-card]")).toHaveCount(5);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  const policy = page.locator('footer a[href="/politica-de-imagens"]');
  await expect(policy).toBeInViewport();
  expect(
    await policy.evaluate((e) => e.getBoundingClientRect().bottom),
  ).toBeLessThan(844 - 76);
});

test("mobile gallery keeps the three photos and quiz moves focus with each answer", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByText("Recusar", { exact: true }).click();
  const gallery = page.locator("#ambiente .clinic-gallery");
  await expect(gallery.locator("figure")).toHaveCount(3);
  for (const n of [2, 3, 1]) {
    await gallery.getByRole("button", { name: "Próximo ambiente" }).click();
    await expect(gallery.locator("[aria-live]")).toHaveText("0" + n + " / 03");
    await expect(gallery.locator("figure").nth(n - 1)).toBeInViewport({
      ratio: 0.7,
    });
  }
  await gallery.getByRole("button", { name: "Ambiente anterior" }).click();
  await expect(gallery.locator("[aria-live]")).toHaveText("03 / 03");
  const quiz = page.locator(".clinic-quiz-panel");
  for (let i = 0; i < 3; i++) {
    await quiz.locator("button[aria-pressed]").first().click();
    await expect(quiz.locator("h3")).toBeFocused();
  }
  await expect(quiz.locator("dd")).toHaveCount(3);
  await quiz.getByRole("button", { name: "Refazer quiz" }).click();
  await expect(quiz.locator("button[aria-pressed]").first()).toBeVisible();
});

test("narrow phones show the complete booking label and all five steps", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 690 });
  await page.goto("/");
  const story = page.locator("#storyteller-encravada .clinic-gallery");
  await story.evaluate((e) =>
    e.scrollIntoView({ block: "start", behavior: "instant" }),
  );
  const booking = page.locator(".clinic-sticky a").nth(1);
  await expect(booking).toBeInViewport();
  expect(
    await booking.evaluate(
      (e) =>
        e.clientHeight >= 44 &&
        e.scrollWidth <= e.clientWidth &&
        e.querySelector("span")!.scrollWidth <=
          e.querySelector("span")!.clientWidth,
    ),
  ).toBe(true);
  for (const index of [2, 3, 4, 5, 1]) {
    await story.getByRole("button", { name: "Próxima etapa" }).click();
    await expect(story.locator("[aria-live]")).toHaveText(
      "0" + index + " / 05",
    );
    await expect(story.locator("figure").nth(index - 1)).toBeInViewport({
      ratio: 0.8,
    });
  }
  await story.getByRole("button", { name: "Etapa anterior" }).click();
  await expect(story.locator("[aria-live]")).toHaveText("05 / 05");
  await expect(page.locator("#equipe article h3")).toHaveText([
    "Zucarina",
    "Jannié",
  ]);
  await expect(page.locator("#equipe article img")).toHaveCount(2);
});

test("clinic copy remains visible without hydration", async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({
    baseURL,
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  try {
    await page.goto("/");
    const titles = page.locator("main h2");
    expect(await titles.count()).toBeGreaterThan(12);
    expect(
      await titles.evaluateAll((nodes) =>
        nodes.every((node) => {
          let el: Element | null = node;
          while (el) {
            if (getComputedStyle(el).opacity === "0") return false;
            el = el.parentElement;
          }
          return true;
        }),
      ),
    ).toBe(true);
  } finally {
    await page.close();
  }
});

test("guides keep local navigation, booking and neighborhood directions", async ({ page }) => {
  const requests: string[] = [];
  await page.route("**/api/wa?*", (route) => {
    requests.push(route.request().url());
    return route.fulfill({ status: 204 });
  });
  const guides = PUBLIC_STATIC_ROUTES.filter(
    (path) => path !== "/" && path !== "/politica-de-imagens",
  );
  for (const path of guides) {
    await page.goto(path);
    const hero = page.locator('[data-cta-placement="hero"] a');
    const booking = await hero.first().getAttribute("href");
    expect(booking).toContain("/api/wa?");
    const index = page.locator(".guide-index");
    await expect(index.locator("a").last()).toHaveAttribute("href", booking!);
    await expect(page.locator('[data-cta-placement="faq_end"] a')).toHaveAttribute("href", booking!);
    if (path.startsWith("/podologia-")) {
      const route = await hero.last().getAttribute("href");
      expect(route).toContain("origin=");
      await expect(page.locator(".guide-route a")).toHaveAttribute("href", route!);
    }
    for (const id of ["orientacoes", "etapas", "perguntas"]) {
      await index.locator(`a[href="#${id}"]`).click();
      const heading = page.locator(`#${id} h2`).first();
      await expect(heading).toBeInViewport();
      expect(await heading.evaluate((el) => el.getBoundingClientRect().top))
        .toBeGreaterThanOrEqual(await index.evaluate((el) => el.getBoundingClientRect().bottom));
    }
    await expect(page.locator("footer [data-zl-seo-footer-links]")).toBeVisible();
  }
  expect(requests).toEqual([]);
});

test("counts only actual contact links and keeps map origins out of analytics", async ({ page }) => {
  const actions: {event: string; source: string; service?: string}[] = [];
  await page.addInitScript(() => {
    localStorage.setItem("zl-cookie-consent", "accepted");
    document.addEventListener("click", (event) => {
      if ((event.target as Element).closest('a[target="_blank"]')) event.preventDefault();
    }, true);
  });
  await page.route("**/api/zl-events", (route) => {
    const body = route.request().postDataJSON();
    if (["maps_click", "wa_click"].includes(body.event)) actions.push(body);
    return route.fulfill({ status: 204 });
  });
  await page.goto("/");
  await page.getByText(/Respondemos pessoalmente/).click();
  await page.locator('#duvidas a[href*="/api/wa"]').click();
  await page.locator('#fechar a[href*="/api/wa"]').click();
  await expect.poll(() => actions.map((e) => e.source)).toEqual(["faq_wa", "cta_final"]);
  await page.goto("/podologia-aldeota");
  await page.locator(".guide-route a").click();
  await expect.poll(() => actions.map((e) => e.event)).toEqual(["wa_click", "wa_click", "maps_click"]);
  expect(actions[2].source).toBe("directions");
  expect(JSON.stringify(actions)).not.toMatch(/origin=|destination=|phone=|text=/);
});

test("keeps clinic hours aligned with Fortaleza when a Saturday session ends", async ({ page }) => {
  await page.clock.install({ time: new Date("2026-12-12T14:59:30Z") });
  await page.goto("/");
  const status = page.locator("#cuidado [aria-live]");
  await expect(status).toContainText("Aberto agora");
  await page.clock.fastForward(31_000);
  await expect(status).toContainText("Fechado agora");
  await expect(status).toContainText("terça");
});
