# Unit 02 Summary: Optical Fiber Physics & Transmission Windows

Fast-learning, plug-and-play reference for optical fiber structure, Total Internal Reflection (`TIR`), `SMF` vs `MMF` categories, `dB`/`dBm` attenuation math, `ITU-T` spectral bands, modal bandwidth limits, and physical loss/dispersion mechanisms.

---

## Quick Formula & Cheat Sheet

| Quantity | Formula | Units | Key Rule / Trap |
| :--- | :--- | :--- | :--- |
| Refractive Index | $n = \frac{c}{v}$ | dimensionless | $c \approx 3 \times 10^8\text{ m/s}$; in fiber $v \approx 2 \times 10^8\text{ m/s}$ |
| Critical Angle (`TIR`) | $\theta_c = \arcsin\left(\frac{n_2}{n_1}\right)$ | deg / rad | Requires $n_1 > n_2$ and $\theta_i > \theta_c$ |
| Numerical Aperture | $\text{NA} = n_0 \sin\theta_a = \sqrt{n_1^2 - n_2^2}$ | dimensionless | Full acceptance cone is $2\theta_a$ |
| Attenuation ($\text{dB}$) | $A_{\text{dB}} = -10\log_{10}\left(\frac{P_{\text{out}}}{P_{\text{in}}}\right) = 10\log_{10}\left(\frac{P_{\text{in}}}{P_{\text{out}}}\right)$ | $\text{dB}$ | Positive convention for loss |
| Power Retention | $\eta_P = \frac{P_{\text{out}}}{P_{\text{in}}} = 10^{-A_{\text{dB}}/10}$ | dimensionless | $3\text{ dB} \approx 50\%$, $10\text{ dB} = 10\%$ |
| Absolute Power ($\text{dBm}$) | $P_{\text{dBm}} = +10\log_{10}\left(\frac{P_{\text{mW}}}{1\text{ mW}}\right)$ | $\text{dBm}$ | **Plus** sign (ignore Midterm 1 minus typo) |
| Inverse Power ($\text{dBm} \to \text{mW}$) | $P_{\text{mW}} = 10^{P_{\text{dBm}}/10}$ | $\text{mW}$ | $1\text{ mW} = 1000\ \mu\text{W}$ |
| Specific Attenuation | $\alpha = \frac{A_{\text{dB}}}{L_{\text{km}}} \implies A_{\text{dB}} = \alpha \cdot L_{\text{km}}$ | $\text{dB/km}$ | $P_{\text{out}}(\text{dBm}) = P_{\text{in}}(\text{dBm}) - A_{\text{total}}$ |
| Modal Max Rate (`MMF`) | $R_{\max}\ (\text{MB/s}) = \frac{\text{BW}\ (\text{MHz}\cdot\text{km})}{2 \cdot L\ (\text{km})}$ | **$\text{MB/s}$** | Result is in **Bytes/s**! Multiply by $8$ for $\text{Mbps}$ |
| Modal Max Length (`MMF`) | $L_{\max}\ (\text{km}) = \frac{\text{BW}\ (\text{MHz}\cdot\text{km})}{2 \cdot R\ (\text{MB/s})}$ | $\text{km}$ | Convert $R$ from $\text{Mbps}$ to $\text{MB/s}$ ($\div 8$) first |
| Rayleigh Scaling | $\alpha_R(\lambda_2) = \alpha_R(\lambda_1)\left(\frac{\lambda_1}{\lambda_2}\right)^4$ | $\text{dB/km}$ | Scales as $\lambda^{-4}$ (drops sharply at $1550\text{ nm}$) |
| Chromatic Dispersion | $\Delta t = |D| \cdot \Delta\lambda \cdot L$ | $\text{ps}$ | Standard `SMF` at $1550\text{ nm}$: $D \approx 17\text{ ps/(nm}\cdot\text{km)}$ |

---

## 1. Fiber Structure & Light Propagation

### Theory
An optical fiber is a dielectric $\text{SiO}_2$ waveguide operating in the infrared ($700\text{--}1675\text{ nm}$) with concentric protective layers:

```mermaid
flowchart LR
    A["Core (n1)"] --> B["Cladding (125 um, n2 < n1)"]
    B --> C["Primary Coating (250 um acrylic)"]
    C --> D["Secondary Buffer (Loose Tube / Tight Buffer / Ribbon)"]
    D --> E["Strength Member (Steel / Aramid Kevlar) & Jacket (PE / PVC / LSZH / PU)"]
```

- **Cable Selection Rule:**
  - **Indoor / Rack (`patch cords`):** `Tight buffer` + non-metallic aramid yarn (Kevlar) + flame-retardant `LSZH` jacket.
  - **Outdoor / Direct Burial:** `Loose tube` filled with thixotropic gel (moisture block) + central strength member + `PE` jacket + corrugated steel tape armor (rodent/crush protection).
