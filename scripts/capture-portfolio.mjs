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
    { file: "montabox.jpg", url: "https://vidracariamontabox.vercel.app" },
    { file: "clinica-inove.jpg", url: "https://clinicainove.github.io" },
    { file: "kibox.jpg", url: "https://vidracariakibox.github.io" },
    { file: "alyara.jpg", url: "https://alyaravidracaria.github.io" },
    { file: "bom-jesus-gas.jpg", url: "https://bomjesusgas.github.io" },
]

const browser = await chromium.launch()
console.log("📸  Capturando screenshots do portfólio…\n")

for (const { file, url } of SITES) {
    const page = await browser.newPage()
    await page.setViewportSize({ width: 1440, height: 900 })
    try {
        await page.goto(url, { waitUntil: "networkidle", timeout: 30_000 })
        await page.waitForTimeout(800) // deixa animações estabilizarem
        await page.screenshot({ path: join(OUT_DIR, file), type: "jpeg", quality: 92 })
        console.log(`  ✓  ${file}`)
    } catch (err) {
        console.error(`  ✗  ${file}: ${err.message}`)
    } finally {
        await page.close()
    }
}

await browser.close()
console.log("\nPronto. Arquivos salvos em public/portfolio/")