# UK Student Loan Write-Off

Simulates UK Student Loan repayments (**Plan 1, Plan 2, Plan 4, Plan 5 & Postgraduate**) against their 25/30/40-year write-off deadlines so UK graduates can see whether voluntary overpayments save money or waste cash.

**Live site:** <https://peterkuo.github.io/uk-student-loan/>
**Public directory:** <https://peterkuo.github.io/webApps/>

> **Region scope (`GB`):** Designed specifically for Great Britain & Northern Ireland Student Loans Company (SLC) rules using **2026–27 GOV.UK repayment thresholds** and **March 2026 RPI (4.1%, 6.0% cap on Plan 2 & Postgrad)**.
> **Disclaimer:** For local illustration only — not official financial, legal, or tax advice.

## Features

- **All 5 UK SLC plans:** Plan 1 (£26,900 · 25y), Plan 2 (£29,385–£52,885 sliding interest · 30y), Plan 4 (£33,795 · 30y), Plan 5 (£25,000 · 40y), and Postgraduate (£21,000 · 6% rate · 30y).
- **Overpayment comparison:** Test extra monthly overpayments (`£0`, `+£100/mo`, `+£250/mo`, `+£500/mo`, or custom) to see the net cash saved or wasted vs waiting for write-off.
- **Trajectory chart & year-by-year table:** Crisp offline SVG balance projection and expandable annual schedule.
- **100% local & offline:** Zero uploads, zero runtime CDNs, `Ctrl+S` / `⌘S` saves a standalone `offline.html`.

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/uk-student-loan/`. Local previews, offline launches, and downloaded files skip counting.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
