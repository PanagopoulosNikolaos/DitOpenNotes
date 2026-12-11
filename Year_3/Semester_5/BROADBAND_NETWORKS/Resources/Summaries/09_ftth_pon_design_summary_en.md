# Unit 09 Summary: `FTTH` Passive Optical Networks (`PON`) Design (`Project 2`)

Fast-learning, plug-and-play reference for `FTTH` `PON` architecture (`OLT`–`ODN`–`ONU`/`ONT`, `TDM` vs `TDMA`/`DBA`), traffic demand & concurrency sensitivity (`Take-up` vs `Concurrency`, `OSR`), `GPON` / `XGS-PON` & `OLT` port/line-card dimensioning, and bidirectional optical power budget (`B+`/`C+`, `N1`/`N2`, `WDM1r`, `Margin`, `L_max`, `Overload`).

---

## Quick Formula & Cheat Sheet

| Quantity | Formula | Units | Key Rule / Trap |
| :--- | :--- | :--- | :--- |
| `TDMA` Upstream Efficiency | $\eta_{\text{TDMA}} = \frac{T_{\text{frame}} - K \cdot T_{\text{oh}}}{T_{\text{frame}}}$ | dimensionless | `GPON` $T_{\text{frame}} = 125\ \mu\text{s}$; burst coalescing reduces $K$ and raises $C_{\text{net,US}}$ |
| Peak Aggregate Demand | $D_{\text{peak}} = N_{\text{sub}} \cdot p \cdot R_{\text{target}}$ | $\text{Mbps}$ | Divide by **$1000$** for $\text{Gbps}$, then by **$8$** for $\text{GB/s}$; $p$ applies to $N_{\text{sub}}$, NOT `homes passed` |
| Oversubscription Ratio | $\text{OSR} = \frac{N_{\text{sub}} \cdot R_{\text{target}}}{C_{\text{avail}}}$ | ratio (`X:1`) | Total nominal subscriber sum divided by available uplink/branch capacity |
| Required `OLT` `PON` Ports | $N_{\text{ports}} = \left\lceil \frac{N_{\text{sub}}}{S} \right\rceil$ | ports (int) | Always round **up** (`ceil`); add spare margin (e.g., $+10\%$) before dividing by ports/card |
| Branch Load (`DS` / `US`) | $D_{\text{branch}} \approx S \cdot p \cdot R_{\text{target}}$ | $\text{Mbps}$ | Must verify **both** $D_{\text{branch,DS}} \le C_{\text{usable,DS}}$ and $D_{\text{branch,US}} \le C_{\text{usable,US}}$ |
| Ideal Splitter Loss | $L_{\text{split,ideal}} = 10\log_{10}(S)$ | $\text{dB}$ | `1:16` $= 12.04\text{ dB}$, `1:32` $= 15.05\text{ dB}$, `1:64` $= 18.06\text{ dB}$ (+$1.5\text{--}2.5\text{ dB}$ excess loss) |
| `ODN` Path Loss | $L_{\text{path}} = \alpha L + L_{\text{split}} + L_{\text{conn}} + L_{\text{splice}} + L_{\text{other}}$ | $\text{dB}$ | Do **not** include $M_{\text{req}}$ inside $L_{\text{path}}$ (avoids double-counting margin) |
| Link Margin & `Overload` | $\text{Margin} = (P_{\text{tx,min}} - P_{\text{rx,min}}) - L_{\text{path}} \ge M_{\text{req}}$ | $\text{dB}$ | Also check $P_{\text{rx,max}} = P_{\text{tx,max}} - L_{\text{path,min}} \le P_{\text{rx,overload}}$ for short $L$ |
| Linear Power from $\text{dBm}$ | $P_{\text{mW}} = 10^{P_{\text{dBm}}/10}$ | $\text{mW}$ | Multiply by $1000$ for $\mu\text{W}$; subtracting $\text{dBm} - \text{dBm}$ yields $\text{dB}$ |

---

## 1. Access Architecture & `FTTH` Components

### Theory
`FTTH` (`Fiber to the Home`) extends optical fiber all the way to the subscriber premises using a **Point-to-Multipoint (`P2MP`)** Passive Optical Network (`PON`)—one feeder fiber serves $S$ subscribers via unpowered field splitters:

1. **`OLT` (`Optical Line Terminal`):** Active provider node at the Central Office (`CO`); each `PON` port drives an entire subscriber branch.
2. **`ODN` (`Optical Distribution Network`):** Passive outside plant—feeder & distribution fibers, splices, connectors, and passive optical splitters (`1:32`, `1:64`, centralized or cascaded).
3. **`ONU` / `ONT` (`Optical Network Unit` / `Terminal`):** Active subscriber-side node converting optical signals to `Ethernet` / `Wi-Fi` / voice (`ONT` when terminating inside the home).

```mermaid
flowchart LR
    OLT["OLT (Central Office)"] -->|"Feeder Fiber (TDM DS / TDMA US)"| SPL["Passive Splitter (1:32 or 1:64)"]
    SPL -->|"Dist. Fiber 1"| ONT1["ONT 1 (Slot 1)"]
    SPL -->|"Dist. Fiber 2"| ONT2["ONT 2 (Slot 2)"]
    SPL -->|"Dist. Fiber S"| ONTS["ONT S (Slot S)"]
```

| Feature | `Downstream` (`OLT -> ONU`) | `Upstream` (`ONU -> OLT`) |
| :--- | :--- | :--- |
| Access Technique | **`TDM`** broadcast (single continuous signal) | **`TDMA`** burst mode (scheduled time slots) |
| Operation | All `ONU`s receive the broadcast and filter by `Port-ID` / `Alloc-ID` + encryption | Each `ONU` transmits only in its assigned slot to prevent optical collisions |
| Control | Logical framing (`GTC`/`GEM`) | **`DBA`** (`Dynamic Bandwidth Allocation`) at `OLT` using `ONU` buffer reports |

- **Equal-Share Active Rate & `TDMA` Efficiency:** For $N_{\text{active}}$ simultaneously active `ONU`s sharing net rate $C_{\text{net}}$, $R_{\text{avg,ONU}} = C_{\text{net}} / N_{\text{active}}$. In `upstream`, $K$ bursts per frame $T_{\text{frame}}$ with per-burst overhead $T_{\text{oh}}$ (`guard time + preamble + delimiter`) give:
  $$C_{\text{net,US}} = C_{\text{line,US}} \cdot \frac{T_{\text{frame}} - K \cdot T_{\text{oh}}}{T_{\text{frame}}}$$
- **Centralized vs Cascaded `ODN`:** Both consume $1$ `OLT` port for the same total split $1\text{:}S$, but cascading (`1:4` near neighborhood + `1:8` at blocks) slashes total `fiber-km` dramatically.

### Visual Breakdown

![GPON Upstream TDMA Efficiency and Centralized vs Cascaded ODN Fiber Length](assets/09_s1_tdma_upstream_efficiency.webp)

### Plug-and-Play Examples (`Unit 09.1`)
1. **Equal-Share `GPON` (`1:32`, $N_{\text{active}} = 16$):** $R_{\text{avg,DS}} = 2488 / 16 = 155.50\text{ Mbps}$; $R_{\text{avg,US}} = 1244 / 16 = 77.75\text{ Mbps}$.
2. **Centralized vs Cascaded (`32` homes at $3\text{ km}$):** Centralized `1:32` at `OLT` $= 32 \times 3 = 96\text{ fiber-km}$. Cascaded `1:4` ($2\text{ km}$ feeder) + $4 \times$`1:8` ($1\text{ km}$ drops) $= 2 + 32 = 34\text{ fiber-km}$ (**$64.6\%$ fiber reduction**, still $1$ `OLT` port).
3. **`TDMA` Overhead ($T_{\text{frame}} = 125\ \mu\text{s}$, $T_{\text{oh}} = 1.5\ \mu\text{s}$, $K = 32$):** $T_{\text{oh,total}} = 32 \times 1.5 = 48\ \mu\text{s}$ ($38.40\%$ loss) $\implies \eta_{\text{TDMA}} = 61.60\% \implies C_{\text{net,US}} = 1244 \times 0.616 = 766.30\text{ Mbps}$. Burst coalescing (smaller $K$) recovers efficiency at the cost of slightly higher queuing delay.

---

## 2. Traffic Demand & Concurrency Sensitivity

### Theory
Dimensioning converts per-user targets into aggregate busy-hour demand via **statistical multiplexing** (subscribers do not peak simultaneously, enabling **oversubscription**):
- **`Take-up` (Penetration):** Fraction of `homes passed` that become paying subscribers ($N_{\text{sub}}$).
- **`Concurrency` ($p$):** Deterministic planning fraction of **actual subscribers** $N_{\text{sub}}$ active during the busy hour at rate $R_{\text{target}}$.
$$N_{\text{active}} = N_{\text{sub}} \cdot p, \qquad D_{\text{peak}}(\text{Gbps}) = \frac{N_{\text{sub}} \cdot p \cdot R_{\text{target}}(\text{Mbps})}{1000}, \qquad \text{OSR} = \frac{N_{\text{sub}} \cdot R_{\text{target}}}{C_{\text{avail}}}$$

