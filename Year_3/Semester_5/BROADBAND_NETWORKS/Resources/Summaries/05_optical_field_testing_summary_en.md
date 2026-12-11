# Unit 05 Summary: Optical Field Testing, Splicing & Fault Diagnostics

Fast-learning, plug-and-play reference for optical cable types and selection parameters, connector profiles (`ST`, `SC`, `LC`, `MU`, `FC`, `MT-RJ`) and ferrule polishing (`UPC` vs `APC`), fusion vs mechanical splicing, `OTDR` operation (Rayleigh backscatter, `IOR`, dead zone, two-point resolution, bidirectional `gainer` correction), `VFL`, and `Optical Power Meter` reference measurements.

---

## Quick Formula & Cheat Sheet

| Quantity | Formula | Units | Key Rule / Trap |
| :--- | :--- | :--- | :--- |
| Cladding Thickness & Core Area | $t_{\text{clad}} = \frac{d_{\text{clad}} - d_{\text{core}}}{2},\ A_{\text{core}} = \pi\left(\frac{d_{\text{core}}}{2}\right)^2$ | $\mu\text{m},\ \mu\text{m}^2$ | In `50/125`, $50\ \mu\text{m}$ is **core** (inner), $125\ \mu\text{m}$ is **cladding** (outer) |
| Optical Return Loss (`RL`) | $\text{RL} = -10\log_{10}\left(\frac{P_{\text{refl}}}{P_{\text{in}}}\right) > 0$ | $\text{dB}$ | Higher $\text{RL}$ = less reflection (`UPC` $50\text{--}55\text{ dB}$, `APC` $60\text{--}65\text{ dB}$) |
| Reflected Linear Power | $P_{\text{refl}} = P_{\text{in}} \cdot 10^{-\text{RL}/10}$ | $\text{mW}$ ($\times 10^6 \to \text{nW}$) | $15\text{ dB}$ higher $\text{RL}$ cuts reflection by $31.62\times$ |
| Max Splices in Margin | $N_{s,\max} = \left\lfloor \frac{M_{\text{avail}}}{L_s} \right\rfloor$ | count | Fusion: $0.1\text{--}0.15\text{ dB}$ (to $0.01\text{ dB}$ SMF); Mech: $\sim 0.2\text{ dB}$ |
| `OTDR` Distance Mapping | $d = \frac{c \cdot t}{2 \cdot \text{IOR}}$ | $\text{m}$ | Never omit factor **$2$** (round-trip); $\text{IOR} \approx 1.468$ |
| `OTDR` `IOR` Error | $d_{\text{meas}} = d_{\text{true}}\frac{\text{IOR}_{\text{true}}}{\text{IOR}_{\text{set}}},\ \Delta d = d_{\text{true}}\left|1 - \frac{\text{IOR}_{\text{true}}}{\text{IOR}_{\text{set}}}\right|$ | $\text{m}$ | Wrong `IOR` shifts fault location by $>100\text{ m}$ on long links |
| Two-Point Resolution | $\Delta d_{\min} = \frac{c \cdot \tau}{2 \cdot \text{IOR}}$ | $\text{m}$ | Shorter pulse width $\tau \implies$ finer resolution |
| Bidirectional `Gainer` Loss | $L_{\text{true}} = \frac{L_{A \to B} + L_{B \to A}}{2}$ | $\text{dB}$ | Apparent `Power Increase` enters with a **negative** sign ($L_{A \to B} < 0$) |
| Power Meter Insertion Loss | $\text{IL} = P_{\text{ref}}(\text{dBm}) - P_{\text{meas}}(\text{dBm})$ | $\text{dB}$ | 2-step reference method; $\text{dBm} - \text{dBm} = \text{dB}$ |
| Linear Power & Retention | $P(\text{mW}) = 10^{P(\text{dBm})/10},\ \eta_P = 10^{-\text{IL}/10}$ | $\text{mW}$, ratio | $0\text{ dBm} = 1\text{ mW}$, $-30\text{ dBm} = 1\ \mu\text{W}$, $-50\text{ dBm} = 10\text{ nW}$ |

---

## 1. Optical Cable Types & Selection Parameters

### Theory
Optical cables protect fragile silica fibers from tension, moisture, crushing, temperature swings, and rodents. Never bend a cable below its **minimum bend radius** (causes macrobending loss or fiber fracture).

