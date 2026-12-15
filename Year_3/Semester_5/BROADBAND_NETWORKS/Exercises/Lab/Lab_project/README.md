# Project 2 — FTTH vs. 5G Fixed Wireless Access

**Course:** Ευρυζωνικά Δίκτυα (Broadband Networks)  
**Author / ID:** Νικόλαος Παναγόπουλος — 3323  

## Overview

Techno-economic dimensioning and comparison of full **FTTH (GPON)** deployment against **5G Fixed Wireless Access (5G FWA)** for a $25\ \text{km}^2$ ($5 \times 5\ \text{km}$) service area with $3{,}000$ households ($120\ \text{households/km}^2$), a target throughput of $100\ \text{Mbps}$ per active user, and a baseline peak concurrency of $20\%$ (with sensitivity swept across $10\%\text{--}40\%$).

- **FTTH (GPON):** Split ratios $1:32$ and $1:64$, $2.488\ \text{Gbps}$ downstream port rate ($80\%$ design utilization ceiling), $8.0\ \text{km}$ worst-case ODN link at $1310\ \text{nm}$, $700\ \text{€/PON port}$, $70\ \text{€/ONU}$, and $800\ \text{€/household}$ passive deployment assumption.
- **5G FWA:** $B = 100\ \text{MHz}$ channel bandwidth ($3.5\ \text{GHz}$, 3 sectors/site), $\eta = 0.75$ Shannon efficiency factor, $\text{SINR} \in \{5, 10, 15\}\ \text{dB}$, cell coverage radii $R \in \{0.5, 1.0, 1.5\}\ \text{km}$, $85{,}000\ \text{€/site}$, and $180\ \text{€/CPE}$.

## Key Findings Summary (20% Baseline Concurrency)

At $20\%$ concurrency ($600$ active users), aggregate peak demand reaches $60\ \text{Gbps}$ ($2.40\ \text{Gbps/km}^2$), ranging from $30\ \text{Gbps}$ ($10\%$) to $120\ \text{Gbps}$ ($40\%$).

| Metric | FTTH GPON `1:32` | FTTH GPON `1:64` | 5G FWA (`5 / 10 / 15 dB` SINR) |
| :--- | :--- | :--- | :--- |
| **Dimensioning** | $94$ PON ports ($6$ line cards) | $47$ PON ports ($3$ line cards) | $389 / 232 / 160$ cells ($130 / 78 / 54$ sites) |
| **Utilization / Binding Factor** | $25.7\%$ at $20\%$ ($51.4\%$ at $40\%$) | $51.4\%$ at $20\%$ ($>80\%$ above $31.1\%$) | Capacity-bound ($4.1\times\text{--}77.8\times$ vs. coverage) |
| **Optical Margin (Class B+ / C+)** | $+3.80\ \text{dB}$ / $+7.80\ \text{dB}$ | $+0.30\ \text{dB}$ / $+4.30\ \text{dB}$ | N/A |
| **Total CAPEX** | $2{,}675{,}800\ \text{€}$ ($2.68\ \text{M€}$) | $2{,}642{,}900\ \text{€}$ ($2.64\ \text{M€}$) | $11.59\ \text{M€}$ / $7.17\ \text{M€}$ / $5.13\ \text{M€}$ |
| **CAPEX per Household** | $891.93\ \text{€}$ | $880.97\ \text{€}$ | $3{,}863.33\ \text{€}$ / $2{,}390.00\ \text{€}$ / $1{,}710.00\ \text{€}$ |

**Recommendation:** Full **FTTH GPON `1:32` (Class B+)** deployment. It handles the entire $10\%\text{--}40\%$ concurrency range within the $80\%$ utilization limit, keeps a $+3.80\ \text{dB}$ Class B+ optical margin, and is $1.9\times\text{--}4.3\times$ cheaper than 5G FWA at $20\%$ concurrency. Break-even occurs at $25.13$ sites (vs. a minimum of $54$ sites at $15\ \text{dB}$) or if passive FTTH deployment exceeds $1{,}618\ \text{€/household}$.

## Project Structure

```text
Lab_project/
├── README.md
├── Report.md
├── Report.pdf
├── assets/
│   ├── 01_peak_traffic_sensitivity.webp
│   ├── 02_ftth_port_load_vs_concurrency.webp
│   ├── 03_ftth_optical_power_budget.webp
│   ├── 04_5g_sites_vs_concurrency.webp
│   ├── 05_coverage_vs_capacity_cells.webp
│   └── 06_capex_comparison_ftth_vs_5g.webp
└── src/
    ├── main.py
    ├── calculations/
    │   └── calc.py
    ├── data/
    │   ├── demand_1_peak_demand.csv
    │   ├── demand_2_1_ftth_dimensioning.csv
    │   ├── demand_2_2_optical_budget.csv
    │   ├── demand_3_1_cell_capacity.csv
    │   ├── demand_3_2_cells_from_capacity.csv
    │   ├── demand_4_1_coverage_cells.csv
    │   ├── demand_4_2_coverage_vs_capacity.csv
    │   ├── demand_5_1_ftth_cost.csv
    │   └── demand_5_2_5g_cost.csv
    └── plotting/
        └── plots.py
```

## Requirements & Usage

Requires **Python 3.10+** with `numpy`, `pandas`, `matplotlib`, and `Pillow`.

Run all commands from inside the `Lab_project/` directory:

```bash
# 1. Run calculations and print formatted summary/sweep tables to stdout
python src/main.py

# 2. Export all 9 demand datasets as CSV files into src/data/
python src/main.py -f

# 3. Generate the 6 analysis plots (350 DPI lossless WebP) into assets/
python src/plotting/plots.py
```

## Generated Plots

1. `assets/01_peak_traffic_sensitivity.webp` — Aggregate peak traffic demand (Gbps) and density across $10\%\text{--}40\%$ concurrency.
2. `assets/02_ftth_port_load_vs_concurrency.webp` — Per-port GPON downstream load for $1:32$ and $1:64$ against the $80\%$ design ceiling and $2.488\ \text{Gbps}$ saturation line.
3. `assets/03_ftth_optical_power_budget.webp` — Stacked optical link loss breakdown vs. GPON Class B+ ($28\ \text{dB}$) and Class C+ ($32\ \text{dB}$) budgets.
4. `assets/04_5g_sites_vs_concurrency.webp` — Required 3-sector 5G sites vs. concurrency across $5$, $10$, and $15\ \text{dB}$ SINR scenarios.
5. `assets/05_coverage_vs_capacity_cells.webp` — Hexagonal coverage cell counts ($R = 0.5, 1.0, 1.5\ \text{km}$) compared against capacity-driven cell counts at $20\%$ concurrency.
6. `assets/06_capex_comparison_ftth_vs_5g.webp` — Total CAPEX comparison (M€) between FTTH ($1:32$ / $1:64$) and 5G FWA across $10\%\text{--}40\%$ concurrency.
