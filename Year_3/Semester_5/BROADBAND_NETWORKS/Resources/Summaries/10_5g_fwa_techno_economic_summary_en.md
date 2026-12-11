# Unit 10 Summary: `5G` Fixed Wireless Access (`5G FWA`) & Techno-Economic Comparison (`Project 2`)

Fast-learning, plug-and-play reference for `5G FWA` radio channel & `SINR`–Shannon capacity modeling ($B = 100\text{ MHz}$, $\eta = 0.75$), power/energy minimization (`Lecture 09`), capacity-driven vs coverage-driven dimensioning (`cell` vs `sector` vs `site`), `CAPEX` / `OPEX` / `TCO` cost indicators & `break-even` analysis, and qualitative `KPI` engineering decisions (`FTTH` vs `5G FWA`).

---

## Quick Formula & Cheat Sheet

| Quantity | Formula | Units | Key Rule / Trap |
| :--- | :--- | :--- | :--- |
| Physical Channel `SINR` | $\gamma_{\text{linear}} = \frac{P_r}{I + N} = \frac{p \cdot g}{I + N}$ | dimensionless | $p, I, N$ in $\text{W}$; $g \ll 1$ dimensionless channel gain |
| `dB` to Linear `SINR` | $\gamma_{\text{linear}} = 10^{\text{SINR}_{\text{dB}} / 10}$ | dimensionless | **Never** plug $\text{SINR}_{\text{dB}}$ directly into $\log_2(1 + \gamma)$ |
| Shannon Cell Capacity | $C_{\text{cell}} = \eta \cdot B \cdot \log_2(1 + \gamma_{\text{linear}})$ | $\text{Mbps}$ ($B$ in $\text{MHz}$) | `Project 2`: $B = 100\text{ MHz}$, $\eta = 0.75$ (already includes `TDD`/control overhead) |
| Min Transmit Power (`L09`) | $p^* = \max\!\left(\frac{\gamma_{\min}(I+N)}{g},\ \frac{(2^{R_{\min}/B} - 1)(I+N)}{g}\right)$ | $\text{W}$ | Minimizes $E(p) = (p + P_c)T$ subject to $p^* \le P_{\max}$ |
| Peak Aggregate Demand | $D_{\text{peak}} = N_{\text{sub}} \cdot p \cdot R_{\text{target}}$ | $\text{Mbps}$ | Multiply by $10^{-3}$ for $\text{Gbps}$; match units with $C_{\text{cell}}$ before dividing |
| Capacity-Driven Cells | $N_{\text{cap}} = \left\lceil \frac{D_{\text{peak}}}{C_{\text{cell}}} \right\rceil$ | `cells` (int) | Always round **up** (`ceil`); assumes uniform `SINR` & full reuse |
| Coverage-Driven Cells | $N_{\text{cov}} = \left\lceil \frac{A}{\pi r^2} \right\rceil$ | `cells` (int) | Strict geometric lower bound ($A$ in $\text{km}^2$, $r$ in $\text{km}$); ignores overlap |
| Physical Base Stations | $N_{\text{sites}} = \left\lceil \frac{\max(N_{\text{cap}}, N_{\text{cov}})}{N_{\text{sectors/site}}} \right\rceil$ | `sites` (int) | Typically $N_{\text{sectors/site}} = 3$ ($120^\circ$ sectors); do **not** confuse `cells` with `sites` |
| `FTTH` `CAPEX` Indicator | $C_{\text{FTTH}} = 700 N_{\text{ports}} + 70 N_{\text{ONU}} + C_{\text{passive/civil}}$ | `EUR` | Active-only ($243\text{--}276\text{ k€}$) omits $C_{\text{passive/civil}}$; state boundaries explicitly |
| `5G FWA` `CAPEX` Indicator | $C_{\text{FWA}} = 85{,}000 N_{\text{sites}} + 180 N_{\text{CPE}}$ | `EUR` | `Sites` dominate ($89\%\text{--}95\%$); excludes optical `backhaul`, spectrum, `OPEX` |

---

## 1. Radio Channel, `SINR` & Shannon Capacity

