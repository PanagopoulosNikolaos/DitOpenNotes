# Unit 06 Summary: Gigabit & 10-Gigabit Ethernet (`1GbE` / `10GbE`)

Fast-learning, plug-and-play reference for `1GbE` physical media (`802.3z` / `802.3ab`), half-duplex `CSMA/CD` minimum frame size, Layer 2 modifications (`Carrier Extension`, `Frame Bursting`, `802.3x` `PAUSE`), `CoS` vs `QoS` & `RSVP`, Ethernet framing/overhead/throughput calculations (`512 B`, `1518 B`, `9000 B` Jumbo, `Lab 2` rates), and `10GbE` (`IEEE 802.3ae`) with `Metro Ethernet`.

---

## Quick Formula & Cheat Sheet

| Quantity | Formula | Units | Key Rule / Trap |
| :--- | :--- | :--- | :--- |
| Nominal Byte Rate | $R_{\text{bytes}} = \frac{R}{8}$ | $\text{B/s}$ | `1GbE`: $10^9 / 8 = 125\text{ MB/s}$ (decimal prefixes, never $1024^2$) |
| `CSMA/CD` `RTT` (`Double Way`) | $T_{\text{RTT}} = \frac{2d}{v}$ | $\text{s}$ | Factor **$2$** mandatory; check $v$ ($220{,}000\text{ km/s}$ Exam vs $200{,}000\text{ km/s}$ Lab 2) |
| Min Frame Size (`CSMA/CD`) | $N_{\min,\text{bits}} = R \cdot \frac{2d}{v},\ N_{\min,\text{B}} = \left\lceil\frac{N_{\min,\text{bits}}}{8}\right\rceil$ | $\text{bits},\ \text{B}$ | $1\text{ km}$ at `1GbE`: $1137\text{ B}$ ($220\text{k}$) or $1250\text{ B}$ ($200\text{k}$) |
| Max Collision Diameter | $d_{\max} = \frac{v \cdot (8 N_{\min,\text{B}})}{2R}$ | $\text{km}$ | `64 B` at `1GbE` collapses to $\sim 20\text{ m}$ practical ($51.2\text{ m}$ ideal) |
| Ethernet Wire Overhead | $L_{\text{OH,wire}} = 8 + 14 + 4 + 12 = 38\text{ B}$ | $\text{B}$ | `Preamble` ($8$) + `Hdr` ($14$) + `FCS` ($4$) + `IFG` ($12$); $H = 20\text{ B}$ (`Preamble+IFG`) |
| Effective `Throughput` | $\text{TP} = R \cdot \frac{L_{\text{payload}}}{L_{\text{payload}} + L_{\text{overhead}}}$ | $\text{bit/s}$ | Clarify whether given frame size (e.g., $512\text{ B}$) includes `14B+4B` |
| Ideal & `CE` Frame Rates | $F_{\text{ideal}} = \frac{R}{8M},\ F_{\text{ext}} = \frac{R}{8E}$ | $\text{frames/s}$ | With $H = 20\text{ B}$: replace $M \to M+H$, $E \to E+H$ ($E = 512\text{ B}$) |
| `Frame Bursting` Rate | $F_{\text{burst}} = \frac{kR}{8[E + (k-1)M]}$ | $\text{frames/s}$ | With $H = 20\text{ B}$: denominator becomes $8[E + (k-1)M + kH]$ (max burst $8192\text{ B}$) |
| `10GbE LAN PHY` Line Rate | $R_{\text{line,LAN}} = 10 \times \frac{66}{64} = 10.3125$ | $\text{Gbps}$ | `64B/66B` line coding (`WAN PHY` `OC-192`: $9.953\text{ Gbps}$ line / $9.58\text{ Gbps}$ payload) |

---

## 1. `1GbE` Architecture & Physical Media

### Theory
- **`IEEE 802.3z` (1998):** Optical (`1000Base-SX`, `1000Base-LX`) and shielded copper (`1000Base-CX`); supports half-duplex (`CSMA/CD`, max 1 repeater) and full-duplex.
- **`IEEE 802.3ab` (1999):** `1000Base-T` over 4-pair `Cat5`/`Cat5e` `UTP` — the most widely deployed `1GbE` standard today.
- **`GMII` (`Gigabit Medium Independent Interface`):** Logical interface between `MAC` and `PHY` allowing media swaps without changing `MAC`.

