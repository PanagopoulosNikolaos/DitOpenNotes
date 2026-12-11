# Unit 07 Summary: Asynchronous Transfer Mode (`ATM`)

Fast-learning, plug-and-play reference for `ATM` (`cell relay`, statistical multiplexing vs `STM`, bounded jitter), $53\text{-byte}$ cell efficiency and `OC-n`/`STM-n` rate scaling, `UNI` vs `NNI` $5\text{-byte}$ header bit-fields (`GFC`, `VPI`, `VCI`, `PT`, `CLP`, `HEC`), the 3D `B-ISDN` protocol stack and `SAR` segmentation (`Lab 3` Ex 1–3, `AAL5` $8\text{-byte}$ trailer), `VP` vs `VC` switching (`Banyan`/`Delta` & `HoL` blocking), and `ATM` service classes (`CBR`, `VBR`, `ABR`, `UBR`).

---

## Quick Formula & Cheat Sheet

| Quantity | Formula | Units | Key Rule / Trap |
| :--- | :--- | :--- | :--- |
| `ATM` Cell Size | $L_{\text{cell}} = 5 + 48 = 53$ | $\text{B}$ | $53\text{ B} = 424\text{ bits}$ (constant in both `UNI` and `NNI`) |
| Payload Efficiency | $\eta_{\text{payload}} = \frac{48}{53} \times 100\% \approx 90.57\%$ | $\%$ | Header overhead: $\frac{5}{53} \approx 9.43\%$ |
| Useful Payload Rate | $R_{\text{payload}} = R_{\text{line}} \times \frac{48}{53}$ | $\text{Mbps}$ | `STM-1` ($155.52\text{ Mbps}$) $\to 140.85\text{ Mbps}$; inverse: $\times \frac{53}{48}$ |
| Cell Rate on Line | $F_{\text{cells}} = \frac{R_{\text{line}}}{424}$ | $\text{cells/s}$ | Divide $R_{\text{line}}$ ($\text{bit/s}$) by **$424\text{ bits}$**, never $53\text{ B}$ |
| `ATM` vs `STM` Mux Gain | $G_{\text{mux}} = \frac{1}{u}$ | `-` | $u \in (0, 1]$ is source activity factor ($u=0.4 \implies 2.5\times$) |
| Cell Serialization Delay | $T_{\text{cell}} = \frac{424}{R_{\text{line}}}$ | $\text{s}$ | At $155.52\text{ Mbps}$: $2.73\ \mu\text{s}$ (vs $78.09\ \mu\text{s}$ for $1518\text{ B}$ `Ethernet`) |
| `SAR` Cell Count | $N = \left\lceil \frac{D}{48} \right\rceil$ | $\text{cells}$ | **Always ceiling**; with `AAL5` trailer: $D_{\text{SAR}} = D_{\text{app}} + 8$ |
| `SAR` Line Bytes & Padding | $B_{\text{total}} = 53N,\quad B_{\text{pad}} = 48N - D$ | $\text{B}$ | $0 \le B_{\text{pad}} \le 47\text{ B}$; efficiency $\eta_{\text{eff}} = \frac{D}{53N} \times 100\%$ |
| `VPI` / `VCI` Address Space | $N_{\text{values}} = 2^n$ | `-` | `UNI` `VPI`: $2^8 = 256$; `NNI` `VPI`: $2^{12} = 4096$ ($16\times$); `VCI`: $2^{16} = 65{,}536$ |

---

## 1. Core `ATM` Characteristics (`STM` vs `IP` vs `ATM`)

### Theory
- **`Transfer Mode` & `Asynchronous`:** `Transfer Mode` covers switching and multiplexing; `Asynchronous` means cells are transmitted at variable intervals matching instantaneous source demand (statistical multiplexing), unlike `STM` where each source reserves a fixed periodic time slot even when idle.
- **`Cell Relay` & Hardware Switching:** All information is carried in fixed $53\text{-byte}$ **cells**. Small, uniform cell size enables fast hardware switching ($155.52\text{ Mbps}\text{--}2.5\text{ Gbps}$) with **bounded queuing jitter**, making `ATM` suitable for voice, video, and multimedia.
- **Connection-Oriented (`Q.2931`) & Minimal Per-Hop Checks:** Before data transfer, signaling (`Q.2931`) establishes a logical `Virtual Path` / `Virtual Channel` (`VPI`/`VCI`). Intermediate switches perform minimal payload error/flow control (delegated to `AAL`/`TCP` at the edges).