### Theory
`5G FWA` replaces the wired `last-mile` drop between the operator's base station (`gNodeB`) and subscriber `CPE` (`Customer Premises Equipment`) with a radio link, while the `gNodeB` still relies on fiber `backhaul` and continuous power.
- **Physical Channel:** Transmitted power $p$ ($\text{W}$) experiences path gain $g \ll 1$, yielding received power $P_r = p \cdot g$ competing against inter-cell interference $I$ and thermal noise $N$:
  $$\gamma_{\text{linear}} = \frac{p \cdot g}{I + N}, \qquad \text{SINR}_{\text{dB}} = 10\log_{10}(\gamma_{\text{linear}}) \iff \gamma_{\text{linear}} = 10^{\text{SINR}_{\text{dB}}/10}$$
- **Approximate Shannon Model:** $C_{\text{cell}} = \eta \cdot B \cdot \log_2(1 + \gamma_{\text{linear}})$, where $\log_2(x) = \ln(x)/\ln(2) = \log_{10}(x)/\log_{10}(2)$.
- **Modeling Caveats:**
  - Educational `AWGN` approximation, **not** an exact `3GPP NR` link-level specification.
  - $\eta = 0.75$ already aggregates `TDD` (`DL/UL` time split, $\sim 70\text{--}80\%$ `DL` in `n78` $3.5\text{ GHz}$), `PDCCH` control, `DMRS`/`CSI-RS` pilots, guard periods, and scheduler overhead—**never** subtract overhead a second time, and **never** multiply Shannon capacity arbitrarily by antenna count (`MIMO`).
- **Energy Minimization (`Lecture 09`):** Minimizing $E(p) = (p + P_c)T$ subject to $\text{SINR}(p) \ge \gamma_{\min}$, $R(p) \ge R_{\min}$, and $0 \le p \le P_{\max}$ yields the binding lower bound $p^* = \max(p_{\text{SINR}}, p_{\text{rate}})$.

| $\text{SINR}_{\text{dB}}$ | Linear $\gamma_{\text{linear}}$ | Spectral Efficiency $\log_2(1 + \gamma_{\text{linear}})$ ($\text{bps/Hz}$) | `Project 2` $C_{\text{cell}}$ ($B = 100\text{ MHz}$, $\eta = 0.75$) |
| :--- | :--- | :--- | :--- |
| $5\text{ dB}$ | $10^{0.5} \approx 3.1623$ | $2.0574$ | **$154.303\text{ Mbps} \approx 154.3\text{ Mbps}$** |
| $10\text{ dB}$ | $10^{1.0} = 10.0000$ | $3.4594$ | **$259.457\text{ Mbps} \approx 259.5\text{ Mbps}$** |
| $15\text{ dB}$ | $10^{1.5} \approx 31.6228$ | $5.0278$ | **$377.086\text{ Mbps} \approx 377.1\text{ Mbps}$** |

### Visual Breakdown

![5G FWA Shannon Cell Capacity vs SINR and Lecture 09 Power-Energy Minimization](assets/10_s1_sinr_shannon_capacity_and_power.webp)

### Plug-and-Play Examples (`Unit 10.1`)
1. **Direct `SINR` Scaling & `dB` Trap ($B = 100\text{ MHz}$, $\eta = 0.75$):**
   - $5\text{ dB} \to 15\text{ dB}$ ($10\times$ linear power: $3.162 \to 31.623$) increases capacity by $+144.38\%$ ($154.30 \to 377.09\text{ Mbps}$) due to logarithmic compression.
   - Plugging $5$ directly into $\log_2(1 + 5)$ gives $75 \times 2.5850 = 193.87\text{ Mbps}$ (**$+25.64\%$ overestimate!**).
2. **Inverse Target `SINR` & Power ($C_{\text{cell}} \ge 300\text{ Mbps}$, $g/(I+N) = 100\text{ W}^{-1}$):**
   $$\log_2(1 + \gamma_{\min}) \ge \frac{300}{75} = 4 \implies \gamma_{\min} = 2^4 - 1 = 15\ (11.76\text{ dB}) \implies p_{\min} = \frac{15}{100} = 0.15\text{ W}$$
   A transmitter limited to $p = 0.14\text{ W}$ ($\gamma = 14$) **fails** the $300\text{ Mbps}$ target.