| Standard | Committee | Medium | Wavelength / Impedance | Max Distance | Key Role |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `1000Base-SX` | `802.3z` | **Exclusively `MMF`** ($62.5$ / $50\ \mu\text{m}$) | $850\text{ nm}$ short-wave laser | $220\text{--}275\text{ m}$ ($62.5\ \mu\text{m}$), $500\text{--}550\text{ m}$ ($50\ \mu\text{m}$) | In-building short/medium backbones |
| `1000Base-LX` | `802.3z` | `MMF` and `SMF` | $1310\text{ nm}$ long-wave laser | $550\text{ m}$ (`MMF`), **$5\text{ km}$ (`SMF`)** | **Longest reach** in `1GbE` |
| `1000Base-CX` | `802.3z` | Shielded copper twinax | $150\ \Omega$ | $25\text{ m}$ | Short in-rack interconnects |
| `1000Base-T` | `802.3ab` | 4-pair `Cat5`/`Cat5e` `UTP` | $100\ \Omega$ (`PAM-5`, `DSP`) | $100\text{ m}$ | **Most widely used** in LANs/offices |

- **How `1000Base-T` hits $1\text{ Gbps}$ over `Cat5`:** Uses all 4 pairs simultaneously bidirectionally (`dual duplex`: $250\text{ Mbps}$ per pair per direction), `PAM-5` at $125\text{ Mbaud}$ ($2\text{ net bits/symbol}$ + 5th level for `4D 8-state Trellis` `FEC`), echo cancellation, `DSP` equalization, and scrambling.

### Visual Breakdown

![1GbE Media Reach and 1000Base-T Dual-Duplex Breakdown](assets/06_s1_1gbe_media_distances.webp)

### Plug-and-Play Example (`Exam Style` — `2025_02_05` Q1.1 & `2024_02_13` Q3.2)
- **Byte Rate:** $R_{\text{bytes}} = 10^9\text{ bit/s} / 8 = 125{,}000{,}000\text{ B/s} = 125\text{ MB/s}$.
- **Quick Media Matching:** Most widespread $\to$ `1000Base-T`; Fiber $\to$ `SX`, `LX`; Longest reach $\to$ `1000Base-LX` ($5\text{ km}$); `MMF`-only $\to$ `1000Base-SX`; Copper $\to$ `CX`, `T`.

---

## 2. Half-Duplex `CSMA/CD` & Minimum Frame Size

### Theory
In half-duplex `CSMA/CD`, the sender must still be transmitting when a collision signal returns from the far end of the collision domain (`RTT` = $2d/v$):
$$T_{\text{tx}} \ge T_{\text{RTT}} \implies \frac{N_{\text{bits}}}{R} \ge \frac{2d}{v} \implies N_{\min,\text{bits}} = R \cdot \frac{2d}{v}$$
Scaling $R$ by $10\times$ with a fixed $64\text{ B}$ minimum frame shrinks the collision domain by $10\times$: $2\text{ km}$ ($10\text{ Mbps}$) $\to 200\text{ m}$ ($100\text{ Mbps}$) $\to \sim 20\text{ m}$ practical ($51.2\text{ m}$ ideal) at $1\text{ Gbps}$.

### Visual Breakdown

![1GbE Half-Duplex CSMA/CD Min Frame Size and Collision Domain Collapse](assets/06_s2_csmacd_min_frame_and_diameter.webp)

### Plug-and-Play Examples (`Exam Style` — `2024_02` / `2024_06` Q2.1 & `Lab 2` Ex 4)
1. **Exam Scenario ($d = 1\text{ km}$, $v = 220{,}000\text{ km/s}$, $R = 1\text{ Gbps}$):**
   $$T_{\text{RTT}} = \frac{2 \times 1}{220{,}000} \approx 9.091\ \mu\text{s} \implies N_{\min} = 10^9 \times 9.091 \times 10^{-6} \approx 9091\text{ bits} \implies \lceil 9090.91 / 8 \rceil = 1137\text{ B}$$
2. **`Lab 2` Scenario ($d = 1\text{ km}$, $v = 200{,}000\text{ km/s}$, $R = 1\text{ Gbps}$):**
   $$T_{\text{RTT}} = \frac{2 \times 1}{200{,}000} = 10\ \mu\text{s} \implies N_{\min} = 10{,}000\text{ bits} = 1250\text{ B}$$

---

## 3. Layer 2 Changes in `1GbE`

