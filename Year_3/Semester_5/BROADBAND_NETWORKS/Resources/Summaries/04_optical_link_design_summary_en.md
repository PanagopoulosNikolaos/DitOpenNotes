# Unit 04 Summary: Optical Link Design & Power Budget Engineering

Fast-learning, plug-and-play reference for end-to-end link loss accounting, the course optical losses table, power retention fractions, power budget engineering, system/safety margin, maximum link distance ($d_{\max}$), differential $\alpha$ measurement, and receiver overload checks.

---

## Quick Formula & Cheat Sheet

| Quantity | Formula | Units | Key Rule / Trap |
| :--- | :--- | :--- | :--- |
| Fiber Propagation Loss | $L_{\text{fiber}} = \alpha \cdot d$ | $\text{dB}$ | $d$ in $\text{km}$, $\alpha$ in $\text{dB/km}$ |
| Connection Loss | $L_{\text{conn}} = N_s L_s + N_c L_c$ | $\text{dB}$ | `SM` splice: $0.01\text{ dB}$; `MM` splice: $0.10\text{ dB}$; connector: $0.75\text{ dB}$ |
| Total Link Loss | $L_{\text{total}} = \alpha d + N_s L_s + N_c L_c + L_{\text{other}}$ | $\text{dB}$ | Algebraic sum of all passive losses |
| Power Retention | $\eta_P = \frac{P_{\text{out}}}{P_{\text{in}}} = 10^{-L_{\text{total}}/10}$ | dimensionless | Multiply by $100\%$ for percentage ($3\text{ dB} \approx 50\%$) |
| Available Power Budget | $B = P_{\text{tx,min}}(\text{dBm}) - P_{\text{rx,min}}(\text{dBm})$ | **$\text{dB}$** | $\text{dBm} - \text{dBm} = \text{dB}$ (never $\text{dBm}$) |
| Feasibility Condition | $L_{\text{total}} + M_{\text{sys}} \le B$ | $\text{dB}$ | Typical aging/safety margin: $M_{\text{sys}} = 3\text{ dB}$ |
| Max Link Distance | $d_{\max} = \frac{B - M_{\text{sys}} - N_s L_s - N_c L_c - L_{\text{other}}}{\alpha}$ | $\text{km}$ | Subtract **all** fixed losses & $M_{\text{sys}}$ **before** dividing by $\alpha$ |
| Receiver Overload Check | $P_{\text{rx,max}} = P_{\text{tx,max}} - L_{\text{total}} \le P_{\text{rx,overload}}$ | $\text{dBm}$ | Critical on short links; add attenuator if $P_{\text{rx,max}} > P_{\text{rx,overload}}$ |
| Differential $\alpha$ (2 Spools) | $\alpha = \frac{P_1(\text{dBm}) - P_2(\text{dBm})}{d_2 - d_1}$ | $\text{dB/km}$ | Cancels identical launch/coupling losses |

---

## 1. Link Loss Accounting & Course Losses Table

### Theory
Passive end-to-end link design sums three loss categories in $\text{dB}$:
1. **Fiber Loss ($L_{\text{fiber}} = \alpha \cdot d$):** Intrinsic attenuation over distance $d$ ($\text{km}$).
2. **Connection Loss ($L_{\text{conn}} = N_s L_s + N_c L_c$):** $N_s$ splices and $N_c$ connectors.
3. **Other Losses ($L_{\text{other}}$):** Passive splitters, couplers, `WDM` mux/demux, or coupling losses.

**Course Reference Optical Losses Table (`optical_losses_table.pdf`):**

| Wavelength / Fiber Type | Core Diameter | Attenuation $\alpha$ ($\text{dB/km}$) | Splice $L_s$ ($\text{dB}$) | Connector $L_c$ ($\text{dB}$) | Modal `BW` ($\text{MHz}\cdot\text{km}$) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $850\text{ nm}$ `MM` | $50\ \mu\text{m}$ | $2.40$ | $0.10$ | $0.75$ | $500$ |
| $850\text{ nm}$ `MM` | $62.5/125\ \mu\text{m}$ | $3.00$ | $0.10$ | $0.75$ | $200$ |
| $1300\text{ nm}$ `MM` | $50\ \mu\text{m}$ | $0.70$ | $0.10$ | $0.75$ | $500$ |
| $1300\text{ nm}$ `MM` | $62.5/125\ \mu\text{m}$ | $0.75$ | $0.10$ | $0.75$ | $500$ |
| $1310\text{ nm}$ `SM` | $9\ \mu\text{m}$ | $0.35$ | $0.01$ | $0.75$ | `-` |
| $1550\text{ nm}$ `SM` | $9\ \mu\text{m}$ | $0.22$ | $0.01$ | $0.75$ | `-` |

### Visual Breakdown

![Course Attenuation Table and Power Retention](assets/04_s1_fiber_loss_table_comparison.webp)

### Plug-and-Play Example (`Exam Style` — `2024_11_06` Q4.2)
`SMF` $1550\text{ nm}$, $d = 5\text{ km}$, $2$ connectors, $2$ splices, $M_{\text{sys}} = 3\text{ dB}$:
1. $L_{\text{total}} = (0.22 \times 5) + (2 \times 0.01) + (2 \times 0.75) = 1.10 + 0.02 + 1.50 = 2.62\text{ dB}$.
2. With margin: $L_{\text{design,max}} = 2.62 + 3.00 = 5.62\text{ dB}$.

