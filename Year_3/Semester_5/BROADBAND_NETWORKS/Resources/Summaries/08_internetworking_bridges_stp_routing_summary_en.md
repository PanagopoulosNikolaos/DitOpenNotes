# Unit 08 Summary: Internetworking: Bridges, Spanning Tree & Routing

Fast-learning, plug-and-play reference for `OSI` interconnection devices (`Repeater`/`Hub`, `Bridge`/`Switch`, `Router`, `Gateway`, `Brouter`), `Collision` vs `Broadcast Domains`, `IEEE 802.1D` `Transparent Bridges` (`Self-Learning`, `Filtering`, `Forwarding`, `Flooding`, `Aging`), `Spanning Tree Algorithm` (`STA` `Root Bridge`, `RP`, `DP`, `Blocked`, tie-breaking, failover), minimum-cost `L3` routing (`next_hop`, `OSPF` link cost, asymmetric routing), and `AS` routing hierarchy (`RIP`/`OSPF` `Intra-AS` vs `BGP` `Inter-AS`, `Hot Potato Routing`).

---

## Quick Formula & Cheat Sheet

| Quantity / Rule | Formula / Condition | Units / Scope | Key Rule / Trap |
| :--- | :--- | :--- | :--- |
| Domain Scaling ($K$ `LAN`s) | `Repeater`: $(1,1)$ · `Bridge`: $(K,1)$ · `Router`: $(K,K)$ | $(N_{\text{CD}}, N_{\text{BD}})$ | Bridges/Switches isolate `CD` per port, **never** `BD` |
| Bridge Self-Learning | $\text{MAC\_table}[\text{SA}] = \text{ingress\_port}$ | Port (`P_i`) | **Always execute first** on every incoming frame |
| Bridge Filtering | $\text{MAC\_table}[\text{DA}] = \text{ingress\_port} \implies \text{drop}$ | $0$ ports | Destination is on the same segment; do not forward |
| Bridge Forwarding | $\text{out\_port} = \text{MAC\_table}[\text{DA}] \neq \text{ingress\_port}$ | $1$ port | Send exclusively out the learned destination port |
| Bridge Flooding | $\text{out\_ports} = \text{all\_ports} \setminus \{\text{ingress\_port}\}$ | $m - 1$ ports | Unknown `DA` or `broadcast` (`FF:FF:FF:FF:FF:FF`) |
| `MAC` Table Aging Time | $T_{\text{age}} = 300\text{ s}$ (default `IEEE 802.1D`) | $\text{s}$ | Stale entry causes misforwarding until host transmits or entry expires |
| `STA` Root Path Cost | $C(B) = \min_{p:\ B \to B_{\text{root}}} \sum_{i \in p} c_i,\ C(B_{\text{root}}) = 0$ | Cost | `Root Bridge` = lowest `Bridge ID` (`Priority + MAC`) |
| `STA` `Root Port` (`RP`) | $\text{next}(B) = \arg\min_{v} [c(B,v) + C(v)]$ | Neighbor $v$ | Tie-break: lowest `RPC` $\to$ sender `Bridge ID` $\to$ sender `Port ID` $\to$ local `Port ID` |
| `L3` Min-Cost & `next_hop` | $p^* = \arg\min_p \sum_{e \in p} c(e),\ \text{next\_hop} = \text{first\_after\_src}(p^*)$ | Router | Min **cost** beats min **hops**; `next_hop` is never $D$ unless directly connected |
| `OSPF` Link Cost | $c = \frac{100\text{ Mbps}}{R_{\text{link}}}$ (min $1$) | Cost | Inverse to bandwidth (`RIP` ignores bandwidth, max **$15$ hops**) |
| `Hot Potato Routing` | $g^* = \arg\min_{g \in G_x} C_{\text{intra-AS}}(u \to g)$ | `Gateway` | Pick gateway with lowest **internal** `AS` cost; ignore external cost |

---

## 1. Interconnection Devices & `OSI` Layers