| Cable Type | Environment | Secondary Buffer | Primary Protection |
| :--- | :--- | :--- | :--- |
| `Indoor` / `Distribution` | Building interiors, risers | `Tight buffer` | Fire-retardant halogen-free (`LSZH`) or `PVC`, flexibility |
| `Rack` (`Patch cord` / `Pigtail`) | `ODF` racks, patch panels | `Tight buffer` + aramid yarn | Frequent handling; `patch cord` (2 connectors) vs `pigtail` (1 connector) |
| `Duct` | Underground conduits | `Loose tube` | Pulling tensile strength, moisture barrier |
| `Aerial` | Overhead utility poles | `Loose tube` + `suspension strand` | High tensile load (weight/wind/ice), UV resistance |
| `Direct Burial` | Underground trenches (`burial`) | `Loose tube` + `thixotropic gel` | Corrugated steel tape armor (rodents/crush), water blocking |
| `Submarine` | Seabed | `Loose tube` + `Cu`/`Al` tube | High hydrostatic pressure, steel armor, repeater power feed |

**Five (5) Cable Selection Parameters:**
1. **Core & Index Profile:** `SMF` step-index ($8\text{--}10/125\ \mu\text{m}$, typ. $9/125\ \mu\text{m}$), `SMF` dispersion-shifted ($4\text{--}8/125\ \mu\text{m}$), `MMF` graded-index ($50/125\ \mu\text{m}$ or $62.5/125\ \mu\text{m}$ — used for Campus/LAN distribution, not long-haul).
2. **Buffer Type:** `Loose tube`, `Tight buffer`, or `Fiber ribbon`.
3. **Strength Member:** Absorbs tensile load — metallic (central steel wire $2\text{--}3.5\text{ mm}$) or non-metallic (aramid/Kevlar yarns, `FRP`).
4. **Water Protection:** `Thixotropic gel` inside the jacket as a longitudinal moisture barrier.
5. **Sheathing & Extra Reinforcement:** `PE`, `LSZH`, `PVC`, `PA`, `PU`, or `Cu` sheath; corrugated steel tape, steel wire, fiberglass, or `HET`/`HDPE`.

### Plug-and-Play Example (`Exam Style` — `Lab Test 1` Q2 & Q6)
1. **Core Geometry (`MMF 50/125` vs `SMF 9/125`):**
   - Cladding radial thickness: $t_{\text{MMF}} = (125 - 50)/2 = 37.5\ \mu\text{m}$; $t_{\text{SMF}} = (125 - 9)/2 = 58.0\ \mu\text{m}$.
   - Core area ratio: $A_{\text{MMF}}/A_{\text{SMF}} = (50/9)^2 \approx 30.86\times$ larger core for `MMF 50/125` (Campus/LAN).
2. **`Direct Burial` Trap:** Installed in underground trenches/ducts — **never** on poles (`Aerial`) or as small-business indoor distribution (`Indoor`).

---

## 2. Optical Connectors & Ferrule Polishing (`UPC` vs `APC`)

### Theory
Connectors provide repeatable, detachable coupling via a precision ceramic **ferrule** (typically zirconia).

| Connector | Full Name | Profile | Locking Mechanism | Typical Application |
| :--- | :--- | :--- | :--- | :--- |
| `ST` | Straight Tip | Round | Bayonet lock | Legacy `MMF`/`SMF` networks |
| `SC` | Subscriber / Square Connector | Square | Push-pull | `GPON`, `EPON`, `GBIC` (also `SC Duplex`) |
| `LC` | Lucent / Little Connector | Small square (`SFF`) | Latch clip | High-density `SFP`/`SFP+` transceivers |
| `MU` | Miniature Unit | Smaller square than `SC` | Latch clip | High-density racks (popular in Japan) |
| `FC` | Ferrule Connector | Round | Threaded screw-on | High-vibration environments (`SMF`) |
| `MT-RJ` | Mechanical Transfer Registered Jack | Small rectangular (`SFF`) | `RJ-45`-style clip | Two fibers (`duplex`) in one connector |

