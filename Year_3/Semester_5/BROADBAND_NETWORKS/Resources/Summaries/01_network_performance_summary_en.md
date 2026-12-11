# Unit 01 Summary: Network Performance, Units & Transport Limits

Fast-learning, plug-and-play reference for broadband network performance metrics, unit hygiene (`SI` vs `IEC`, `bit` vs `byte`), transfer efficiency, Bandwidth-Delay Product (`BDP`), TCP window bottlenecks, and vectorized Python plotting (`Lab 1`).

---

## Quick Formula & Cheat Sheet

| Quantity | Formula | Units | Key Rule / Trap |
| :--- | :--- | :--- | :--- |
| Rate Hierarchy | $G \le R_{\text{eff}} \le R$ | $\text{bps}$ | Goodput excludes headers & retransmissions |
| Goodput | $G = R_{\text{eff}} \cdot \frac{L_{\text{payload}}}{L_{\text{payload}} + L_{\text{overhead}}} \cdot (1 - p_{\text{loss}})$ | $\text{bps}$ | Loss $p_{\text{loss}}$ scales $R_{\text{eff}}$, not $R$ |
| One-Way Latency | $L_{\text{total}} = \frac{d}{v} + \frac{L_{\text{pkt}}}{R} + t_{\text{queue}} + t_{\text{proc}}$ | $\text{s}$ | Fiber $v \approx 2 \times 10^8\text{ m/s}$; $\text{RTT} \approx 2 L_{\text{total}}$ |
| Byte-Rate Conversion | $R_{\text{MB/s}} = \frac{R_{\text{bps}}}{8 \times 10^6}$ | $\text{MB/s}$ (SI) | $1\text{ Gbps} = 125\text{ MB/s}$ |
| Ideal Transfer Time | $T_{\text{ideal}} = \frac{D_{\text{bits}}}{R_{\text{bps}}}$ | $\text{s}$ | Always convert $D$ to bits first ($\times 8$) |
| Real Transfer Time | $T_{\text{real}} = \frac{D}{\eta \cdot R} = \frac{T_{\text{ideal}}}{\eta}$ | $\text{s}$ | $\eta = R_{\text{eff}} / R \in (0, 1]$ |
| Percentage Slowdown | $\text{Slowdown} = \left(\frac{1}{\eta} - 1\right) \times 100\%$ | $\%$ | $\eta = 0.90 \implies +11.11\%$ (not $+10\%$) |
| Bandwidth-Delay Product | $\text{BDP}_{\text{bits}} = R \cdot \text{RTT}$ | $\text{bits}$ | In SI $\text{MB}$: $(R \cdot \text{RTT}) / (8 \times 10^6)$ |
| TCP Window Cap | $R_{\text{TCP,max}} = \min\left(R,\ \frac{8 \cdot \text{RWND}_{\text{bytes}}}{\text{RTT}}\right)$ | $\text{bps}$ | Active whenever $\text{RWND} < \text{BDP}$ |
| Critical RTT | $\text{RTT}_{\text{crit}} = \frac{8 \cdot \text{RWND}_{\text{bytes}}}{R}$ | $\text{s}$ | Window-limited for $\text{RTT} > \text{RTT}_{\text{crit}}$ |

---

## 1. Core Performance Metrics & Latency