| Criterion | Circuit Switching (`STM`) | Packet Switching (`IP`) | `ATM` (`Cell Relay`) |
| :--- | :--- | :--- | :--- |
| Transfer Unit | Fixed time slot | Variable-length packet | Fixed $53\text{ B}$ cell |
| Multiplexing | Synchronous (static reservation) | Asynchronous (statistical) | Asynchronous (statistical) |
| Connection State | Connection-oriented | Connectionless | Connection-oriented (`VP`/`VC`) |
| Link Utilization | Low on bursty traffic (empty slots) | High | High (no idle `STM` slots) |
| `QoS` / Jitter | High / Deterministic | Low (`best-effort`) | High (bounded jitter via small cells) |

```mermaid
flowchart LR
    A["Connection Request (Q.2931)"] --> B["Virtual Circuit Setup (VPI/VCI Tables)"]
    B --> C["Fixed 53-B Cell Transfer"]
    C --> D["Connection Teardown"]
```

### Visual Breakdown

![STM vs ATM Statistical Multiplexing Gain and Per-Hop Serialization Jitter](assets/07_s1_stm_vs_atm_mux_and_jitter.webp)

### Plug-and-Play Examples (`Exam Style` — `2024_02_13` Q1.3 & `2024_06` Q1.2)
1. **Multiplexing Gain ($40\text{ Mbps}$ link, $R_{\text{peak}} = 2\text{ Mbps}$, activity $u = 0.40$):**
   - `STM`: $K_{\text{STM}} = 40 / 2 = 20\text{ sources}$ ($60\%$ of slots sit idle).
   - `ATM`: $R_{\text{avg}} = 0.40 \times 2 = 0.8\text{ Mbps} \implies K_{\text{ATM}} = 40 / 0.8 = 50\text{ sources}$, gain $G_{\text{mux}} = 1/0.40 = 2.5\times$.
2. **Serialization Blocking Jitter at `STM-1` ($155.52\text{ Mbps}$):**
   - `ATM` ($53\text{ B} = 424\text{ bits}$): $T_{\text{cell}} = \frac{424}{155.52 \times 10^6} \approx 2.73\ \mu\text{s}$.
   - `Ethernet` ($1518\text{ B} = 12{,}144\text{ bits}$): $T_{\text{eth}} = \frac{12{,}144}{155.52 \times 10^6} \approx 78.09\ \mu\text{s}$ ($28.64\times$ larger non-preemptive delay per hop).

---

## 2. `ATM` Cell Format & Line-Rate Efficiency

### Theory
- Every `ATM` cell is strictly **$53\text{ bytes}$**: **$5\text{ B}$ Header** ($40\text{ bits}$) + **$48\text{ B}$ Payload** ($384\text{ bits}$).
- **Historical Compromise:** $48\text{ B}$ payload was the midpoint between the US proposal ($64\text{ B}$ for data efficiency) and the European proposal ($32\text{ B}$ to minimize voice packetization delay without echo cancellers): $(64 + 32)/2 = 48\text{ B}$.
- **Efficiency & Overhead:**
  $$\eta_{\text{payload}} = \frac{48}{53} \times 100\% \approx 90.57\%, \qquad \eta_{\text{header}} = \frac{5}{53} \times 100\% \approx 9.43\%$$
- **Unit Rule:** Telecom line rates (`Mbps`, `MB/s`) always use decimal prefixes ($1\text{ Mbps} = 10^6\text{ bit/s}$, $1\text{ MB/s} = 10^6\text{ B/s}$), never $1024^2$.

### Visual Breakdown

![ATM 53-Byte Cell Breakdown and Useful Payload Rate Across OC-n / STM-n Links](assets/07_s2_cell_efficiency_and_line_rates.webp)

### Plug-and-Play Examples (`Lab 3` Ex 1 & `Exam Style` — `2025_02_05` Q1.3)
1. **`STM-1` / `STS-3c` ($155.52\text{ Mbps}$):**
   $$R_{\text{payload}} = 155.52 \times \frac{48}{53} \approx 140.85\text{ Mbps}, \qquad R_{\text{header}} = 155.52 - 140.85 \approx 14.67\text{ Mbps}$$
2. **`OC-12c` / `STM-4` ($622.08\text{ Mbps}$):**
   $$R_{\text{payload}} = 622.08 \times \frac{48}{53} \approx 563.39\text{ Mbps} = \frac{563.39}{8} \approx 70.42\text{ MB/s}$$