**Ferrule End-Face Geometry:**
- **`UPC` (`Ultra Physical Contact`, blue):** Flat/domed perpendicular face ($0^\circ$). Opposing fibers make direct physical contact ($\text{RL} \approx 50\text{--}55\text{ dB}$), but Fresnel reflections stay inside the core.
- **`APC` (`Angled Physical Contact`, green):** End-face polished at **$8^\circ$**. Opposing fibers meet at an angle so reflections deflect into the cladding — **best return-loss performance** ($\text{RL} \approx 60\text{--}65\text{ dB}$).
- **`PAC`:** **Non-existent / invalid term** (`Lab Test 1 Team II Q6` trap).
- **Hard Rule:** **Never mate `APC` with `UPC`** — the $8^\circ$ mismatch creates a wedge air gap, severe insertion/return loss, and permanent ceramic ferrule damage.

### Visual Breakdown

![Ferrule Polishing Geometry and Optical Return Loss](assets/05_s2_ferrule_polishing_and_return_loss.webp)

### Plug-and-Play Example (`UPC` vs `APC` Reflection)
With $P_{\text{in}} = 1.5\text{ mW}$, compare `UPC` ($\text{RL} = 50\text{ dB}$) vs `APC` ($\text{RL} = 65\text{ dB}$):
- $P_{\text{refl,UPC}} = 1.5\text{ mW} \cdot 10^{-50/10} = 1.5 \times 10^{-5}\text{ mW} = 15.0\text{ nW}$.
- $P_{\text{refl,APC}} = 1.5\text{ mW} \cdot 10^{-65/10} \approx 4.743 \times 10^{-7}\text{ mW} \approx 0.474\text{ nW}$.
- Reduction factor: $10^{(65-50)/10} = 10^{1.5} \approx 31.62\times$ less back-reflection with `APC`.

---

## 3. Fiber Splicing & Splicer Specifications

### Theory
**Splicing** permanently joins two fibers. Preparation follows **`Scribe & Break`**: (1) **Stripping** jacket, buffer, and coating $\to$ (2) **Cleaning** bare glass (isopropyl alcohol) $\to$ (3) **Cleaving** to a perfectly flat, perpendicular end-face.

| Parameter | Mechanical Splicing | Fusion Splicing |
| :--- | :--- | :--- |
| Mechanism | `V-groove` alignment + index-matching gel/epoxy | Electric-arc melting and welding of fiber ends |
| Insertion Loss | Higher ($\sim 0.2\text{ dB}$) | Very low ($0.1\text{--}0.15\text{ dB}$; down to $0.01\text{ dB}$ in `SMF`) |
| Reflection Loss | Noticeable reflection at air/resin interface | Practically zero ($-45\text{ dB}$ to $-55\text{ dB}$) |
| Cost Profile | Low tool cost, higher cost per splice | High machine cost (Fujikura, Ericsson, Fitel, Sumitomo) |
| Protection | Built-in alignment housing | Heat-shrink sleeve + **`splice tray`** (enforces min bend radius) |

- **Intrinsic Losses:** Fiber mismatches (core diameter, `NA`, eccentricity) and Fresnel reflection.
- **Extrinsic Losses:** Poor execution (dust/contamination, bad cleave angle, lateral/angular misalignment).
- **Valid `Fusion Splicer` Specs:** Compatible fiber types (`SMF`/`MMF`/`DSF`), fiber count (`single`/`ribbon`), typical splice & return loss, strip/cleave length, magnification/alignment method, splice loss estimation, measurement storage, `proof test`, power/dimensions/weight.
- **NOT `Splicer` Specs (`Lab Test 1 Q4/Q5`):** Identifying **connector types** on a line, `OTDR` `Dead Zone`, max line distance, or two-point resolution.

### Visual Breakdown

![Cumulative Splice Loss and Method Comparison](assets/05_s3_splicing_loss_and_budget.webp)

### Plug-and-Play Example (`Exam Style` — Margin & Dirty Splice Impact)
1. **Splice Budget (`M_avail = 2.5 dB`):**
   - Fusion ($0.12\text{ dB}$): $N_{\max} = \lfloor 2.5 / 0.12 \rfloor = 20$ splices.
   - Mechanical ($0.20\text{ dB}$): $N_{\max} = \lfloor 2.5 / 0.20 \rfloor = 12$ splices.
2. **Extrinsic Contamination:** $P_{\text{in}} = -4\text{ dBm}$, $2$ clean splices ($0.08\text{ dB}$) + $2$ uncleaned splices ($0.45\text{ dB}$):
   $$L_{\text{tot}} = 2(0.08) + 2(0.45) = 1.06\text{ dB} \implies P_{\text{out}} = -5.06\text{ dBm} \implies 10^{-5.06/10} \approx 0.3119\text{ mW}$$