| Concurrency $p$ | Active Households $N_{\text{active}}$ ($N_{\text{sub}}=3000$) | Peak Demand $D_{\text{peak}}$ ($R_{\text{target}}=100\text{ Mbps}$) | Equivalent Byte Rate |
| :--- | :--- | :--- | :--- |
| $10\%$ ($0.10$) | $300$ | $30\text{ Gbps}$ | $3.75\text{ GB/s}$ |
| $20\%$ ($0.20$) | $600$ | $60\text{ Gbps}$ | $7.50\text{ GB/s}$ |
| $30\%$ ($0.30$) | $900$ | $90\text{ Gbps}$ | $11.25\text{ GB/s}$ |
| $40\%$ ($0.40$) | $1200$ | $120\text{ Gbps}$ | $15.00\text{ GB/s}$ |

### Visual Breakdown

![Traffic Demand and Concurrency Sensitivity Sweep for Project 2](assets/09_s2_concurrency_demand_sweep.webp)

### Plug-and-Play Examples (`Unit 09.2` — `Project 2` Style)
1. **Unit Chain ($p=20\%$, $N_{\text{sub}}=3000$, $R=100\text{ Mbps}$):** $N_{\text{active}} = 600 \implies D_{\text{peak}} = 60{,}000\text{ Mbps} = 60.0\text{ Gbps} = 60/8 = 7.50\text{ GB/s}$.
2. **`Take-up` vs `Concurrency` Trap:** $5000$ `homes passed`, $60\%$ `take-up`, $p=25\%$, $R=150\text{ Mbps} \implies N_{\text{sub}} = 5000 \times 0.60 = 3000 \implies N_{\text{active}} = 3000 \times 0.25 = 750 \implies D_{\text{peak}} = 112.50\text{ Gbps}$ (never multiply $5000 \times 0.25$ directly!).
3. **Inverse $p_{\max}$ & Uplink Scaling:** $N_{\text{sub}}=4000$, $R=100\text{ Mbps}$, $80\text{ Gbps}$ uplink with $\eta=85\%$ usable ($C_{\text{usable}} = 68.0\text{ Gbps}$):
   $$p_{\max} = \frac{68{,}000}{4000 \times 100} = 17.00\%$$
   At $p=25\%$, demand is $100.0\text{ Gbps}$ (deficit $32.0\text{ Gbps}$) $\implies 1$ extra $40\text{ Gbps}$ link ($34.0\text{ Gbps}$ usable) suffices.
4. **Dual-Tier Plan:** $70\%$ at $100\text{ Mbps}$ + $30\%$ at $300\text{ Mbps} \implies R_{\text{avg}} = 0.7(100) + 0.3(300) = 160\text{ Mbps} \implies D_{\text{peak}}(3000, p=0.2) = 96.0\text{ Gbps}$.

---

## 3. `PON` / `OLT` Dimensioning

### Theory
Dimensioning requires **two independent checks**: (1) physical `OLT` port count $N_{\text{ports}} = \lceil N_{\text{sub}} / S \rceil$, and (2) per-branch capacity feasibility $D_{\text{branch}} \approx S \cdot p \cdot R_{\text{target}} \le C_{\text{usable}}$ checked **separately** for `DS` and `US`.

| Parameter | `GPON` (`ITU-T G.984`) | `XGS-PON` (`ITU-T G.9807.1`) |
| :--- | :--- | :--- |
| Nominal `Downstream` | **$2.488\text{ Gbps}$** ($2488\text{ Mbps}$) | **$10\text{ Gbps}$** ($9.953\text{ Gbps}$ line) |
| Nominal `Upstream` | **$1.244\text{ Gbps}$** ($1244\text{ Mbps}$) | **$10\text{ Gbps}$** ($9.953\text{ Gbps}$ line) |
| Symmetry | Asymmetric ($2:1$) | Symmetric ($1:1$) |
| Typical Role | Residential access, moderate $p$ | High $p$, enterprise, `5G` backhaul |

### Visual Breakdown

![GPON Branch Load vs Concurrency and OLT Port / Line Card Counts](assets/09_s3_pon_branch_capacity_limits.webp)