3. **Power & Energy Minimization ($B = 1\text{ MHz}$, $g/(I+N) = 100\text{ W}^{-1}$, $P_c = 0.05\text{ W}$, $T = 1\text{ s}$, $P_{\max} = 0.2\text{ W}$, $\gamma_{\min} = 5$, $R_{\min} = 3\text{ Mbps}$):**
   - $\text{SINR}$ bound: $100p \ge 5 \implies p \ge 0.05\text{ W}$ ($50\text{ mW}$).
   - Rate bound: $1 \cdot \log_2(1 + 100p) \ge 3 \implies 100p \ge 7 \implies p \ge 0.07\text{ W}$ ($70\text{ mW}$).
   - Binding optimum: $p^* = \max(0.05, 0.07) = 0.07\text{ W} \le 0.2\text{ W} \implies E(p^*) = (0.07 + 0.05) \times 1 = 0.12\text{ J}$.

---

## 2. Capacity-Driven vs Coverage-Driven Dimensioning

### Theory
Radio dimensioning combines two independent lower bounds before converting logical cells into physical base stations:
1. **Capacity-Driven ($N_{\text{cap}}$):** Minimum cells to serve busy-hour demand $D_{\text{peak}} = N_{\text{sub}} \cdot p \cdot R_{\text{target}}$ (with concurrency $p \in (0, 1]$).
2. **Coverage-Driven ($N_{\text{cov}}$):** Strict geometric lower bound $\lceil A / (\pi r^2) \rceil$ ignoring cell overlap, terrain, building penetration loss, and real link budgets.
3. **`Cell` vs `Sector` vs `Site`:** A `site` (tower/rooftop + power + `backhaul`) hosts $N_{\text{sectors/site}}$ directional sectors (typically $3$ at $120^\circ$ each). Dividing by $N_{\text{sectors/site}}$ is mandatory before costing sites.
4. **Interference Coupling:** Adding cells in shared spectrum increases inter-cell interference, lowering `SINR` and preventing linear capacity scaling—so $N_{\text{design}} \ge \max(N_{\text{cap}}, N_{\text{cov}})$ is **necessary, not sufficient**.

```mermaid
flowchart TD
    A["Area & Traffic: A, N_sub, p, R_target"] --> B["Peak Demand: D_peak = N_sub * p * R_target"]
    A --> C["Coverage Bound: N_cov = ceil(A / pi*r^2)"]
    B --> D["Capacity Bound: N_cap = ceil(D_peak / C_cell)"]
    C --> E["Combined Cells: N_design >= max(N_cap, N_cov)"]
    D --> E
    E --> F["Physical Sites: N_sites = ceil(N_design / N_sectors_per_site)"]
```

| Concurrency $p$ | $D_{\text{peak}}$ ($3000$ subs, $100\text{ Mbps}$) | $N_{\text{cap}}$ / `Sites` ($5\text{ dB}$) | $N_{\text{cap}}$ / `Sites` ($10\text{ dB}$) | $N_{\text{cap}}$ / `Sites` ($15\text{ dB}$) |
| :--- | :--- | :--- | :--- | :--- |
| $10\%$ | $30\text{ Gbps}$ | $195$ / $65$ | $116$ / $39$ | $80$ / $27$ |
| $20\%$ (`Base`) | $60\text{ Gbps}$ | $389$ / $130$ | $232$ / $78$ | $160$ / $54$ |
| $30\%$ | $90\text{ Gbps}$ | $584$ / $195$ | $347$ / $116$ | $239$ / $80$ |
| $40\%$ | $120\text{ Gbps}$ | $778$ / $260$ | $463$ / $155$ | $319$ / $107$ |

*(For $A = 25\text{ km}^2$: $N_{\text{cov}} = 32$ at $r = 0.5\text{ km}$, $8$ at $r = 1.0\text{ km}$, $4$ at $r = 1.5\text{ km}$. In every row above, $N_{\text{cap}} \gg N_{\text{cov}}$, so the dense `Project 2` network is strongly **capacity-limited**.)*

### Visual Breakdown