---

## 4. `OTDR` Operating Principles, Dead Zone & Bidirectional `Gainer`

### Theory
An **Optical Time Domain Reflectometer (`OTDR`)** characterizes a link from **one end**, plotting optical loss ($\text{dB}$) vs distance ($\text{km}$):
- **Rayleigh Backscatter:** Continuous weak scattering along the fiber $\to$ produces the downward slope ($-\alpha\text{ dB/km}$).
- **Fresnel Reflections:** Sharp upward spikes at air-glass interfaces (connectors, mechanical splices, fiber breaks/ends).

```mermaid
flowchart LR
    A["Pulsed Laser"] --> B["Optical Coupler"]
    B --> C["Fiber Under Test"]
    C -- "Rayleigh Backscatter & Fresnel" --> B
    B --> D["APD Detector"]
    D --> E["Processor & Trace Display"]
```

- **Measurable by `OTDR`:** Total link loss, attenuation ($\text{dB/km}$), connector insertion & return loss, splice loss, absolute fiber length, macro/microbending, fault/break location.
- **NOT Measurable by `OTDR` (`Lab Test 1 Q8`):** **Optical signal amplification** and **optical signal branching/splitting** as active/branching functions.
- **Dead Zone ($\sim 20\text{--}25\text{ m}$):** Strong initial reflections saturate the `APD` detector, blinding the `OTDR` near the port. **Fix:** insert a **launch fiber (`launch lead`)** $\ge 25\text{--}100\text{ m}$ before the first connector.
- **Two-Point Resolution ($\Delta d_{\min} = \frac{c\tau}{2\cdot\text{IOR}}$):** Minimum spacing to distinguish two adjacent events. **Shorter pulse width $\tau$** improves resolution (at the cost of shorter dynamic range).
- **Apparent `Power Increase` ("Gainer", `Lab Test 1 Q9`):** An upward step on the trace ($L_{A \to B} < 0$) is **NOT amplification**. It occurs when two spliced fibers have different Rayleigh backscatter coefficients / `MFD` / `NA` (the second fiber backscatters more light). **Fix:** measure **bidirectionally** and average:
  $$L_{\text{true}} = \frac{L_{A \to B} + L_{B \to A}}{2}$$

### Visual Breakdown

![Annotated OTDR Trace, Gainer and Two-Point Resolution](assets/05_s4_otdr_trace_and_gainer.webp)

### Plug-and-Play Examples (`Exam Style`)
1. **Fault Distance (`IOR = 1.468`, $t = 124.5\ \mu\text{s}$):**
   $$d = \frac{299{,}792{,}458 \times 124.5 \times 10^{-6}}{2 \times 1.468} \approx 12{,}712.59\text{ m} \ (12.713\text{ km})$$
2. **`IOR` Setting Error ($d_{\text{true}} = 20\text{ km}$, $\text{IOR}_{\text{true}} = 1.468$, $\text{IOR}_{\text{set}} = 1.477$):**
   $$d_{\text{meas}} = 20{,}000 \times \frac{1.468}{1.477} \approx 19{,}878.13\text{ m} \implies \Delta d \approx 121.87\text{ m}$$
3. **Bidirectional `Gainer` (`Lab Test 1 Q9`):** $L_{A \to B} = -0.28\text{ dB}$ (upward step), $L_{B \to A} = +0.52\text{ dB}$:
   $$L_{\text{true}} = \frac{-0.28 + 0.52}{2} = 0.12\text{ dB}$$
4. **Pulse Width Selection (Two splices $8\text{ m}$ apart, $\text{IOR} = 1.468$):**
   - $\tau_1 = 10\text{ ns} \implies \Delta d_{\min} = 1.021\text{ m} < 8\text{ m}$ (**Resolves**).
   - $\tau_2 = 100\text{ ns} \implies \Delta d_{\min} = 10.211\text{ m} > 8\text{ m}$ (**Merges into one event**). Choose $10\text{ ns}$.

---

## 5. Visual Fault Locator (`VFL`) & Optical Power Meter

### Theory
Because telecom fibers carry invisible infrared light ($850\text{--}1550\text{ nm}$), field technicians pair three complementary tools:

| Criterion | `VFL` (Visual Fault Locator) | `Optical Power Meter` | `OTDR` |
| :--- | :--- | :--- | :--- |
| Mechanism | Injects bright **visible red light** (laser/`LED`) | Photodiode (`Si` $850\text{ nm}$, `InGaAs`/`Ge` $1300/1550\text{ nm}$) | Pulsed laser + Rayleigh/Fresnel reflections |
| Measures Distance? | **No** (`Lab Test 1 Q1` trap) | **No** | **Yes** (from $t$ and `IOR`) |
| Works in `Dead Zone`? | **Yes** (ideal for `ODF` cabinets) | **Yes** (end-to-end total loss) | **No** ($\sim 20\text{--}25\text{ m}$ blind zone) |
| Access Needed | 1 end + visual inspection | **2 ends** (source + meter) | 1 end |
| Typical Range / Specs | Breaks, sharp bends, continuity, polarity | $+3\text{ dBm}$ to $-50\text{ dBm}$ ($10\text{ nW}$), res. $0.1\text{ dB}$ | `MMF` $0.1\text{--}40\text{ km}$, `SMF` $0.625\text{--}160\text{ km}$ |

**Power Meter 2-Step Reference Method:**
1. **Reference:** Source $\to$ `launch lead` $\to$ `tail lead` $\to$ Power Meter $\implies$ record $P_{\text{ref}}(\text{dBm})$.
2. **Measurement:** Insert `DUT` between `launch lead` and `tail lead` $\implies$ record $P_{\text{meas}}(\text{dBm})$.
3. **Insertion Loss:** $\text{IL}(\text{dB}) = P_{\text{ref}}(\text{dBm}) - P_{\text{meas}}(\text{dBm})$.
   - *Wavelength Calibration Insight:* A constant calibration offset (wrong $\lambda$ setting) **cancels out** in relative $\text{IL}$, but corrupts absolute power readings ($P_{\text{meas}}$).

### Plug-and-Play Example (Reference Method & Field Triage)
1. **Reference Measurement:** $P_{\text{ref}} = -4.2\text{ dBm}$, $P_{\text{meas}} = -11.9\text{ dBm}$:
   $$\text{IL} = -4.2 - (-11.9) = 7.7\text{ dB}, \qquad \eta_P = 10^{-7.7/10} \times 100\% \approx 16.98\%$$
2. **Combined Triage:** Power Meter shows $4.5\text{ dB}$ excess loss ($64.52\%$ linear power lost), but `OTDR` trace is clean beyond $25\text{ m}$. **Diagnosis:** Fault lies inside the `OTDR` **Dead Zone** (first $25\text{ m}$ / `ODF` patch cord) $\implies$ locate visually with **`VFL`**.

---

## Common Exam Traps Checklist
1. **Factor of $2$ in `OTDR` Formula:** Always divide by **$2 \cdot \text{IOR}$** ($d = \frac{ct}{2\cdot\text{IOR}}$ and $\Delta d_{\min} = \frac{c\tau}{2\cdot\text{IOR}}$); omitting $2$ doubles the distance.
2. **`VFL` Limitation (`Lab Test 1 Q1`):** `VFL` finds breaks, sharp bends, and hidden cabinet faults, but **cannot measure fault distance**.
3. **`OTDR` Non-Measurables (`Lab Test 1 Q8`):** `OTDR` **cannot** measure **optical amplification** or **optical branching/splitting**.
4. **`Gainer` Sign (`Lab Test 1 Q9`):** An apparent `Power Increase` on an `OTDR` is a backscatter/`MFD` mismatch, **not** gain. In $L_{\text{true}} = (L_{A\to B} + L_{B\to A})/2$, the upward step enters as a **negative** loss ($L_{A\to B} < 0$).
5. **`MMF 50/125` Ordering:** $50\ \mu\text{m}$ is the **inner** diameter (core) and $125\ \mu\text{m}$ is the **outer** diameter (cladding) — never reversed.
6. **Fake `PAC` Ferrule (`Lab Test 1 Team II Q6`):** Only `UPC` (flat contact) and `APC` ($8^\circ$ angled contact, best) exist; `PAC` is a distractor.
7. **`Splicer` vs `OTDR` Specs (`Lab Test 1 Q4/Q5`):** A `Splicer` does **not** identify connector types or measure `Dead Zone` / line distance. *(Source Erratum: `Exam_paper_2025_12_01_Lab_Test_1_Team_I.md` Q5 asks for `Splicer` purchase specs, but options a–f actually describe `OTDR` specs.)*
