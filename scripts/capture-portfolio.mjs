// scripts/capture-portfolio.mjs
// Run: node scripts/capture-portfolio.mjs
// Requer: npx playwright install chromium

import { chromium } from "playwright"
import { mkdirSync, existsSync } from "fs"
import { join, dirname } from "path"
import { fileURLToPath } from "url"

const __dirname = dirname(fileURLToPath(import.meta.url))
const OUT_DIR = join(__dirname, "..", "public", "portfolio")

if (!existsSync(OUT_DIR)) mkdirSync(OUT_DIR, { recursive: true })

const SITES = [
    // ── Projetos pagos ────────────────────────────────────────────────────
    { file: "montabox.jpg", url: "https://vidracariamontabox.vercel.app" },
    { file: "clinica-inove.jpg", url: "https://clinicainove.github.io" },
    { file: "kibox.jpg", url: "https://vidracariakibox.github.io" },
    { file: "esqualit.jpg", url: "https://esqualitaluminio.github.io" },
    { file: "alyara.jpg", url: "https://alyaravidracaria.github.io" },

    // ── Protótipos / pitches ──────────────────────────────────────────────
    { file: "mecanica-david.jpg", url: "https://mecanicadodavid.github.io" },
    { file: "carlos-lacerda.jpg", url: "https://betioli.github.io/Dr-Carlos-Lacerda/" },
    { file: "raphaela.jpg", url: "https://raphaelavetcardio.github.io" },
    { file: "tfa-guincho.jpg", url: "https://tfaguincho.github.io" },
    { file: "daiane.jpg", url: "https://dradaianebalestrieiro.github.io" },
    { file: "eletrode.jpg", url: "https://eletrode.github.io" },
]

const browser = await chromium.launch()
console.log("📸  Capturando screenshots do portfólio BMS…\n")

for (const { file, url } of SITES) {
    const page = await browser.newPage()
    await page.setViewportSize({ width: 1440, height: 900 })
    try {
        await page.goto(url, { waitUntil: "networkidle", timeout: 30_000 })
        await page.waitForTimeout(1000)
        await page.screenshot({
            path: join(OUT_DIR, file),
            type: "jpeg",
            quality: 90,
        })
        console.log(`  ✓  ${file}`)
    } catch (err) {
        console.error(`  ✗  ${file}: ${err.message}`)
    } finally {
        await page.close()
    }
}

await browser.close()
console.log("\nPronto. Arquivos salvos em public/portfolio/")