### Theory
To preserve `802.3` compatibility in half-duplex while enabling efficient full-duplex operation, `IEEE 802.3z` introduced 3 core `MAC` changes and 3 complementary standards:

1. **`Carrier Extension` (Half-Duplex):** Appends non-data extension symbols after `FCS` so frames $< 512\text{ B}$ occupy a **`512 byte-time` (`4096 bit-time`) slot time**. Restores $\sim 200\text{ m}$ diameter (max 1 repeater) without changing the $64\text{ B}$ minimum frame. **Drawback:** Severe bandwidth waste on small frames ($64/532 \approx 12.03\%$ efficiency with $H=20\text{ B}$).
2. **`Frame Bursting` (Half-Duplex):** Recovers lost efficiency by transmitting multiple small frames back-to-back in one burst up to **`8192 bytes`**. Only the **1st frame** undergoes `Carrier Extension`; subsequent frames keep the medium via extension symbols during `IFG`. **Drawback:** Request-response client/server traffic rarely queues consecutive small frames.
3. **`IEEE 802.3x` Flow Control (Full-Duplex):** Disables `CSMA/CD`. When a receiver's buffer fills, it sends a **`PAUSE`** frame to the reserved multicast address **`01-80-C2-00-00-01`** (which switches/bridges **do not forward**), halting the sender locally for a specified pause quantum.
4. **Complementary `L2` Standards:** **`802.1p`** (priority / `CoS`), **`802.1Q`** (`VLAN` 4-byte tag), **`802.3ad`** (`Link Aggregation` combining parallel links).
5. **Why `CSMA/CD` is Obsolete Today:** Modern switched `full-duplex` point-to-point links have separate `Tx`/`Rx` paths $\implies$ zero shared contention, zero collisions.

---

## 4. `CoS` vs `QoS` & `RSVP`

### Theory
- **`QoS` (`Quality of Service`, e.g., `ATM`):** Deterministic, **100% guaranteed** end-to-end bandwidth, delay, jitter, and loss (connection-oriented virtual circuits).
- **`CoS` (`Class of Service`, e.g., `1GbE`):** Priority classification (**`best-effort QoS`**) — accepts priority requests **without guaranteeing 100%** delivery under congestion. **`1GbE` provides `CoS`, NOT strict `QoS`**, via `802.1p`, `802.1Q`, and `RSVP`.
- **`RSVP` (`Resource reSerVation Protocol`):** `IETF` signaling protocol supporting `unicast` and `multicast` (`IGMP`) with 3 modes:
  1. **`Best-effort`:** `RSVP` disabled (standard `IP`).
  2. **`Rate-sensitive` (`Guaranteed bit-rate`):** Constant bandwidth (e.g., `ISDN`-like streams).
  3. **`Delay-sensitive`:** Bounded inter-packet delay (e.g., live video/voice conferencing).
- **`Soft-State` & `Tunneling`:** Periodic `Path` (Server $\to$ Client) and `Resv` (Client $\to$ Server) refreshes adapt to `IP` rerouting, but cannot guarantee resources on the new path. Non-`RSVP` routers are bypassed via **`tunneling`** (recording the last `RSVP`-capable node, with no traffic control inside the non-`RSVP` hop).

```mermaid
sequenceDiagram
    participant S as "RSVP Server (Sender)"
    participant R as "Intermediate Routers"
    participant C as "RSVP Client (Receiver)"
    S->>R: "Path (records hops)"
    R->>C: "Path"
    C->>R: "Resv (Reservation Request)"
    R->>S: "Resv"
    S->>C: "Data Flow (Rate / Delay-sensitive)"
```

---

## 5. Ethernet Framing, Overhead & Throughput Calculations

### Theory
Every Ethernet frame on the wire carries **$38\text{ bytes}$** of total overhead around the payload:

| Wire Field | `Preamble` + `SFD` | `Ethernet Header` (`DA+SA+Type`) | `Payload` (`Data/Pad`) | `FCS` (`CRC-32`) | `IFG` (Gap) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Size (`Bytes`) | $8\text{ B}$ ($7+1$) | $14\text{ B}$ ($6+6+2$) | $46\text{--}1500\text{ B}$ | $4\text{ B}$ | $12\text{ B}$ |
| Scope | Physical (`H = 20 B` with `IFG`) | `L2` Frame (`64–1518 B` with `Payload` & `FCS`) | `L3` Packet (`IP`) | `L2` Frame | Physical |