---

## 2. Power Budget, System Margin & Receiver Overload

### Theory
- **Power Budget ($B$):** Maximum tolerable loss between worst-case transmitter ($P_{\text{tx,min}}$) and receiver sensitivity ($P_{\text{rx,min}}$):
  $$B = P_{\text{tx,min}}(\text{dBm}) - P_{\text{rx,min}}(\text{dBm}) \quad (\text{dB})$$
- **System / Safety Margin ($M_{\text{sys}}$, typically $3\text{ dB}$):** Covers `LED`/`Laser` aging, future repair splices, connector contamination, and temperature drift.
- **Conservative $\alpha$ Rule:** Choosing a **larger** $\alpha$ in $d_{\max} = L_{\text{fiber,max}}/\alpha$ yields a **smaller**, safer maximum distance.
- **Receiver Overload Check:** On short spans with a strong transmitter ($P_{\text{tx,max}}$), verify $P_{\text{rx,max}} = P_{\text{tx,max}} - L_{\text{total}} \le P_{\text{rx,overload}}$. If exceeded, insert an optical attenuator of at least $(P_{\text{rx,max}} - P_{\text{rx,overload}})\text{ dB}$.

```mermaid
flowchart LR
    TXMIN["P_tx,min (dBm)"] -->|"- L_conn - M_sys"| BUDGET["L_fiber,max = a * d_max"]
    BUDGET --> RXMIN["P_rx >= P_rx,min (Sensitivity)"]
    TXMAX["P_tx,max (dBm)"] -->|"- L_total (short link)"| OV["P_rx,max <= P_rx,overload"]
```

### Visual Breakdown

![Power Budget Allocation and Safe Distance Window](assets/04_s2_power_budget_and_overload.webp)

### Plug-and-Play Examples (`Exam Style`)
1. **Budget from $\mu\text{W}$ (`2025_02_05` Q3.1):** $P_{\text{tx}} = 0\text{ dBm}$, $P_{\text{rx,min}} = 1\ \mu\text{W}$:
   $$1\ \mu\text{W} = 10^{-3}\text{ mW} \implies P_{\text{rx,min}} = 10\log_{10}(10^{-3}) = -30\text{ dBm} \implies B = 0 - (-30) = 30\text{ dB}$$
2. **Full Design & Overload (`SMF 1550 nm`):** $P_{\text{tx,min}} = -2\text{ dBm}$, $P_{\text{tx,max}} = +2\text{ dBm}$, $P_{\text{rx,min}} = -28\text{ dBm}$, $P_{\text{rx,overload}} = -6\text{ dBm}$, $N_s = 6$, $N_c = 2$, $M_{\text{sys}} = 3\text{ dB}$:
   - $B = -2 - (-28) = 26\text{ dB}$, $L_{\text{conn}} = 6(0.01) + 2(0.75) = 1.56\text{ dB}$.
   - $d_{\max} = \frac{26.00 - 3.00 - 1.56}{0.22} = \frac{21.44}{0.22} \approx 97.45\text{ km}$.
   - Short link check at $d = 20\text{ km}$: $L_{\text{total}} = 0.22(20) + 1.56 = 5.96\text{ dB} \implies P_{\text{rx,max}} = +2 - 5.96 = -3.96\text{ dBm} > -6\text{ dBm}$ (**Overload by $2.04\text{ dB}$** $\implies$ need $\ge 2.04\text{ dB}$ attenuator).
3. **Differential $\alpha$ (`ex04` Q4.2):** $P_1 = -20\text{ dBm}$ at $d_1 = 10\text{ km}$, $P_2 = -23\text{ dBm}$ at $d_2 = 20\text{ km}$:
   $$\alpha = \frac{-20 - (-23)}{20 - 10} = \frac{3\text{ dB}}{10\text{ km}} = 0.30\text{ dB/km}$$

---

## Common Exam Traps Checklist
1. **Units of $B$ and $M_{\text{sys}}$:** Power budget $B$ and margin $M_{\text{sys}}$ are **always in $\text{dB}$** ($\text{dBm} - \text{dBm} = \text{dB}$), never $\text{dBm}$.
2. **Order of Operations for $d_{\max}$:** Always subtract $M_{\text{sys}}$, $N_s L_s$, $N_c L_c$, and $L_{\text{other}}$ from $B$ **before** dividing by $\alpha$.
3. **Mixing $\mu\text{W}$ and $\text{dBm}$:** Convert $\mu\text{W}$ to $\text{mW}$ ($\times 10^{-3}$) and then to $\text{dBm}$ ($10\log_{10}$) before subtracting from $P_{\text{tx}}(\text{dBm})$.
4. **Source Errata:**
   - `Exam_paper_2024_11_06_Midterm_1_Team_I.md` Q4.2: Prints `3 dBm` for the safety margin. True unit is **`3 dB`**.
   - `ex04_optical_networks.pdf` Q4.2: Prints `20 dBm` instead of **`-20 dBm`** for $P_1$ (confirmed by $-23\text{ dBm}$ at $20\text{ km}$ and $\alpha = 0.30\text{ dB/km}$).