### Theory
- **Bandwidth ($R$ or $C$):** Nominal/maximum physical link capacity ($\text{bps}$, $\text{Mbps}$, $\text{Gbps}$). Upper bound on a single link.
- **Throughput ($R_{\text{eff}}$):** Actual achieved transfer rate under real conditions (includes protocol headers, flow control, congestion). $R_{\text{eff}} \le R$.
- **Goodput ($G$):** Net rate of useful application-layer payload delivered to the destination. Excludes protocol headers/trailers (Ethernet, IP, TCP) and retransmissions due to losses/errors.
- **Latency ($L_{\text{total}}$):** End-to-end one-way packet delay, decomposed into four components:
  1. **Propagation ($t_{\text{prop}} = d/v$):** Depends only on distance $d$ and medium speed $v$ ($\approx 2 \times 10^8\text{ m/s}$ in optical fiber). Dominates **WAN** links.
  2. **Transmission / Serialization ($t_{\text{trans}} = L_{\text{pkt}}/R$):** Time to push all packet bits onto the wire. Dominates low-rate **LAN** links or jumbo frames.
  3. **Queuing ($t_{\text{queue}}$):** Router buffer wait time (depends on congestion).
  4. **Processing ($t_{\text{proc}}$):** Header inspection and error checking.
- **Round-Trip Time ($\text{RTT}$):** Time for a packet to reach the receiver and its acknowledgment (`ACK`) to return ($\approx 2 \times L_{\text{total}}$ on symmetric paths).

### Visual Breakdown

![Rate Hierarchy and Latency Breakdown](assets/01_s1_rate_hierarchy_and_latency.webp)

### Plug-and-Play Recipe: Goodput Calculation
**Example:** $R = 50\text{ Mbps}$, measured $R_{\text{eff}} = 42\text{ Mbps}$, packet $= 1500\text{ B}$ ($40\text{ B}$ IP/TCP headers), $5\%$ packet retransmission ($p_{\text{loss}} = 0.05$).
1. Payload: $L_{\text{payload}} = 1500 - 40 = 1460\text{ B}$.
2. Useful fraction: $\frac{1460}{1500} \times (1 - 0.05) = 0.9733 \times 0.95 = 0.9247$.
3. Goodput: $G = 42\text{ Mbps} \times 0.9247 = 38.84\text{ Mbps}$ ($77.67\%$ of nominal $R$).

---

## 2. Data & Rate Unit Conversions

### Theory
Two prefix systems coexist: **Decimal (`SI`)** for network rates and disk/network transfer conventions ($10^3, 10^6, 10^9$), and **Binary (`IEC`)** for OS/RAM/Lab 2 ($2^{10}, 2^{20}, 2^{30}$).

| Prefix | Decimal (`SI`) | Binary (`IEC`) | Difference (`IEC` vs `SI`) |
| :--- | :--- | :--- | :--- |
| Kilo (`K` / `Ki`) | $10^3 = 1{,}000$ | $2^{10} = 1{,}024$ | $+2.40\%$ |
| Mega (`M` / `Mi`) | $10^6 = 1{,}000{,}000$ | $2^{20} = 1{,}048{,}576$ | $+4.86\%$ |
| Giga (`G` / `Gi`) | $10^9 = 1{,}000{,}000{,}000$ | $2^{30} = 1{,}073{,}741{,}824$ | $+7.37\%$ |

**Golden Rules:**
1. Always check lowercase `b` (bit) vs uppercase `B` (byte): $1\text{ B} = 8\text{ bits}$.
2. Network link rates (`kbps`, `Mbps`, `Gbps`) are **always** decimal (`SI`).
3. In broadband exams (and Unit 02 modal bandwidth), `MB/s` means $10^6\text{ B/s} = 8\text{ Mbps}$, unless binary `1 KB = 1024 B` is explicitly stated.

```mermaid
flowchart LR
    A["Data Size D"] -->|"SI (Network): x 10^3, 10^6, 10^9"| B["Bytes (B)"]
    A -->|"IEC (OS/RAM): x 1024, 1024^2, 1024^3"| B
    B -->|"x 8"| C["Bits (b)"]
    C -->|"Divide by Rate R (bps, always SI)"| D["Transfer Time T (s)"]
```