### Theory
- **Interoperability:** Combines **Internetworking** (physical/logical connection of similar or heterogeneous networks along `ES-IS-ES` or `ES-IS-IS-ES` chains) and **Interworking** (protocol translation/cooperation).
- **Bridge Types & Forwarding Modes:**
  - **Local Bridge:** Connects `LAN`s up to $100\text{ m}$ (`back-to-back`).
  - **Remote / `WAN` Bridge:** Connects `LAN`s $> 100\text{ m}$ over a `WAN` backbone.
  - **`MAC` Bridge vs `Switch`:** Classic `MAC` bridges use **Store-and-Forward** (buffer full frame, verify `FCS`), whereas early switches used **Cut-Through** (`on-the-fly`) to reduce latency.

| Device | `OSI` Layer | Data Unit | Primary Function | Collision Domain (`CD`) | Broadcast Domain (`BD`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Repeater / `Hub`** | `L1` (Physical) | `Bit` | Regenerates electrical/optical signals | Extends ($1$ shared) | Extends ($1$ shared) |
| **Bridge / `Switch`** | `L2` (`MAC` sublayer) | `Frame` | Filters & forwards by flat `MAC` address | **Separates** ($1$ per port) | Extends ($1$ shared) |
| **Router** | `L3` (Network) | `Packet` | Connects heterogeneous `L2` via `IP` & routing | **Separates** | **Separates** ($1$ per interface) |
| **Gateway** | `L4`–`L7` (Transport–App) | `Message` | Full protocol stack translation (e.g., `LAN` $\leftrightarrow$ `Mainframe`) | **Separates** | **Separates** |
| **Brouter** | `L2` & `L3` | `Frame` / `Packet` | Routes routable `L3` (`IP`), bridges non-routable `L2` (`LAT`/`NetBEUI`) | **Separates** | Depends on protocol |

### Visual Breakdown

![OSI Collision vs Broadcast Domains and K-Segment Scaling](assets/08_s1_osi_domains_topology.webp)

### Plug-and-Play Examples (`Ex 08.1.2` & `Ex 08.1.3`)
1. **Counting `CD` and `BD` (`Ex 08.1.2`):** $L_1, L_2 \to \text{Hub} \to \text{Bridge } B_1(P_3)$; $L_3 \to P_1$; $L_4 \to P_2$; $B_1(P_4) \to \text{Router } R_1 \to L_5$.
   - **Collision Domains:** `Hub` unifies $L_1 + L_2 + P_3$ into **$1$ `CD`**. $P_1(L_3)$, $P_2(L_4)$, $P_4(B_1\text{–}R_1)$, and $R_1\text{–}L_5$ add $4$ more $\implies N_{\text{CD}} = 5$.
   - **Broadcast Domains:** `Hub` and $B_1$ forward broadcasts across $L_1\text{–}L_4$ ($1$ `BD`); $R_1$ isolates $L_5$ ($1$ `BD`) $\implies N_{\text{BD}} = 2$.
2. **Heterogeneous Buildings ($350\text{ m}$ apart, `IP` + `LAT` + `Mainframe`):** Local repeater fails ($> 100\text{ m}$, merges `CD`/`BD`). Use a remote **`Brouter`** between buildings (routes `IP`, bridges `LAT`) and a **`Gateway`** (`L4–L7`) for the `Mainframe`.

---

## 2. Transparent Bridges (`IEEE 802.1D`)

### Theory
- **Transparency:** End stations are unaware of the bridge (`MAC` addresses are never modified). Unlike `IBM` **Source Routing (`SRB`)** for `Token Ring` (`802.5`, where the sender writes the path in the header), `802.1D` bridges build a dynamic **`MAC` Forwarding Table** `(MAC -> Port, Timestamp)` automatically. (`SRT` bridges support both, but pure `SRB` cannot mix with `STA` bridges.)
- **Aging (`300 s` default):** Entries expire if no frame is received from `SA` within $T_{\text{age}}$, preventing stale entries when hosts move.
- **Strict 4-Rule Execution Order** on frame `(SA, DA)` arriving at `ingress_port`:

```mermaid
flowchart LR
    F["Frame (SA, DA) on ingress_port"] --> L["1. Self-Learn: MAC[SA] = ingress_port"]
    L --> C{"2. DA == Broadcast or DA not in MAC_table?"}
    C -- "Yes" --> FL["Flood: all_ports minus ingress_port"]
    C -- "No" --> S{"3. MAC[DA] == ingress_port?"}
    S -- "Yes" --> DR["Filter (Drop): same segment"]
    S -- "No" --> FW["Forward: out_port = MAC[DA]"]
```

### Visual Breakdown

![Transparent Bridge Self-Learning and 4-Frame Trace (Lab 3 Ex 4)](assets/08_s2_bridge_learning_trace.webp)

### Plug-and-Play Examples (`Lab 3 Ex 4` & `Ex 08.2.5`)
1. **4-Frame Trace (`Lab 3 Ex 4`, ports `P1, P2, P3`, empty table):**
   - `(1) A -> B on P1`: Learn `A -> P1`; `B` unknown $\to$ **Flood** `{P2, P3}`.
   - `(2) C -> A on P2`: Learn `C -> P2`; `A` at `P1 != P2` $\to$ **Forward** `P1`.
   - `(3) B -> C on P3`: Learn `B -> P3`; `C` at `P2 != P3` $\to$ **Forward** `P2`.
   - `(4) A -> C on P1`: Refresh `A -> P1`; `C` at `P2 != P1` $\to$ **Forward** `P2`. Final table: `{A: P1, C: P2, B: P3}`.
2. **Station Move & Aging Trap (`Ex 08.2.5`, $T_{\text{age}} = 300\text{ s}$):**
   - Host `A` moves from `P1` to `P3` silently at $t=100\text{ s}$. At $t=120\text{ s}$, `B -> A` is **misforwarded to `P1`** (entry not expired).
   - Once `A` transmits from `P3` ($t=150\text{ s}$), `MAC[A]` updates immediately to `P3`. If `A` stays silent until $t=320\text{ s}$ ($>300\text{ s}$), `A` ages out $\to$ `B -> A` **floods** to `{P1, P3}` and succeeds.

---

## 3. Spanning Tree Algorithm (`STA`, `IEEE 802.1D`)

### Theory
Redundant `L2` links create physical loops. Because `L2` frames have **no `TTL`**, loops cause **broadcast storms** and **`MAC` table instability**. `STA` exchanges **`BPDU`** frames to prune loops into a single loop-free spanning tree:
1. **`Root Bridge` ($B_{\text{root}}$):** Bridge with the **lowest `Bridge ID`** (`Priority` + `MAC`). All its ports are `Designated Ports` (`DP`), $C(B_{\text{root}}) = 0$.
2. **`Root Port` (`RP`):** Exactly **one** per non-root bridge — the port offering the minimum **`Root Path Cost` (`RPC`)** to $B_{\text{root}}$:
   $$C(B) = \min_{v \in \text{neighbors}(B)} \big[c(B, v) + C(v)\big], \qquad \text{next}(B) = \arg\min_{v} \big[c(B, v) + C(v)\big]$$
3. **`Designated Port` (`DP`):** Exactly **one** per `LAN` segment/link — on the bridge with the lower `RPC` toward $B_{\text{root}}$.
4. **`Blocked Port` (`BLK`):** Any port that is neither `RP` nor `DP`. Drops data frames, but **listens to `BPDU`s** for automatic failover.
- **`IEEE 802.1D` Tie-Breaking Order:** (1) Lowest `RPC` $\to$ (2) Lowest sender **`Bridge ID`** $\to$ (3) Lowest sender `Port ID` $\to$ (4) Lowest local `Port ID`.

### Visual Breakdown

![Spanning Tree Lab 3 Ex 5 and Link-Cut Reconvergence](assets/08_s3_spanning_tree_lab3_and_failover.webp)

### Plug-and-Play Examples (`Lab 3 Ex 5` & `Ex 08.3.5`)
1. **4-Bridge Graph (`Lab 3 Ex 5`, `B1` = Root, `B1-B2=4`, `B1-B3=10`, `B2-B3=3`, `B2-B4=8`, `B3-B4=2`):**
   - $C(B_1) = 0$.
   - $C(B_2) = 4$ (`next = B1`).
   - $C(B_3) = \min(10, 4+3) = 7$ (`next = B2`).
   - $C(B_4) = \min(4+8, 7+2) = 9$ (`next = B3`).
   - **Port Roles:** Active links (`DP`–`RP`): `B1–B2`, `B2–B3`, `B3–B4`. Blocked links (`DP`–`BLK`): `B1–B3` (`B3` blocked), `B2–B4` (`B4` blocked).
2. **Failover when `B2–B3` is cut (`Ex 08.3.5`):**
   - $C'(B_3) = \min(10,\ 2+8+4) = 10$ (`next = B1`, `B3` port to `B1` transitions `BLK` $\to$ `RP`).
   - $C'(B_4) = \min(4+8,\ 10+2) = 12$ (**Tie!** $12 = 12$). By `Bridge ID` ($B_2 < B_3$), `B4` picks **`B2`** (`next = B2`, `B4` port to `B2` becomes `RP`, and `B4` port to `B3` becomes `BLK`).

---

## 4. Minimum-Cost `L3` Routing & `Next Hop`

### Theory
- **Control Plane (`Routing`):** Protocols (`RIP`, `OSPF`, `BGP`) compute optimal paths on weighted graph $G=(V,E)$.
- **Data Plane (`Forwarding`):** Router consults its local **Forwarding Table** `(Dest Prefix -> next_hop, Out Interface)`. It stores **only the immediate next router** (`next_hop`), never the full path.

| Criterion | Bridge / Switch (`Layer 2`) | Router (`Layer 3`) |
| :--- | :--- | :--- |
| **Addressing** | Flat $48\text{-bit}$ `MAC` | Hierarchical `IP` prefixes (network + subnet + host) |
| **Scope** | Single `LAN` / `Broadcast Domain` | Interconnects distinct networks; **isolates `BD`s** |
| **Loop Prevention** | `STA` (blocks redundant links) | Shortest-path algorithms (`OSPF`/`RIP`) + packet `TTL` |
| **Table Build** | `Self-Learning` (`MAC -> Port`) | Dynamic routing (`IP Prefix -> next_hop / Interface`) |

### Visual Breakdown

![Minimum-Cost L3 Routing (Lab 3 Ex 6) and Asymmetric Routing](assets/08_s4_l3_routing_vs_hops.webp)

### Plug-and-Play Examples (`Lab 3 Ex 6`, `Ex 08.4.3`, `Ex 08.4.4`)
1. **Min-Cost vs Min-Hops (`Lab 3 Ex 6`):** Paths from `R1` to `D`: `R1–R2–D` ($3+7=10$), `R1–R3–D` ($6+2=8$), `R1–R2–R3–D` ($3+2+2=7$).
   - **Result:** $p^* = \text{R1–R2–R3–D}$ (cost **$7$**, even though it has $3$ hops vs $2$), and **`next_hop` = `R2`**.
2. **`OSPF` Bandwidth-Inverse Cost (`Ex 08.4.3`):** $c = 100\text{ Mbps} / R_{\text{link}}$.
   - $p_1$: $10\text{ Mbps} + 100\text{ Mbps} \implies 10 + 1 = 11$.
   - $p_2$: $50\text{ Mbps} + 50\text{ Mbps} + 100\text{ Mbps} \implies 2 + 2 + 1 = 5$. Winner: $p_2$ (`next_hop = R3`).
3. **Asymmetric Routing (`Ex 08.4.4`):** Directed costs `R1->R2=2`, `R2->R3=3`, `R1->R3=7`, `R3->R1=1`, `R2->R1=8`, `R3->R2=3`. Forward `R1->R3` takes `R1->R2->R3` (cost $5 < 7$); return `R3->R1` takes direct `R3->R1` (cost $1 < 11$).

---

## 5. Autonomous Systems (`AS`) & Routing Hierarchy

### Theory
Flat global routing does not scale to millions of destinations. Networks are grouped into **Autonomous Systems (`AS`)** under common administrative control, connected at their edges by **Gateway / Border Routers**:

```mermaid
flowchart LR
    subgraph AS1["AS1 (OSPF)"]
        R1d["1d"] --- R1c["1c (Gateway)"]
        R1d --- R1b["1b (Gateway)"]
    end
    subgraph AS3["AS3 (RIP)"]
        R3a["3a (Gateway)"] --- R3b["3b"]
    end
    subgraph AS2["AS2 (OSPF)"]
        R2a["2a (Gateway)"] --- R2b["2b"]
    end
    R1c ---|"BGP (Inter-AS)"| R3a
    R1b ---|"BGP (Inter-AS)"| R2a
```

| Tier | Protocol | Algorithm & Metric | Key Characteristics |
| :--- | :--- | :--- | :--- |
| **`Intra-AS` (`IGP`)** | **`RIP`** | `Distance Vector` — `hop count` | Max **$15$ hops** ($16 = \infty$); ignores link bandwidth |
| **`Intra-AS` (`IGP`)** | **`OSPF`** | `Link State` (`Dijkstra`) — min link cost | Bandwidth-aware, fast convergence, hierarchical `Areas` |
| **`Inter-AS` (`EGP`)** | **`BGP`** | `Path Vector` — `AS-PATH` & policies | Advertises external prefix reachability across `AS` boundaries |

- **`Hot Potato Routing`:** When external prefix $x$ is reachable via multiple gateways $G_x$, internal router $u$ picks the gateway with the **minimum `Intra-AS` cost** ($g^* = \arg\min_{g \in G_x} C_{\text{intra-AS}}(u \to g)$), offloading the packet from its own `AS` as fast as possible regardless of external `AS` costs.

### Visual Breakdown

![Hot Potato Routing Before and After Internal Link Cut](assets/08_s5_hot_potato_routing.webp)

### Plug-and-Play Examples (`Ex 08.5.3`–`08.5.5`)
1. **`RIP` vs `OSPF` (`Ex 08.5.3`):** An enterprise `AS` with $18$-hop paths and mixed $10\text{ Mbps}/10\text{ Gbps}$ links must reject `RIP` (exceeds $15$-hop limit and ignores bandwidth) and use `OSPF`.
2. **`Hot Potato` & Link Cut (`Ex 08.5.4`–`08.5.5`):** Router `1d` reaches `x` via `1b` (`I3`, internal cost $5$, `AS2` external cost $2$) or `1c` (`I1`, internal cost $4$, `AS3` external cost $10$).
   - **Initial:** `1d` picks **`1c` (`I1`)** because $4 < 5$ (external costs ignored).
   - **After `1d -> 1c` cut:** Path to `1c` reroutes via `1a` (`2 + 5 = 7`). Now $5 < 7$, so `1d` switches to **`1b` (`I3`)**.

---

## Common Exam Traps & `Lab 3` Checklist

- **Trap 1 (`CD` vs `BD`):** Bridges/Switches split `Collision Domains`, **never** `Broadcast Domains`. Only Routers split `Broadcast Domains`.
- **Trap 2 (Self-Learning Order):** Always record `MAC[SA] = ingress_port` **before** checking `DA` for filtering/forwarding/flooding.
- **Trap 3 (`L3` Cost vs Hops):** In `OSPF`/min-cost routing, a $3$-hop path can beat a $2$-hop path (`Lab 3 Ex 6`: $3+2+2=7 < 6+2=8$).
- **Trap 4 (`next_hop` Identity):** `next_hop` is the **first router after the source** on $p^*$, never the final destination $D$ (unless directly attached).
- **Trap 5 (`STA` Tie-Break):** Equal `Root Path Cost` breaks by lowest **sender `Bridge ID`**, then sender `Port ID`, then local `Port ID`.
- **`Lab 3` Mapping:** Ex 4 $\to$ Bridge trace (`Sec. 2`), Ex 5 $\to$ `STA` (`Sec. 3`), Ex 6 $\to$ `L3` min-cost & `next_hop` (`Sec. 4`).