### Plug-and-Play Examples (`Unit 09.3` — `Project 2` Style)
1. **`OLT` Ports & Line Cards ($N_{\text{sub}}=3000$, $10\%$ spare, $16$ ports/card):**
   - `1:32`: $N_{\text{base}} = \lceil 3000/32 \rceil = 94$ ports ($8$ spare slots out of $3008$) $\xrightarrow{+10\%} \lceil 94 \times 1.10 \rceil = 104$ ports $\implies \lceil 104/16 \rceil = 7$ line cards.
   - `1:64`: $N_{\text{base}} = \lceil 3000/64 \rceil = 47$ ports ($8$ spare slots out of $3008$) $\xrightarrow{+10\%} \lceil 47 \times 1.10 \rceil = 52$ ports $\implies \lceil 52/16 \rceil = 4$ line cards.
2. **Upstream Bottleneck Trap (`1:64`, $\eta_{\text{PON}} = 85\%$):** $C_{\text{usable,DS}} = 2114.8\text{ Mbps}$, $C_{\text{usable,US}} = 1057.4\text{ Mbps}$. With $R_{\text{DS}}=100$, $R_{\text{US}}=60\text{ Mbps}$:
   $$p_{\max,\text{DS},64} = \frac{2114.8}{64 \times 100} = 33.04\%, \qquad p_{\max,\text{US},64} = \frac{1057.4}{64 \times 60} = 27.54\%$$
   At $p = 30\%$, `DS` passes ($1920 < 2114.8$) while **`US` saturates** ($1152 > 1057.4\text{ Mbps}$)!
3. **Technology Selection at $p = 35\%$ ($C_{\text{usable,GPON}} = 2.10\text{ Gbps}$, `XGS-PON` $= 8.50\text{ Gbps}$):** `1:32` gives $1.12\text{ Gbps}$ (`GPON` OK); `1:64` gives $2.24\text{ Gbps} > 2.10\text{ Gbps}$ (must upgrade to **`XGS-PON`** or reduce split to `1:32`).

---

## 4. `FTTH` Optical Power Budget

### Theory
A capacity-valid branch still fails if optical power falls outside the receiver's dynamic range—requiring **bidirectional** (`DS` + `US`) checks for both **sensitivity** (worst-case longest link) and **overload** (best-case shortest link):

| Standard | `DS` / `US` Wavelengths | Optical Classes & Max `ODN` Budget | Notes |
| :--- | :--- | :--- | :--- |
| `GPON` (`G.984.2`) | $1490\text{ nm}$ / $1310\text{ nm}$ | **`B+` ($28\text{ dB}$)**, **`C+` ($32\text{ dB}$)** | $1310\text{ nm}$ US has higher fiber loss ($\sim 0.35\text{ dB/km}$ vs $0.25\text{ dB/km}$) |
| `XGS-PON` (`G.9807.1`) | $1577\text{ nm}$ / $1270\text{ nm}$ | `N1` ($29\text{ dB}$), `N2` ($31\text{ dB}$), `E1` ($33\text{ dB}$), `E2` ($35\text{ dB}$) | Coexistence with `GPON` adds `WDM1r` filter ($\sim 1.0\text{--}1.5\text{ dB}$) |

- **Splitter Loss:** Ideal $L_{\text{split,ideal}} = 10\log_{10}(S)$ (`1:16` $\to 12.04\text{ dB}$ / $6.25\%$, `1:32` $\to 15.05\text{ dB}$ / $3.125\%$, `1:64` $\to 18.06\text{ dB}$ / $1.5625\%$). Real splitters add $1.5\text{--}2.5\text{ dB}$ excess loss ($\sim 17.0\text{ dB}$ for `1:32`, $\sim 20.5\text{ dB}$ for `1:64`).
- **Budget Equations:**
  $$L_{\text{path}} = \alpha L + L_{\text{split}} + L_{\text{conn}} + L_{\text{splice}} + L_{\text{other}}, \qquad B_{\text{avail}} = P_{\text{tx,min}} - P_{\text{rx,min}}$$
  $$\text{Margin} = B_{\text{avail}} - L_{\text{path}} \ge M_{\text{req}}\ (\text{typ. } 3\text{ dB}), \qquad P_{\text{rx,max}} = P_{\text{tx,max}} - L_{\text{path,min}} \le P_{\text{rx,overload}}$$

### Visual Breakdown

![GPON 1:64 Reach Limit (B+ vs C+) and XGS-PON + WDM1r Coexistence Budget](assets/09_s4_optical_power_budget_and_reach.webp)