![5G FWA Capacity vs Coverage Cells and Required Physical Sites](assets/10_s2_capacity_vs_coverage_dimensioning.webp)

### Plug-and-Play Examples (`Unit 10.2` — `Project 2` Style)
1. **Base Dimensioning ($A = 25\text{ km}^2$, $r = 0.5\text{ km}$, $D_{\text{peak}} = 60\text{ Gbps}$, $15\text{ dB}$, $3\text{ sectors/site}$):**
   - $N_{\text{cov}} = \lceil 25 / (\pi \cdot 0.5^2) \rceil = \lceil 31.83 \rceil = 32\text{ cells}$.
   - $N_{\text{cap}} = \lceil 60{,}000 / 377.086 \rceil = \lceil 159.12 \rceil = 160\text{ cells}$.
   - $N_{\text{design}} = \max(160, 32) = 160\text{ cells} \implies N_{\text{sites}} = \lceil 160 / 3 \rceil = 54\text{ sites}$.
2. **Coverage-to-Capacity Transition Threshold ($r = 0.5\text{ km}$, $15\text{ dB}$, $N_{\text{sub}} = 3000$, $R = 100\text{ Mbps}$):**
   $$D_{\max} = 32 \times 377.086\text{ Mbps} = 12.067\text{ Gbps} \implies p^* = \frac{12{,}066.75}{3000 \times 100} = 4.02\%$$
   For any $p > 4.02\%$, the network switches from `coverage-limited` to `capacity-limited`.
3. **Interference Degradation Penalty ($p = 30\%$, $D_{\text{peak}} = 90\text{ Gbps}$, $\text{SINR}: 15 \to 10\text{ dB}$):**
   - Cell capacity drops by $31.19\%$ ($377.09 \to 259.46\text{ Mbps}$).
   - Required cells jump from $239$ to $347$ ($+108\text{ cells}$), adding $116 - 80 = +36\text{ physical sites}$!

---

## 3. Techno-Economic Cost Indicator (`CAPEX` / `OPEX` / `TCO`)

### Theory
- **`CAPEX`:** Upfront capital investment (active nodes, `CPE`/`ONU`, civil works/trenching, towers).
- **`OPEX`:** Recurring annual operating expenses (electricity, site leases, spectrum fees, maintenance, leased `backhaul`).
- **`TCO`:** $\text{TCO}(T) = \text{CAPEX} + \sum_{t=1}^{T}\text{OPEX}_t$ over horizon $T$.
- **System Boundary Fairness:** `Project 2` formulas are simplified `CAPEX` indicators, **not** full `TCO`. Fair comparison requires: (1) equal household scope ($3000\text{ ONU}$ vs $3000\text{ CPE}$), (2) explicit $C_{\text{passive/civil}}$ for `FTTH`, and (3) explicit `sectors/site` ($3$) and exclusions (`backhaul`, spectrum, `OPEX`) for `5G FWA`.

$$C_{\text{FTTH}} = 700 \cdot N_{\text{ports}} + 70 \cdot N_{\text{ONU}} + C_{\text{passive/civil}}, \qquad C_{\text{FWA}} = 85{,}000 \cdot N_{\text{sites}} + 180 \cdot N_{\text{CPE}}$$

| Scenario ($3000$ Homes, $p = 20\%$) | `Ports` / `Sites` | Active / `CPE` Cost (`EUR`) | `Sites` / Civil Cost (`EUR`) | Total Indicator (`EUR`) |
| :--- | :--- | :--- | :--- | :--- |
| `FTTH (1:32)` Active Only | $94\text{ ports}$ | $65{,}800 + 210{,}000 = 275{,}800$ | $C_{\text{passive/civil}}$ (omitted) | $275{,}800 + C_{\text{passive/civil}}$ |
| `FTTH (1:64)` Active Only | $47\text{ ports}$ | $32{,}900 + 210{,}000 = 242{,}900$ | $C_{\text{passive/civil}}$ (omitted) | $242{,}900 + C_{\text{passive/civil}}$ |
| `5G FWA` ($\text{SINR} = 15\text{ dB}$) | $54\text{ sites}$ | $540{,}000$ (`CPE`) | $4{,}590{,}000$ ($89.5\%$) | **$5{,}130{,}000\text{ €}$** |
| `5G FWA` ($\text{SINR} = 10\text{ dB}$) | $78\text{ sites}$ | $540{,}000$ (`CPE`) | $6{,}630{,}000$ ($92.5\%$) | **$7{,}170{,}000\text{ €}$** |
| `5G FWA` ($\text{SINR} = 5\text{ dB}$) | $130\text{ sites}$ | $540{,}000$ (`CPE`) | $11{,}050{,}000$ ($95.3\%$) | **$11{,}590{,}000\text{ €}$** |

