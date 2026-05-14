# Wiom CSP Prototype — 2026-05-14

Static HTML walkthrough of the wallet & NetBox order cases shipped on the
`Saurav-13th-May-wallet-netbox-cases` branch.

## How to use

1. Double-click `index.html`. Opens in your default browser.
2. Pick a flow from the top nav OR click any screen thumbnail to open it standalone.
3. Inside any screen, the primary CTAs are real `<a>` links — clicking them walks you to the next step in that flow.

No backend, no APK, no build step. Pure HTML + CSS + a tiny bit of JS for the auto-advance on the processing screen.

## Layout

```
wiom-prototype-2026-05-14/
├── index.html                # Overview + every screen as a thumbnail
├── styles.css                # Wiom brand tokens + phone frame + components
├── flows/                    # Flow walkthroughs (4 screens to 6 screens each)
│   ├── add-money.html
│   ├── low-balance.html
│   ├── negative-balance.html
│   ├── eligibility.html
│   └── payment-outcomes.html
└── screens/                  # Individual screens (clickable)
    ├── wallet-home.html
    ├── wallet-home-negative.html
    ├── wallet-debug.html
    ├── ledger.html
    ├── add-funds-input.html
    ├── add-funds-method.html
    ├── add-funds-processing.html
    ├── add-funds-success.html
    ├── add-funds-pending.html
    ├── add-funds-failure.html
    ├── add-funds-payoff-method.html
    ├── add-funds-payoff-order-method.html
    ├── netbox-home.html
    ├── quantity-sheet.html
    ├── quantity-sheet-cap-error.html
    ├── low-balance-dialog.html
    ├── not-eligible-dialog.html
    ├── order-success-dialog.html
    └── netbox-debug.html
```

## Flows

- **Add money** — wallet home → amount → method → processing → success
- **Low balance order** — NetBox home → quantity sheet → low-balance modal → payoff method → processing → order placed
- **Negative balance** — red wallet card → ₹X चुकाएं → payoff method → processing → wallet back to normal
- **Eligibility & cap** — not-eligible AlertDialog and cap-exceeded inline error
- **Payment outcomes** — Success / Pending / Failure visuals side-by-side

## Notes

- Phone frame is 375 × 812 (iPhone-ish viewport).
- Brand colours sourced from `core/common/.../theme/WiomTokens.kt`.
- Hindi rendered with Noto Sans Devanagari (CDN — needs internet on first load).
- Brand logos are letter avatars (G / P / A / a / f / J / M / O), matching what the actual app ships.
- Status bar and gesture indicator are visual cues only — not interactive.