3. **Inverse Sizing (target $R_{\text{payload}} = 100\text{ Mbps}$):**
   $$R_{\text{line,min}} = 100 \times \frac{53}{48} \approx 110.42\text{ Mbps}$$
4. **`OC-48c` ($2488.32\text{ Mbps}$) Cell Rate:**
   $$F_{\text{cells}} = \frac{2488.32 \times 10^6}{424} \approx 5.87\text{ Mcells/s}, \qquad R_{\text{payload}} = 2488.32 \times \frac{48}{53} \approx 2253.57\text{ Mbps}$$

---

## 3. `UNI` vs `NNI` Header Structure

### Theory
The $5\text{-byte}$ (`40-bit`) header takes two forms depending on interface location:
- **`UNI` (`User-Network Interface`):** Between user equipment (`CPE`) and the first `ATM` switch. Includes `GFC` ($4\text{ bits}$) and an $8\text{-bit}$ `VPI`.
- **`NNI` (`Network-Network Interface`):** Between two `ATM` switches inside the core. Drops `GFC` and reassigns those $4\text{ bits}$ to `VPI` ($8 + 4 = 12\text{ bits}$), keeping total header length at **$5\text{ B}$** and cell size at **$53\text{ B}$**.

| Field | `UNI` Bits | `NNI` Bits | Possible Values | Function |
| :--- | :--- | :--- | :--- | :--- |
| `GFC` (`Generic Flow Control`) | $4$ | $0$ | $16$ (`UNI` only) | Local access flow control on `UNI` |
| `VPI` (`Virtual Path Identifier`) | $8$ | $12$ | $256$ (`UNI`) / $4096$ (`NNI`) | Virtual path bundle label ($16\times$ larger in `NNI`) |
| `VCI` (`Virtual Channel Identifier`) | $16$ | $16$ | $65{,}536$ | Individual virtual channel label |
| `PT` (`Payload Type`) | $3$ | $3$ | $8$ | User data + `EFCI` (`000`–`011`) vs `OAM`/control (`100`–`111`) |
| `CLP` (`Cell Loss Priority`) | $1$ | $1$ | `0` (high) / `1` (low) | `CLP = 1` cells are dropped first under congestion |
| `HEC` (`Header Error Control`) | $8$ | $8$ | `CRC-8` | Protects **only Bytes 1–4** ($G(x)=x^8+x^2+x+1$); corrects 1-bit errors, detects multi-bit errors & cell delineation |

> **Slide Erratum Warning:** Slide 12 of `atm_networks_slides.pdf` mistranslates `VCI` in Greek as "Virtual Path Identifier" — the correct mapping is always `VPI` = Path (`8`/`12 bits`) and `VCI` = Channel (`16 bits`).

### Visual Breakdown

![UNI vs NNI 5-Byte ATM Header Bit Layout](assets/07_s3_uni_vs_nni_header.webp)

### Plug-and-Play Examples (`Lab 3` Ex 3 & `UNI -> NNI` Transition)
- **Address Space Comparison:**
  - `VPI` ratio: $\frac{N_{\text{VPI,NNI}}}{N_{\text{VPI,UNI}}} = \frac{2^{12}}{2^8} = 2^4 = 16\times$.
  - Total `(VPI, VCI)` pairs: $2^{24} = 16{,}777{,}216$ (`UNI`, $60\%$ of header) vs $2^{28} = 268{,}435{,}456$ (`NNI`, $70\%$ of header). `HEC` always takes $8/40 = 20\%$ of the header.
- **Core Aggregation Check:** $20$ `UNI` customer links $\times 120$ `VPI`s each $= 2400$ `VPI`s $\implies$ fits in `NNI` ($4096 \ge 2400$), fails in `UNI` ($256 < 2400$).
- **Switch `UNI -> NNI` Rule:** Dropping `GFC`, swapping `VPI`/`VCI`, or tagging `CLP = 0 -> 1` modifies Bytes 1–4, so the switch **must recompute `HEC`** before forwarding.

---

## 4. `ATM` 3D Protocol Stack & `SAR` Segmentation