- **Total Internal Reflection (`TIR`):** Light stays trapped in the core ($n_1$) when hitting the cladding ($n_2 < n_1$) at an incidence angle $\theta_i > \theta_c = \arcsin(n_2/n_1)$ (measured from the normal). Rays with $\theta_i < \theta_c$ refract into the cladding and are lost.

### Visual Breakdown

![TIR and Core Refractive Index Profiles](assets/02_s1_tir_and_fiber_profiles.webp)

---

## 2. Fiber Categories (`SMF` vs `MMF`)

### Theory
- **Single-Mode Fiber (`SMF`, $9/125\ \mu\text{m}$):** Narrow core ($8\text{--}10\ \mu\text{m}$) supports **1 mode**. Zero modal dispersion, lowest attenuation, reaches $10\text{--}80+\text{ km}$ with `Laser` sources.
  - **Dispersion-Shifted `SMF` ($4\text{--}8/125\ \mu\text{m}$):** Shifts zero chromatic dispersion from $1310\text{ nm}$ to $1550\text{ nm}$ (where attenuation is minimum).
- **Multimode Fiber (`MMF`, $50/125$ or $62.5/125\ \mu\text{m}$):** Wide core supports hundreds of modes. Easy alignment, cheap `LED`/`VCSEL` transceivers; used in `LAN` and short data-center links.
  - **Step-Index vs Graded-Index:** In `step-index`, $n_1$ is constant, so outer rays travel farther at the same speed (severe pulse spreading). In `graded-index` (`50/125`, `62.5/125`), $n(r)$ decreases parabolically toward the cladding, speeding up outer rays ($v = c/n(r)$) to equalize arrival times.
  - **`50/125` vs `62.5/125`:** Narrower $50\ \mu\text{m}$ core supports fewer modes $\implies 2.5\times$ higher modal bandwidth ($500$ vs $200\text{ MHz}\cdot\text{km}$ at $850\text{ nm}$) and lower loss.

| Criterion | `SMF` ($9/125\ \mu\text{m}$) | `DS-SMF` ($4\text{--}8/125\ \mu\text{m}$) | `MMF` ($50/125\ \mu\text{m}$) | `MMF` ($62.5/125\ \mu\text{m}$) |
| :--- | :--- | :--- | :--- | :--- |
| Modes | 1 (fundamental) | 1 (fundamental) | Many (`graded-index`) | Many+ (`graded-index`) |
| Light Source | `Laser` | `Laser` | `LED` or `VCSEL` | `LED` |
| Attenuation (course table) | $0.35$ ($1310$), $0.22$ ($1550$) $\text{dB/km}$ | Low at $1550\text{ nm}$ | $2.40$ ($850$), $0.70$ ($1300$) $\text{dB/km}$ | $3.00$ ($850$), $0.75$ ($1300$) $\text{dB/km}$ |
| Modal `BW` ($850\text{ nm}$) | N/A | N/A | $500\text{ MHz}\cdot\text{km}$ | $200\text{ MHz}\cdot\text{km}$ |
| Typical Reach | $> 10\text{--}80+\text{ km}$ | Long-haul | $\le 550\text{ m}$ ($1\text{GbE}$ $850\text{ nm}$) | $\le 275\text{ m}$ ($1\text{GbE}$ $850\text{ nm}$) |

---

## 3. Attenuation & Decibel Mathematics

### Theory & Unit Hygiene
- **$\text{dB}$ is relative** (gain/loss ratio); **$\text{dBm}$ is absolute** (referenced to $1\text{ mW}$).
- **Golden Arithmetic:**
  - $P_{\text{out}}(\text{dBm}) = P_{\text{in}}(\text{dBm}) - A_{\text{total}}(\text{dB})$
  - $P_{\text{tx}}(\text{dBm}) - P_{\text{rx}}(\text{dBm}) = A_{\text{total}}(\text{dB})$
  - **Never** add $\text{dBm} + \text{dBm}$ (add linear $\text{mW} + \text{mW}$ instead).
- **Negative $\text{dBm}$** simply means power $< 1\text{ mW}$ (e.g., $-30\text{ dBm} = 1\ \mu\text{W}$), never negative physical energy.

### Visual Reference

![Exponential Attenuation and dBm Ladder](assets/02_s3_db_dbm_attenuation.webp)

---

## 4. Optical Emission Windows & `ITU-T` Bands

### Theory
Silica fibers exhibit three classic low-loss windows and seven standardized `ITU-T` bands:
1. **1st Window ($\approx 850\text{ nm}$):** Early `MMF` + `LED`/`VCSEL` (`GaAs`), highest loss ($\sim 2.4\text{--}3.0\text{ dB/km}$).
2. **2nd Window ($\approx 1310\text{ nm}$):** Low loss ($\sim 0.35\text{ dB/km}$ `SMF`) and **near-zero chromatic dispersion** in standard `SMF`.
3. **3rd Window ($\approx 1550\text{ nm}$):** **Absolute minimum loss** ($\sim 0.22\text{ dB/km}$ `SMF`) and matches `EDFA` gain (`C`-band) for long-haul and `DWDM`.

