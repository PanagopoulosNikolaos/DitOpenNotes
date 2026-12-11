# Unit 03 Summary: Optical Components, Amplifiers & WDM Networks

Fast-learning, plug-and-play reference for optical transmitters (`LED` vs `Laser`), receivers (`PIN` vs `APD`) and sensitivity scaling, couplers/splitters, optical amplifiers (`EDFA`, `SOA`, `Raman`), `OADM`/`OXC`, `CWDM` vs `DWDM` grids, and `IP/MPLS over DWDM` + `SONET` `OC-n` rates.

---

## Quick Formula & Cheat Sheet

| Quantity | Formula | Units | Key Rule / Trap |
| :--- | :--- | :--- | :--- |
| Bit Time | $T_b = \frac{1}{R}$ | $\text{s}$ ($\text{ns}$, $\text{ps}$) | $10\text{ Gbps} \implies T_b = 0.1\text{ ns} = 100\text{ ps}$ (too fast for `LED`) |
| Photodiode Responsivity | $\mathcal{R} = \frac{\eta \cdot \lambda_{\text{nm}}}{1240}$ | $\text{A/W}$ | $I_{\text{ph}} = \mathcal{R} \cdot P_{\text{in}}$ ($\eta \in (0, 1]$, $\lambda_{\text{nm}}$ in $\text{nm}$) |
| Sensitivity Scaling | $S_{R'} = S_R + 10\log_{10}\left(\frac{R'}{R}\right)$ | $\text{dBm}$ | Higher $R'$ $\implies$ **less negative** $\text{dBm}$; lower $R'$ $\implies$ **more negative** |
| Inverse Rate from $S_{R'}$ | $R' = R \cdot 10^{\frac{S_{R'} - S_R}{10}}$ | $\text{bps}$ / $\text{Gbps}$ | Keep $R, R'$ in identical units |
| Ideal $1\text{:}N$ Splitter Loss | $L_{\text{split,ideal}} = 10\log_{10}(N)$ | $\text{dB}$ | Add `excess loss` $L_{\text{ex}}$: $P_{\text{out}} = P_{\text{in}} - L_{\text{split}} - L_{\text{ex}}$ |
| Asymmetric Coupler ($k$) | $L_i = -10\log_{10}(k)$ | $\text{dB}$ | `90:10`: $0.46\text{ dB}$ ($90\%$) and $10.0\text{ dB}$ ($10\%$) |
| Optical Amplifier Output | $P_{\text{out}} = P_{\text{in}} + G_{\text{dB}}$ | $\text{dBm}$ | $G_{\text{linear}} = 10^{G_{\text{dB}}/10}$ |
| Bandwidth Conversion | $\Delta f = \frac{c}{\lambda^2}\Delta\lambda \iff \Delta\lambda = \frac{\lambda^2}{c}\Delta f$ | $\text{Hz}$ / $\text{m}$ | Convert $\lambda, \Delta\lambda$ to **meters**; $c = 3 \times 10^8\text{ m/s}$ |
| Channel Count | $N_{\text{ch}} = \left\lfloor \frac{\Delta f_{\text{total}}}{\Delta f_{\text{spacing}}} \right\rfloor$ | channels | Floor to integer |
| `SONET` `OC-n` Rate | $R_{\text{OC-}n} = n \times 51.84$ | $\text{Mbps}$ | `OC-12` $= 622.08\text{ Mbps}$ (ignore `601.344` slide typo) |

---

## 1. Optical Light Sources (`LED` vs `Laser`)

### Theory
- **`LED` (Light Emitting Diode):** Spontaneous emission $\implies$ incoherent, wide-spectrum light. Supports $< 1\text{ Gbps}$ over short `MMF` links. Emits at **$850\text{ nm}$** and **$1300/1310\text{ nm}$**.
  - **Key Exam Advantages:** Low cost, long lifetime, and **temperature insensitivity** (no thermoelectric cooling needed).
- **`Laser` (Stimulated Emission):** Optical cavity mirrors produce coherent, narrow-linewidth, tightly focused light. Required for `SMF` ($9\ \mu\text{m}$ core), $\ge 1\text{--}10+\text{ Gbps}$, and long reach ($850$, $1310$, $1550\text{ nm}$).
  - **4 `Laser` Tuning Methods:** Mechanical, acousto-optic, electro-optic, and injection-current tuning.

| Criterion | `LED` | `Laser` |
| :--- | :--- | :--- |
| Beam Nature | Incoherent, wide spectrum | Coherent, narrow linewidth, focused |
| Target Fiber | `MMF` | `SMF` and high-speed `MMF` |
| Bitrate | $< 1\text{ Gbps}$ | $\ge 1\text{--}10+\text{ Gbps}$ |
| Emission Windows | $850\text{ nm}$, $1300/1310\text{ nm}$ | $850\text{ nm}$, $1310\text{ nm}$, $1550\text{ nm}$ (`C`/`L` bands) |
| Thermal Sensitivity | Low (no cooler needed) | High (often requires cooling/stabilization) |

---

## 2. Optical Receivers & Sensitivity Scaling

### Theory
Receivers perform O/E conversion, characterized by **Responsivity** ($\mathcal{R} = I_{\text{ph}}/P_{\text{in}}$ in $\text{A/W}$) and **Response Time** (sets electrical bandwidth).
1. **`PIN` Photodiode:** No internal gain ($\le 1$ e-h pair per photon). Simple, reliable, low bias voltage, commercial $\mathcal{R} \approx 0.8\text{--}0.9\text{ A/W}$ at $1300\text{ nm}$.
2. **`APD` (Avalanche Photodiode):** Internal avalanche multiplication $M$ gives $\mathcal{R}_{\text{eff}} = M \cdot \mathcal{R}_0$ ($0.5\text{--}100\text{ A/W}$), higher sensitivity and bandwidth. **Trade-off:** High bias voltage, temperature sensitivity, lower reliability, higher cost.
3. **`IDP` (Integrated Detector/Preamplifier):** Outputs voltage directly ($\text{V/W}$).

**Sensitivity Scaling Law:** Maintaining constant energy per bit ($E_b = P_{\text{avg}}/R$) for a fixed `BER` means required power scales linearly with bitrate $R$:

$$S_{R'}(\text{dBm}) = S_R(\text{dBm}) + 10\log_{10}\left(\frac{R'}{R}\right)$$

### Visual Breakdown

![Receiver Sensitivity Scaling and Photodiode Responsivity](assets/03_s2_receiver_sensitivity_scaling.webp)

### Plug-and-Play Examples (`Exam Style`)
1. **Rate Decrease (`2025_02_05` Q3.2):** $S_R = -60\text{ dBm}$ at $R = 10\text{ Gbps}$ ($\text{BER} = 10^{-6}$). Move to $R' = 1\text{ Gbps}$:
   $$S_{R'} = -60 + 10\log_{10}\left(\frac{1}{10}\right) = -60 - 10 = -70\text{ dBm} \quad \left(10^{-7}\text{ mW} = 0.1\text{ nW}\right)$$
2. **Inverse Rate (`2024_11_06` Q2):** $S_R = -60\text{ dBm}$ at $R = 0.1\text{ Gbps}$. New $S_{R'} = -50\text{ dBm}$:
   $$R' = 0.1 \times 10^{(-50 - (-60))/10} = 0.1 \times 10^1 = 1\text{ Gbps}$$

---

## 3. Couplers, Amplifiers, `OADM` & `OXC`

### Theory
- **Passive Couplers / Splitters:** Distribute power without electrical power ($1\text{:}N$ splitters or asymmetric taps like `90:10`). Loss = $10\log_{10}(N) + L_{\text{ex}}$.
- **Optical Amplifiers (All-Optical, No `O/E/O`):** Amplify **all** wavelengths in their gain band indiscriminately:
  - **`EDFA` (Erbium-Doped Fiber Amplifier):** $\text{Er}^{3+}$ doped fiber pumped at $980\text{ nm}$ or $1480\text{ nm}$. Amplifies **`C`-band ($1530\text{--}1565\text{ nm}$)** with $20\text{--}40\text{ dB}$ gain and low noise.
  - **`SOA` (Semiconductor Optical Amplifier):** Compact, wider spectrum, but lower gain and higher `ASE` noise.
  - **`Raman` Amplifier:** Uses the transmission fiber itself via Stimulated Raman Scattering; supports distributed amplification without mid-span power.
- **`OADM` (Optical Add-Drop Multiplexer):** Wavelength-selective ($\lambda_i$). Drops local $\lambda$, adds local $\lambda$, and passes through all other $\lambda$ transparently. **Typically connected in a `ring topology`** (and linear `WDM` routes).
- **Switches & `OXC`:** `OXC` routes entire lightpaths across multiple `WDM` fibers ($\text{ms}$ scale); optical switches perform fast protection switching ($\mu\text{s}$ scale).

```mermaid
flowchart LR
    IN["WDM In (lam1, lam2, lam3)"] --> DEMUX["OADM Filter / Demux"]
    DEMUX -->|"Drop lam2"| RX["Local Rx"]
    TX["Local Tx"] -->|"Add lam2"| MUX["OADM Combiner"]
    DEMUX -->|"Pass-through lam1, lam3"| MUX
    MUX --> OUT["WDM Out to Next Ring Node"]
```

### Visual Breakdown

![Splitter Losses and 80 km SMF EDFA Power Profile](assets/03_s3_splitter_loss_and_edfa_gain.webp)

---

## 4. `WDM`, `CWDM` & `DWDM` Comparison

### Theory
`WDM` multiplexes independent channels onto one fiber at distinct wavelengths $\lambda_i$.

| Parameter | `CWDM` (`ITU-T G.694.2`) | `DWDM` (`ITU-T G.694.1`) |
| :--- | :--- | :--- |
| Channel Spacing | $20\text{ nm}$ | $\le 1.6\text{ nm}$ ($100\text{ GHz} \approx 0.8\text{ nm}$ or $50\text{ GHz} \approx 0.4\text{ nm}$) |
| Spectral Window | $1270\text{--}1610\text{ nm}$ | `C`-band ($1530\text{--}1565\text{ nm}$) & `L`-band ($1565\text{--}1625\text{ nm}$) |
| Channel Count | Up to $18$ channels | $32\text{--}160+$ channels ($\text{Tbps}$ aggregate) |
| Typical Reach | $40\text{--}80\text{ km}$ (metro / campus) | $> 80\text{--}300+\text{ km}$ (long-haul with `EDFA`) |
| `EDFA` Support | No (most $\lambda$ outside `C`-band) | Yes (full `C`/`L` amplification) |
| Cost | $\sim 30\%$ cheaper (uncooled `DFB` lasers) | Higher (cooled/stabilized lasers) |

### Visual Spectrum

![CWDM vs DWDM Spectral Grids](assets/03_s4_cwdm_vs_dwdm_spectrum.webp)

### Plug-and-Play Example (`df <-> dlambda`)
Verify `100 GHz` `DWDM` spacing around $\lambda = 1550\text{ nm}$ for $\Delta\lambda = 0.8\text{ nm}$:
$$\Delta f = \frac{3 \times 10^8}{(1550 \times 10^{-9})^2} \times (0.8 \times 10^{-9}) \approx 99.90 \times 10^9\text{ Hz} = 99.90\text{ GHz} \approx 100\text{ GHz}$$

---

## 5. Optical Backbone Evolution & `SONET` Rates

```mermaid
flowchart LR
    T4["4-Tier: IP -> ATM -> SONET -> WDM"] --> T3["3-Tier: IP+MPLS -> ATM -> WDM"]
    T3 --> T2["2-Tier: Service (IP+MPLS) -> Optical Transport (Intelligent DWDM)"]
```

- **2-Tier Architecture:**
  - **Service Layer (`IP & MPLS`):** Addressing, routing, traffic engineering, `QoS`.
  - **Optical Transport Layer (`Intelligent DWDM`):** Massive bandwidth, wavelength routing, fast optical protection ($\sim 50\text{ ms}$ vs $\text{sec}\text{--}\text{min}$ for `ATM` `PNNI`).
- **`SONET` `OC-n` Hierarchy ($R_{\text{OC-}n} = n \times 51.84\text{ Mbps}$):**
  - `OC-1` $= 51.84\text{ Mbps}$ | `OC-3` $= 155.52\text{ Mbps}$ | `OC-12` $= 622.08\text{ Mbps}$ | `OC-48` $= 2488.32\text{ Mbps}$ | `OC-192` $= 9953.28\text{ Mbps}$

---

## Common Exam Traps Checklist
1. **Sensitivity Scaling Sign:** Decreasing bitrate ($10\text{ G} \to 1\text{ G}$) makes sensitivity **more negative** ($-60 \to -70\text{ dBm}$); increasing bitrate makes it **less negative**.
2. **Amplifier vs `OADM`:** `EDFA` amplifies **all** `C`-band wavelengths indiscriminately; `OADM` selectively drops/adds $\lambda_i$ and is deployed in **ring topologies**.
3. **Units in $\Delta f = \frac{c}{\lambda^2}\Delta\lambda$:** Convert both $\lambda$ and $\Delta\lambda$ to **meters** ($\times 10^{-9}$), then divide $\text{Hz}$ by $10^9$ for $\text{GHz}$.
4. **Source Errata:**
   - `channel_bandwidth_df_dlambda.pdf`: Prints `99.89 (THz)` instead of **`99.89 GHz`** ($0.09989\text{ THz}$).
   - `optical_transmission_rates.pdf` (slide 3): Prints `OC-12 = 601.344 Mbit/s`. True value is $12 \times 51.84 =$ **`622.08 Mbps`**.