### Theory
The `B-ISDN` / `ATM` reference model has **3 Planes** and **3 Layers**:
- **3 Planes:** `User Plane` (user data), `Control Plane` (signaling `Q.2931`), `Management Plane` (`Layer` + `Plane` management).
- **3 Layers:**
  1. **Physical Layer:** `PMD` (bit timing, physical medium: `STS-1` $51.84$, `STM-1` $155.52$, `STM-4` $622.08$, `DS1` $1.544$, `E1` $2.048$, `E3` $34.368\text{ Mbps}$) + `TC` (`Transmission Convergence`: `HEC` check/gen, cell delineation, frame adaptation). *(Slide errata: slide 5 writes `Transmission Control` instead of `Transmission Convergence`; slide 6 prints `E1` as `2,084 Mbps` instead of `2.048 Mbps`.)*
  2. **`ATM` Layer:** Media-independent cell construction, `VPI`/`VCI` switching & multiplexing, `PT`/`CLP`/`GFC` handling, `QoS`.
  3. **`AAL` (`ATM Adaptation Layer`):** Adapts upper-layer PDUs/streams to $48\text{ B}$ payloads via **`CS`** (`Convergence Sublayer`: `SSCS` + `CPCS`, e.g., `AAL5` adds an **$8\text{-byte}$ trailer**) and **`SAR`** (`Segmentation and Reassembly`, splits into $48\text{ B}$ chunks with $0\text{--}47\text{ B}$ padding).

### Visual Breakdown

![SAR Segmentation Efficiency Sawtooth and AAL5 8-Byte Trailer Absorption](assets/07_s4_sar_sawtooth_efficiency.webp)

### Plug-and-Play Examples (`Lab 3` Ex 2 & `AAL5` `IP` Framing)
1. **Standard `Lab 3` Ex 2 ($D = 1000\text{ B}$):**
   $$N = \left\lceil \frac{1000}{48} \right\rceil = \lceil 20.833 \rceil = 21\text{ cells}, \quad B_{\text{total}} = 21 \times 53 = 1113\text{ B}, \quad B_{\text{pad}} = 21(48) - 1000 = 8\text{ B}$$
2. **Cell Tax Cliff ($48\text{ B}$ vs $49\text{ B}$):**
   - $D = 48\text{ B} \implies N = 1$ ($53\text{ B}$, $0\text{ B}$ pad) $\implies \eta_{\text{eff}} = \frac{48}{53} = 90.57\%$.
   - $D = 49\text{ B} \implies N = 2$ ($106\text{ B}$, $47\text{ B}$ pad) $\implies \eta_{\text{eff}} = \frac{49}{106} = 46.23\%$.
3. **`IP` $1500\text{ B}$ Packet over `AAL5` ($+8\text{ B}$ trailer $\implies D_{\text{SAR}} = 1508\text{ B}$):**
   $$N = \left\lceil \frac{1508}{48} \right\rceil = \lceil 31.417 \rceil = 32\text{ cells}, \quad B_{\text{pad}} = 1536 - 1508 = 28\text{ B}, \quad \eta_{\text{IP}} = \frac{1500}{32 \times 53} = \frac{1500}{1696} \approx 88.44\%$$
   Notice $N = 32$ is unchanged from raw $1500\text{ B}$ ($36\text{ B}$ pad) because the $8\text{ B}$ `AAL5` trailer is absorbed into the unused padding!

---

## 5. Virtual Paths (`VPI`), Virtual Channels (`VCI`) & `ATM` Switches

### Theory
- **Hierarchy:** A **Virtual Channel (`VC`)** is a single logical connection (`VCL` = per-hop segment, `VCC` = end-to-end). A **Virtual Path (`VP`)** is a bundle of `VC`s sharing a trunk (`VPL` = segment, `VPC` = end-to-end).
- **Local Significance (`Label Swapping`):** `VPI`/`VCI` are **not** global addresses; they are valid only per physical link/port and are translated at each switch via forwarding tables: $(\text{Port}_{\text{in}}, \text{VPI}_{\text{in}}/\text{VCI}_{\text{in}}) \to (\text{Port}_{\text{out}}, \text{VPI}_{\text{out}}/\text{VCI}_{\text{out}})$.

| Feature | `VP` Switch (`VP Cross-Connect`) | `VC` Switch |
| :--- | :--- | :--- |
| Fields Translated | **`VPI` only** | **Both `VPI` and `VCI`** |
| `VCI` Behavior | Passes through **unchanged** | **Translated** to new `VCI_out` |
| Network Role | Fast trunk bundle aggregation | Individual connection termination/routing |
| Table Size | Small ($1$ entry per bundle) | Large ($1$ entry per channel) |

```mermaid
flowchart LR
    T1["Host A (VPI=1, VCI=10)"] -->|"UNI"| VP1["VP Cross-Connect (VPI: 1->5, VCI=10)"]
    VP1 -->|"NNI"| VC1["VC Switch (VPI: 5->8, VCI: 10->35)"]
    VC1 -->|"UNI"| T2["Host B (VPI=8, VCI=35)"]
```