| `ITU-T` Band | Name | Range ($\text{nm}$) | Key Role |
| :--- | :--- | :--- | :--- |
| `850 Band` | First window | $810\text{--}890$ | Short `MMF` `LAN` links |
| `O band` | Original | $1260\text{--}1360$ | Includes $1310\text{ nm}$ (zero chromatic dispersion in `SMF`) |
| `E band` | Extended | $1360\text{--}1460$ | Contains $\text{OH}^-$ **water peak** at $1383\text{ nm}$ (eliminated in `G.652.D`) |
| `S band` | Short | $1460\text{--}1530$ | `CWDM` / `FTTH` (`1490 nm` `GPON` downstream) |
| `C band` | Conventional | $1530\text{--}1565$ | Minimum loss ($\approx 1550\text{ nm}$) & primary `EDFA` window |
| `L band` | Long | $1565\text{--}1625$ | `DWDM` capacity expansion (`L`-band `EDFA`) |
| `U band` | Ultralong | $1625\text{--}1675$ | Out-of-band `OTDR` network monitoring |

### Visual Spectrum

![ITU-T Bands and Rayleigh Attenuation Spectrum](assets/02_s4_itu_bands_rayleigh_attenuation.webp)

---

## 5. Modal Bandwidth & Bitrate Limits (`MMF`)

### Theory
In `MMF`, modal + material dispersion limits the maximum modulation rate inversely with distance $L$:

$$R_{\max}\ (\text{MB/s}) = \frac{\text{BW}\ (\text{MHz}\cdot\text{km})}{2 \cdot L\ (\text{km})} \iff L_{\max}\ (\text{km}) = \frac{\text{BW}}{2 \cdot R\ (\text{MB/s})}$$

For real link design, the maximum reach is the stricter of bandwidth and power-budget limits:

$$L_{\text{link,max}} = \min\left(L_{\text{BW}},\ L_{\text{atten}}\right)$$

### Visual Trade-off

![Modal Bandwidth Limit for MMF](assets/02_s5_modal_bandwidth_limits.webp)

### Plug-and-Play Example (`Exam Style`)
Target $R = 1\text{ Gbps}$ at $850\text{ nm}$:
1. Convert rate to $\text{MB/s}$: $1000\text{ Mbps} \div 8 = 125\text{ MB/s}$.
2. `MMF 62.5/125` ($\text{BW} = 200$): $L_{\max} = \frac{200}{2 \times 125} = 0.8\text{ km}$ ($800\text{ m}$).
3. `MMF 50/125` ($\text{BW} = 500$): $L_{\max} = \frac{500}{2 \times 125} = 2.0\text{ km}$ ($2.5\times$ reach).

---

## 6. Losses & Dispersion Mechanisms

```mermaid
flowchart TD
    A["Signal Degradation in Fiber"] --> B["Attenuation (Power Loss)"]
    A --> C["Dispersion (Pulse Broadening)"]
    B --> B1["Absorption: Intrinsic SiO2 + Extrinsic OH- (1383 nm)"]
    B --> B2["Rayleigh Scattering (~ lam^-4, microscopic density fluctuations)"]
    B --> B3["Macrobending (tight cable bends; worse at 1550 nm)"]
    B --> B4["Microbending (lateral crush / core axis micro-deformations)"]
    C --> C1["Modal Dispersion (MMF only; zero in SMF)"]
    C --> C2["Chromatic Dispersion (MMF & SMF = Material + Waveguide)"]
```

- **Why `Macrobending` hits $1550\text{ nm}$ harder than $1310\text{ nm}$:** At $1550\text{ nm}$ the mode field diameter is larger and light is less tightly confined in the core, so it leaks into the cladding more easily on sharp bends.
- **Why `Laser` beats `LED` on `SMF`:** Chromatic pulse spreading $\Delta t = |D| \cdot \Delta\lambda \cdot L$ is proportional to source spectral width $\Delta\lambda$ ($\sim 0.5\text{ nm}$ for `Laser` vs $\sim 40\text{ nm}$ for `LED`, an $80\times$ penalty).

---

## Common Exam Traps Checklist
1. **`MB/s` vs `Mbps` in $R_{\max} = \text{BW}/(2L)$:** The formula outputs **$\text{MB/s}$**. Forgetting to divide $\text{Mbps}$ by $8$ underestimates $L_{\max}$ by $8\times$!
2. **`dB` vs `dBm`:** $\text{dBm} - \text{dBm} = \text{dB}$ (relative loss), never $\text{dBm}$.
3. **Midterm 1 (`2024_11_06`) Formula Sheet Typo:** Prints a minus sign in $\text{dBm} = -10\log(P/1\text{ mW})$. The true definition has a **plus** sign ($+10\log_{10}(P_{\text{mW}})$).
4. **Exam `2024_06_null` Q4.2 Note:** Contains a flawed statement ($P_{\text{out}} > P_{\text{in}}$) and wrong $\log_{10}(0.5) = -0.48$ (true value is $-0.3010$).