### Plug-and-Play Examples
- **$1\text{ Gbps}$ to $\text{MB/s}$:** $10^9\text{ bit/s} / (8 \times 10^6) = 125\text{ MB/s}$.
- **$80\text{ MB/s}$ download on $500\text{ Mbps}$ link:** $80 \times 8 = 640\text{ Mbps} > 500\text{ Mbps} \implies$ **Insufficient**.
- **Binary $12{,}500\text{ KB/s}$ ($1\text{ KB} = 1024\text{ B}$) to $\text{Mbps}$:** $12{,}500 \times 1024 \times 8 / 10^6 = 102.4\text{ Mbps} > 100\text{ Mbps}$ Fast Ethernet.

---

## 3. Transfer Time & Link Efficiency

### Theory
Real transfers take longer than $T_{\text{ideal}} = D/R$ due to five main causes (`Lab 1 Part A.4`):
1. Protocol overhead (Ethernet/IP/TCP headers, `Preamble`/`IFG`).
2. `TCP` 3-way handshake (`SYN`/`SYN-ACK`/`ACK`) and `Slow Start` (`CWND` ramps up per `RTT`).
3. `ACK` waiting and propagation delay (`RTT`).
4. Congestion, router queuing, jitter, and packet loss/retransmissions.
5. Endpoint bottlenecks (disk `I/O`, `CPU`, competing flows).

With efficiency $\eta = R_{\text{eff}} / R$, the slowdown is non-linear:

$$\text{Slowdown (\%)} = \left(\frac{1}{\eta} - 1\right) \times 100\%$$

### Visual Comparison

![Transfer Time and Non-Linear Slowdown](assets/01_s3_transfer_time_efficiency.webp)

### Lab 1 Reference Table (SI Units, $\eta = 0.90 \implies +11.11\%$ Slowdown)

| File Size | $24\text{ Mbps}$ ($T_{\text{ideal}} / T_{\text{real}}$) | $100\text{ Mbps}$ ($T_{\text{ideal}} / T_{\text{real}}$) | $500\text{ Mbps}$ ($T_{\text{ideal}} / T_{\text{real}}$) | $1000\text{ Mbps}$ ($T_{\text{ideal}} / T_{\text{real}}$) |
| :--- | :--- | :--- | :--- | :--- |
| $100\text{ MB}$ ($800\text{ Mbit}$) | $33.33\text{ s}$ / $37.04\text{ s}$ | $8.00\text{ s}$ / $8.89\text{ s}$ | $1.60\text{ s}$ / $1.78\text{ s}$ | $0.80\text{ s}$ / $0.89\text{ s}$ |
| $1\text{ GB}$ ($8{,}000\text{ Mbit}$) | $333.33\text{ s}$ / $370.37\text{ s}$ | $80.00\text{ s}$ / $88.89\text{ s}$ | $16.00\text{ s}$ / $17.78\text{ s}$ | $8.00\text{ s}$ / $8.89\text{ s}$ |
| $10\text{ GB}$ ($80{,}000\text{ Mbit}$) | $3{,}333.33\text{ s}$ / $3{,}703.70\text{ s}$ | $800.00\text{ s}$ / $888.89\text{ s}$ | $160.00\text{ s}$ / $177.78\text{ s}$ | $80.00\text{ s}$ / $88.89\text{ s}$ |

---

## 4. Bandwidth-Delay Product (`BDP`) & TCP Windowing

### Theory
- **$\text{BDP} = R \cdot \text{RTT}$:** The "pipe capacity" — how many bits/bytes must be simultaneously in flight to keep the link $100\%$ busy.
- **TCP Receive Window (`RWND`):** Maximum unacknowledged bytes the sender can transmit before waiting for an `ACK`.
- **Window-Limited Regime ($\text{RWND} < \text{BDP}$):** The sender exhausts `RWND` before the first `ACK` returns and stalls, leaving the link idle. Maximum throughput drops to:
  $$R_{\text{TCP,max}} = \min\left(R,\ \frac{8 \cdot \text{RWND}_{\text{bytes}}}{\text{RTT}}\right)$$