### Visual Breakdown

![1GbE Full-Duplex Throughput vs Frame Size and Half-Duplex Frame Bursting](assets/06_s5_ethernet_efficiency_and_bursting.webp)

### Plug-and-Play Examples (`Exam Style` & `Lab 2`)
1. **Switch Saturation (`64 B` vs `1518 B` with $H = 20\text{ B}$):**
   - `64 B` ($84\text{ B} = 672\text{ bits}$): $10^9 / 672 \approx \mathbf{1{,}488{,}095\text{ pps}}$ ($1.488\text{ Mpps}$).
   - `1518 B` ($1538\text{ B} = 12{,}304\text{ bits}$): $10^9 / 12{,}304 \approx \mathbf{81{,}274\text{ pps}}$ (`L2` TP $= 987.00\text{ Mbps}$; `L3` `1500 B` TP $= 975.29\text{ Mbps}$).
2. **`512 B` Packet Exam Ambiguity (`2025_02_05` Q4):**
   - **Interpretation A (`512 B` includes `14B+4B`):** $L_{\text{payload}} = 494\text{ B}$, $L_{\text{wire}} = 512 + 20 = 532\text{ B} \implies 1000 \times \frac{494}{532} \approx \mathbf{928.57\text{ Mbps}}$.
   - **Interpretation B (`512 B` pure payload):** $L_{\text{wire}} = 512 + 38 = 550\text{ B} \implies 1000 \times \frac{512}{550} \approx \mathbf{930.91\text{ Mbps}}$.
3. **`Jumbo Frame` `9000 B` (`ex07`, `Eth 14+4`, `IP 20`, `TCP 20+12` = $70\text{ B}$ inner headers):**
   - $L_{\text{payload}} = 9000 - 70 = 8930\text{ B}$, $L_{\text{wire}} = 9000 + 20 = 9020\text{ B} \implies \text{Goodput} = 1000 \times \frac{8930}{9020} \approx \mathbf{990.02\text{ Mbps}}$ ($123.75\text{ MB/s}$, $99.00\%$).
4. **`Lab 2` Ex 5 (`M = 64 B`, `E = 512 B`, `k = 10`, `H = 20 B`):**
   - **No $H$:** $F_{\text{ideal}} = 1{,}953{,}125\text{ fps}$, $F_{\text{ext}} = 244{,}140.6\text{ fps}$, $T_{\text{burst}} = 8.704\ \mu\text{s}$, $F_{\text{burst}} = 1{,}148{,}897.1\text{ fps}$.
   - **With $H = 20\text{ B}$:** $F_{\text{ideal,OH}} = 1{,}488{,}095.2\text{ fps}$, $F_{\text{ext,OH}} = 234{,}962.4\text{ fps}$ ($120.30\text{ Mbps}$), $F_{\text{burst,OH}} = \frac{10^{10}}{8(512 + 9\cdot 64 + 10\cdot 20)} \approx \mathbf{970{,}496.9\text{ fps}}$ ($496.89\text{ Mbps}$, $49.69\%$).

---

## 6. `10GbE` (`IEEE 802.3ae`) & `Metro Ethernet`

### Theory
- **Strictly `Full-Duplex`:** `IEEE 802.3ae` (2002) permanently abolishes `CSMA/CD`. Original `802.3ae` is **fiber-only**; later `802.3an` added copper `10GBase-T` (`Cat6` $55\text{ m}$, `Cat6a` $100\text{ m}$) plus short `SFP+` `DAC` Twinax ($7\text{ m}$).