### Plug-and-Play Examples (`Unit 09.4`)
1. **Path Loss, Margin & $\mu\text{W}$ ($L=10\text{ km}$, $\alpha=0.35$, `conn+splice`=2.0, $B_{\text{avail}}=28\text{ dB}$, $P_{\text{tx}}=+3\text{ dBm}$, $M_{\text{req}}=3\text{ dB}$):**
   - `1:32` ($17.0\text{ dB}$): $L_{\text{path}} = 3.5 + 17.0 + 2.0 = 22.5\text{ dB} \implies \text{Margin} = 5.5\text{ dB}$ (OK). $P_{\text{rx}} = +3 - 22.5 = -19.5\text{ dBm} = 1000 \times 10^{-1.95} = 11.22\ \mu\text{W}$.
   - `1:64` ($20.5\text{ dB}$): $L_{\text{path}} = 26.0\text{ dB} \implies \text{Margin} = 2.0\text{ dB} < 3.0\text{ dB}$ (**FAIL**). $P_{\text{rx}} = -23.0\text{ dBm} = 5.012\ \mu\text{W}$.
2. **Max Reach $L_{\max}$ (`1:64`, $4$ conn $\times 0.5\text{ dB}$, $6$ splices $\times 0.05\text{ dB}$, $M_{\text{req}}=3\text{ dB}$, $\alpha_{1310}=0.35$):**
   $$L_{\text{fixed}} = 20.5 + 2.30 + 3.0 = 25.80\text{ dB} \implies L_{\max,\text{B+}} = \frac{28.0 - 25.80}{0.35} = 6.29\text{ km}, \quad L_{\max,\text{C+}} = \frac{32.0 - 25.80}{0.35} = 17.71\text{ km}$$
3. **Near-Subscriber Overload ($L=0.2\text{ km}$, $\alpha=0.25$, $L_{\text{conn}}=1.0$, $P_{\text{rx,overload}}=-8.0\text{ dBm}$):**
   - `Class C+` (`1:16`, $L_{\text{split,min}}=12.5\text{ dB}$, $P_{\text{tx,max}}=+7\text{ dBm}$): $L_{\text{path,min}} = 13.55\text{ dB} \implies P_{\text{rx,max}} = +7 - 13.55 = -6.55\text{ dBm} > -8.0\text{ dBm}$ (**Overload** by $1.45\text{ dB}$, $0.221\text{ mW} > 0.159\text{ mW}$) $\implies$ insert $\ge 2\text{ dB}$ optical attenuator.
4. **`XGS-PON` + `WDM1r` Coexistence (`1:64`, $L=8\text{ km}$, $L_{\text{WDM1r}}=1.5\text{ dB}$, $M_{\text{req}}=3\text{ dB}$):**
   - `DS` ($1577\text{ nm}$, $\alpha=0.22$): $B_{\text{req,DS}} = 1.76 + 20.5 + 2.0 + 1.5 + 3.0 = 28.76\text{ dB}$ (`N1` $29\text{ dB}$ OK).
   - `US` ($1270\text{ nm}$, $\alpha=0.40$): $B_{\text{req,US}} = 3.20 + 20.5 + 2.0 + 1.5 + 3.0 = 30.20\text{ dB}$ (`N1` fails!) $\implies$ must select **Class `N2` ($31\text{ dB}$)**.

---

## Exam Checklist & Common Traps

- **Do Not Double-Count Margin:** Compute $L_{\text{path}}$ *without* $M_{\text{req}}$, then verify $B_{\text{avail}} - L_{\text{path}} \ge M_{\text{req}}$.
- **Check `Upstream` First for Bottlenecks:** `GPON` `US` has half the bit rate ($1.244\text{ Gbps}$) and higher fiber attenuation ($1310\text{ nm}$: $0.35\text{ dB/km}$ vs $1490\text{ nm}$: $0.25\text{ dB/km}$); in `XGS-PON`, $1270\text{ nm}$ `US` is even lossier ($\sim 0.40\text{ dB/km}$).
- **`Take-up` vs `Concurrency`:** Always apply $p$ to active subscribers $N_{\text{sub}}$, never to raw `homes passed`.
- **`dBm` vs `dB`:** $\text{dBm} - \text{dBm} = \text{dB}$ (loss/gain); $\text{dBm} - \text{dB} = \text{dBm}$ (absolute power). Convert via $P_{\text{mW}} = 10^{P_{\text{dBm}}/10}$.
- **Verification Script:** Numerical checks in [09_ftth_pon_verification.py](../Scripts/09_ftth_pon_verification.py).