- **Router Buffer Rule:** Minimum router queue size to absorb TCP bursts is $B_{\text{buffer}} \approx \text{RTT} \cdot C$.
- **Classic TCP vs `RFC 7323`:** Standard $16\text{-bit}$ TCP `Window Size` caps `RWND` at $65{,}535\text{ B}$ ($\approx 64\text{ KiB}$). High-BDP networks ("Long Fat Networks", `LFN`) require `TCP Window Scale` (`RFC 7323`, up to $1\text{ GiB}$).

### Visual Analysis

![BDP and TCP Window Limit](assets/01_s4_bdp_tcp_window_limit.webp)

### Lab 1 Part B Reference ($R = 500\text{ Mbps}$, $\text{RWND} = 1\text{ MB} = 8\text{ Mbit}$)
Critical RTT: $\text{RTT}_{\text{crit}} = \frac{8 \times 10^6\text{ bits}}{500 \times 10^6\text{ bps}} = 16\text{ ms}$.

| $\text{RTT}$ ($\text{ms}$) | $\text{BDP}$ ($\text{bits}$) | $\text{BDP}$ ($\text{MB}$) | Bottleneck | $R_{\text{TCP,max}}$ ($\text{Mbps}$) |
| :--- | :--- | :--- | :--- | :--- |
| $5\text{ ms}$ | $2{,}500{,}000$ | $0.3125\text{ MB}$ | Link-limited ($\text{RWND} \ge \text{BDP}$) | $500\text{ Mbps}$ |
| $20\text{ ms}$ | $10{,}000{,}000$ | $1.2500\text{ MB}$ | Window-limited | $8 / 0.020 = 400\text{ Mbps}$ |
| $50\text{ ms}$ | $25{,}000{,}000$ | $3.1250\text{ MB}$ | Window-limited | $8 / 0.050 = 160\text{ Mbps}$ |
| $100\text{ ms}$ | $50{,}000{,}000$ | $6.2500\text{ MB}$ | Window-limited | $8 / 0.100 = 80\text{ Mbps}$ |

---

## 5. Scientific Python Plotting (`NumPy` & `Matplotlib`)

### Plug-and-Play Template (`Lab 1 Part C` & `Broadcasting`)
- Use vectorized arrays (`np.linspace`) and `broadcasting` (`[:, None]` / `[None, :]`) instead of `for` loops.
- Every plot must include: `xlabel` (with units), `ylabel` (with units), `title`, `grid`, `legend` (for multiple curves), and `tight_layout()` before `savefig()`.

```python
import numpy as np
import matplotlib.pyplot as plt

# Vectorized transfer time curves (1 GB file, 10-1000 Mbps)
rates_mbps = np.linspace(10.0, 1000.0, 500)
t_ideal = (1e9 * 8.0) / (rates_mbps * 1e6)
t_real = t_ideal / 0.90

# 2D BDP grid via broadcasting (R in Mbps, RTT in ms)
r_grid = np.array([100, 500, 1000], dtype=float)[:, None] * 1e6
rtt_grid = np.array([5, 20, 50, 100], dtype=float)[None, :] * 1e-3
bdp_mb = (r_grid * rtt_grid) / 8e6
window_limited = bdp_mb > 1.0  # True for 7 of 12 pairs
```

---

## Common Exam Traps Checklist
1. **`MB/s` vs `Mbps`:** Missing the $\times 8$ or $/ 8$ factor ($125\text{ MB/s} = 1000\text{ Mbps}$).
2. **`SI` vs `IEC` prefixes:** `Lab 1` uses decimal ($1\text{ MB} = 10^6\text{ B}$); `Lab 2`/OS uses binary ($1\text{ KB} = 1024\text{ B}$).
3. **Efficiency slowdown:** $\eta = 0.90$ increases transfer time by $11.11\%$, **not** $10\%$.
4. **Skipping the `RWND < BDP` check:** On high-rate, high-RTT links, TCP is capped at $\text{RWND}/\text{RTT}$ even with zero packet loss.