| `10GbE` Standard | `PHY` | Medium & Wavelength | Max Reach | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `10GBase-SR` | `LAN` | `MMF` ($850\text{ nm}$) | $33\text{ m}$ (`OM1`), $82\text{ m}$ (`OM2`), $300\text{ m}$ (`OM3`), $400\text{ m}$ (`OM4`) | Legacy spec $65\text{ m}$; `LC` (`SFP+`) |
| `10GBase-LRM` | `LAN` | `MMF` ($1310\text{ nm}$) | $220\text{ m}$ (`OM1`/`OM2`) | Legacy `MMF` buildings |
| `10GBase-LR` | `LAN` | `SMF` ($1310\text{ nm}$) | $10\text{ km}$ | Standard `SMF` link |
| `10GBase-ER` | `LAN` | `SMF` ($1550\text{ nm}$) | **$40\text{ km}$** | **Longest `10GbE` reach** (`10 Gbps` max) |
| `10GBase-LX4` (`WWDM`) | `LAN` | `MMF` / `SMF` ($4 \times 3.125\text{ Gbps}$ @ $1310\text{ nm}$) | $300\text{ m}$ (`MMF`), $10\text{ km}$ (`SMF`) | 4-wavelength `WWDM` (`8B/10B`, $12.5\text{ Gbaud}$) |
| `10GBase-SW`/`LW`/`EW` | `WAN` | `MMF` $850$ / `SMF` $1310$ / `SMF` $1550\text{ nm}$ | $65\text{ m}$ / $10\text{ km}$ / $40\text{ km}$ | `SONET/SDH OC-192` framing at `PHY` |
| `10GBase-T` | `LAN` | Copper `Cat6` / `Cat6a` | $55\text{ m}$ / $100\text{ m}$ | Later `802.3an` standard (up to $500\text{ MHz}$) |

- **`LAN PHY` vs `WAN PHY`:** `LAN PHY` uses `64B/66B` coding ($10.3125\text{ Gbps}$ line rate for $10\text{ Gbps}$ `MAC`). `WAN PHY` encapsulates Ethernet into **`SONET/SDH OC-192` / `STM-64`** directly at `PHY` ($9.953\text{ Gbps}$ line / $9.58\text{ Gbps}$ payload), avoiding expensive Layer 3 protocol conversion routers.
- **`Metro Ethernet` Services:**
  1. **`E-Line` (`VLL`/`EPVS`):** Point-to-Point virtual leased line.
  2. **`E-LAN` (`VPLS`/`TLS`):** Multipoint-to-Multipoint transparent LAN.
  3. **`E-Tree`:** Point-to-Multipoint rooted tree (hub-and-spoke, no direct leaf-to-leaf traffic).

### Visual Breakdown

![10GbE Media Reach and LAN vs WAN PHY Rates](assets/06_s6_10gbe_media_and_phy_rates.webp)

### Plug-and-Play Example (`Exam Style` — `2024_06` Q1.1)
A datacenter switch port is labeled **`10GBase-ER`**:
- Max throughput: **$10\text{ Gbps}$**.
- Most realistic fiber length among $\{200\text{ m}, 500\text{ m}, 10\text{ km}, 40\text{ km}\}$: **$40\text{ km}$** (`ER` = Extended Reach, $1550\text{ nm}$ `SMF`).

---

## Common Exam Traps Checklist
1. **Forgetting Factor of $2$ in `CSMA/CD`:** Collision detection requires **`RTT` = $2d/v$**, not one-way $d/v$.
2. **Signal Speed $v$ Value:** Always check the prompt — exams usually give $v = 220{,}000\text{ km/s}$ ($1137\text{ B}$), whereas `Lab 2` uses $v = 200{,}000\text{ km/s}$ ($1250\text{ B}$).
3. **Wire Overhead Accounting:** Total Ethernet overhead on the wire is **$38\text{ B}$** ($8\text{ B}$ Preamble + $14\text{ B}$ Hdr + $4\text{ B}$ FCS + $12\text{ B}$ IFG). State explicitly whether a given frame size (e.g., $512\text{ B}$) includes `14B+4B` or is pure payload.
4. **Decimal vs Binary Prefixes:** Network bitrates use decimal prefixes ($1\text{ Gbps} = 10^9\text{ bit/s} = 125\text{ MB/s}$), whereas file sizes like `64 KB` use $1024\text{ B}$.
5. **`CoS` vs `QoS`:** `1GbE` provides **`CoS`** (`best-effort QoS`), **not** deterministic `QoS`.
6. **Source Errata:**
   - `Lectures/03_gigabit_ethernet/02_gigabit_ethernet_10g.pdf` ("LAN Technologies" slide): Incorrectly claims `10GbE` uses `CSMA/CD`. True rule (`IEEE 802.3ae`): **`10GbE` is strictly `full-duplex` with NO `CSMA/CD`**.
   - `Resources/Books/gigabit_ethernet_theory_manual.pdf`: Lists `1514 B` max packet in §2.1.1.1 (omitting `4 B` `FCS`) instead of `1518 B`, and prints typos `"64 and 128 bytes"` (meant `64 and 1518 bytes`) and `"1 billion Bps"` (meant `bps`) in §2.3.