- **Switch Fabrics (`Banyan` & `Delta`):** High-speed multistage fabrics with a **unique path** between each input and output. Simultaneous contention causes **blocking**, resolved via **input**, **output**, or **intermediate buffers**. Simple FIFO `input buffering` suffers from **Head-of-Line (`HoL`) blocking** (capping throughput at $\sim 58.6\%$), whereas `output buffering` avoids `HoL` blocking.

### Plug-and-Play Example (Multi-Hop `VCL`/`VPL` Trace)
Path `H1 -> SW1 (VC) -> SW2 (VP) -> SW3 (VC) -> H2`:
- `H1 -> SW1`: `(2, 50)` $\xrightarrow{\text{SW1 (VC)}}$ `(10, 120)` $\xrightarrow{\text{SW2 (VP)}}$ `(33, 120)` (`VCI=120` preserved!) $\xrightarrow{\text{SW3 (VC)}}$ `(5, 88)`.
- **Link Count:** **$4$ `VPL`s** (`VPI` changes at every hop) and **$3$ `VCL`s** (`SW1–SW2–SW3` is a single `VCL` because `SW2` does not terminate/translate `VCI`).

---

## 6. `ATM` Service Categories & `AAL` Types

### Theory
| `ITU-T` Class | Timing Sync | Bit Rate | Connection | `AAL` Type | `ATM` Category | Typical Applications |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Class `A`** | Required | Constant | `Connection-Oriented` | `AAL1` | **`CBR`** | `E1`/`T1` circuit emulation, voice, uncompressed live video |
| **Class `B`** | Required | Variable | `Connection-Oriented` | `AAL2` | **`VBR`** (`rt-VBR`) | Compressed video (`MPEG`), videoconferencing |
| **Class `C`** | Not required | Variable | `Connection-Oriented` | `AAL3` / `AAL5` | **`ABR`** / **`UBR`** | Data transfer, `LAN` interconnection |
| **Class `D`** | Not required | Variable | `Connectionless` | `AAL4` | **`UBR`** (etc.) | Connectionless data (`SMDS`) |

- **`CBR` (`AAL1`):** Reserves fixed `PCR`; strict isochronous sync and minimal jitter.
- **`VBR` (`AAL2`):** Bursty traffic (`rt-VBR` for real-time, `nrt-VBR` for non-real-time).
- **`ABR` (`AAL3`/`AAL5`):** Closed-loop **rate feedback via `RM` cells** with guaranteed minimum `MCR`; adapts to leftover capacity without blind packet drops.
- **`UBR` (`AAL3/4`, `AAL5`):** Pure **`best-effort`** with no feedback and no delay/loss guarantees; uses remaining capacity:
  $$R_{\text{avail,ABR/UBR}} = R_{\text{payload}} - \sum R_{\text{CBR}} - \sum R_{\text{VBR,sustained}}$$

### Plug-and-Play Examples (`STM-1` Capacity & Congestion)
1. **Capacity Allocation (`STM-1`, $R_{\text{payload}} = 140.85\text{ Mbps}$):**
   - $20 \times \text{CBR } E1$ ($2.048\text{ Mbps}$ each) $= 40.96\text{ Mbps}$; `VBR` avg $= 35\text{ Mbps}$.
   - Remaining for `ABR`/`UBR`: $140.85 - 40.96 - 35.0 = 64.89\text{ Mbps}$.
2. **Congestion Drop Order:** Between `CBR` (`CLP=0`), `ABR` (`CLP=0`), and `UBR` (`CLP=1`), switches drop **`UBR` (`CLP=1`)** first while `ABR` throttles its sender via `RM` feedback.

---

## Exam Traps & Checklist
- **Ceiling in `SAR`:** Never leave $N = D/48$ as a decimal — always round up ($\lceil 49/48 \rceil = 2$ cells, $47\text{ B}$ padding).
- **`424 bits` vs `53 bytes`:** For `cells/s`, divide $R_{\text{line}}$ ($\text{bit/s}$) by $424$, not $53$.
- **`HEC` Scope:** Protects **only the first 4 header bytes**, never the $48\text{ B}$ payload.
- **`VPI` vs `VCI`:** `UNI VPI = 8 bits` ($256$), `NNI VPI = 12 bits` ($4096$), `VCI = 16 bits` ($65{,}536$) in both.
- **`VP` vs `VC` Switch:** `VP` cross-connects leave `VCI` untouched; `VC` switches translate both `VPI` and `VCI`.