### Visual Breakdown

![Project 2 CAPEX Breakdown and FTTH Passive Cost Break-Even vs 5G FWA](assets/10_s3_capex_tco_breakeven_comparison.webp)

### Plug-and-Play Examples (`Unit 10.3`)
1. **Passive/Civil `Break-Even` (`FTTH 1:32` vs `5G FWA 15 dB`, $3000$ homes):**
   $$275{,}800 + C_{\text{passive/civil},\max} = 5{,}130{,}000 \implies C_{\text{passive/civil},\max} = 4{,}854{,}200\text{ €} \approx 1{,}618.07\text{ €/home}$$
   In dense areas ($120\text{ homes/km}^2$), shared trenching keeps civil cost below $1{,}618\text{ €/home}$ (`FTTH` wins); in sparse rural zones, long per-home trenches exceed it (`5G FWA` wins).
2. **5-Year `TCO` Comparison (`FTTH 1:32` w/ $2.5\text{ M€}$ civil + $60\text{ k€/yr}$ `OPEX` vs `5G FWA 15 dB` + $250\text{ k€/yr}$ `OPEX`):**
   - $\text{TCO}_{\text{FTTH}}(5) = (275{,}800 + 2{,}500{,}000) + 5(60{,}000) = 3{,}075{,}800\text{ €}$.
   - $\text{TCO}_{\text{FWA}}(5) = 5{,}130{,}000 + 5(250{,}000) = 6{,}380{,}000\text{ €}$ (`FTTH` saves $3{,}304{,}200\text{ €}$).
3. **`Cells`-vs-`Sites` Cost Trap ($10\text{ dB}$, $N_{\text{cells}} = 232$, $N_{\text{sites}} = 78$):**
   Plugging $232$ instead of $78$ into $85{,}000 \cdot N_{\text{sites}}$ gives $20{,}260{,}000\text{ €}$ instead of $7{,}170{,}000\text{ €}$ (**$+182.6\%$ error**).
4. **Concurrency Cost Sensitivity ($10\text{ dB}$, $p \in \{10\%, 20\%, 40\%\}$):**
   $C_{\text{FWA}}$ scales from $3.855\text{ M€}$ ($39\text{ sites}$) $\to$ $7.170\text{ M€}$ ($78\text{ sites}$) $\to$ $13.715\text{ M€}$ ($155\text{ sites}$), whereas `FTTH (1:64)` with $3.0\text{ M€}$ civil remains fixed at $3.243\text{ M€}$ (cheaper across all $p$).

---

## 4. Qualitative `KPI`s & Engineering Recommendation

### Theory
Both `FTTH PON` and `5G FWA` are **shared-medium** architectures (`TDM`/`TDMA`+`DBA` in closed fiber vs radio `scheduler` in open spectrum), but their physical media dictate opposite strengths:

| `KPI` | `FTTH` (`PON`) | `5G FWA` (`100 MHz` Sub-6) |
| :--- | :--- | :--- |
| **`Peak Capacity`** | Very high ($2.488\text{ Gbps}$ `GPON`, $10\text{ Gbps}$ `XGS-PON` per branch) | Limited per sector ($\sim 154\text{--}377\text{ Mbps}$); needs many `sites` |
| **`Coverage`** | Consistent to premises regardless of weather/obstacles (power budget only) | Wide initial footprint ($4\text{--}32\text{ cells}$), sensitive to clutter/buildings |
| **`User Throughput`** | High, deterministic, easily guaranteed (`100 Mbps+`) | Varies with `SINR`, distance, `scheduler`, cell load |
| **`Latency & Jitter`** | Low, predictable latency and minimal `jitter` | Higher `jitter` due to `RF fading`, `HARQ` retransmissions, `scheduler` |
| **`Scalability`** | High: smaller split or new wavelengths (`WDM`) | Constrained by licensed spectrum and `inter-cell interference` |
| **`Deployment Speed`** | Slow/complex: trenching, ducts, rights-of-way | Fast (`time-to-market`): no street trenching (needs sites + `backhaul`) |
| **`Upgrade Path`** | Seamless: `GPON` $\to$ `XGS-PON` on same passive `ODN` (`WDM`) | Costly: requires new spectrum, `densification`, `Massive MIMO`, `backhaul` |

### Visual Breakdown

![Qualitative KPI Profile and Deployment Selection Map for FTTH vs 5G FWA](assets/10_s4_ftth_vs_fwa_decision_profile.webp)

### Conditional Engineering Recommendation (`Unit 10.4`)
1. **`Project 2` Base Scenario (Area A: $3000$ homes / $25\text{ km}^2 = 120\text{ homes/km}^2$, $R = 100\text{ Mbps}$, $p = 20\%$):**
   **Recommend `FTTH` (`GPON` with `XGS-PON` upgrade path).** High density makes `5G FWA` severely `capacity-limited` ($54\text{--}130\text{ sites}$, $5.13\text{--}11.59\text{ M€}$), with higher `OPEX`, `jitter`, and interference risk.
2. **Sparse Rural Scenario (Area B: $400$ homes / $100\text{ km}^2 = 4\text{ homes/km}^2$, $R = 50\text{ Mbps}$, $p = 15\%$):**
   $D_{\text{peak}} = 400 \times 0.15 \times 50 = 3.0\text{ Gbps}$ ($\sim 12\text{ cells} / 4\text{ sites}$ at $10\text{ dB}$; `coverage-limited`). **Recommend `5G FWA`**, as fiber trenching across $100\text{ km}^2$ far exceeds the $\sim 1{,}618\text{ €/home}$ break-even.
3. **Three Conditions That Flip Area A to `5G FWA`:**
   - **Prohibitive Civil Works / Permits:** Rocky terrain ($C_{\text{passive/civil}} > 4.85\text{ M€}$) or denied street-trenching rights-of-way (e.g., historic centers).
   - **Urgent `Time-to-Market`:** Commercial launch required within months before `FTTH` civil works can complete (interim `FWA` bridge).
   - **Very Low Concurrency + Extra Spectrum:** $p < 5\%$ combined with wider spectrum (`200+ MHz` / `mmWave`).

---

## Exam Checklist & Common Traps

- **Convert `SINR` to Linear First:** Always compute $\gamma_{\text{linear}} = 10^{\text{SINR}_{\text{dB}}/10}$ before $\log_2(1 + \gamma_{\text{linear}})$.
- **Never Confuse `Cells` with `Sites`:** $\lceil D_{\text{peak}} / C_{\text{cell}} \rceil$ gives **cells/sectors**. Divide by $N_{\text{sectors/site}}$ (e.g., $3$) and `ceil` before multiplying by $85{,}000\text{ €}$.
- **Match Units (`Gbps` vs `Mbps`):** Convert $D_{\text{peak}}$ (e.g., $60\text{ Gbps} \to 60{,}000\text{ Mbps}$) before dividing by $C_{\text{cell}}$ ($\text{Mbps}$).
- **Do Not Double-Count Overhead:** $\eta = 0.75$ already embeds `TDD`, `pilots`, and `scheduler` losses; do not apply extra overhead factors or multiply by antenna count.
- **State System Boundaries in Cost Comparisons:** Never compare active-only `FTTH` ($275.8\text{ k€}$) against `5G FWA` ($5.1\text{--}11.6\text{ M€}$) without explicitly declaring $C_{\text{passive/civil}}$, `sectors/site`, and excluded items (`backhaul`, spectrum, `OPEX`).
- **Verification Script:** Numerical checks in [verify_10_5g_fwa.py](../Scripts/verify_10_5g_fwa.py).
