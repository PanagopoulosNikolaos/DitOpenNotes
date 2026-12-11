---
markmap:
  colorFreezeLevel: 2
  initialExpandLevel: 2
  maxWidth: 300
---

# Broadband Networks (506) — Exams, Labs & Project Mindmap

* **Broadband Networks (Ευρυζωνικά Δίκτυα — Exams, Labs & Project)**
  * **01 — Network Performance, Units & Transport Limits (Lab 1)**
    * **Core Performance Metrics**
      * Bandwidth — nominal/maximum link transmission capacity in $\text{bps}$
      * Throughput — actual achieved data transfer rate over a link or path
      * Goodput — useful application-layer payload rate excluding protocol headers and retransmissions
      * Latency — end-to-end time required for signal propagation, transmission, queuing, and processing
      * Round-Trip Time (`RTT`) — time for a signal or packet to travel to destination and back
    * **Data & Rate Unit Conversions**
      * Decimal storage units (Lab 1) — $1\text{ MB} = 10^6\text{ bytes}$, $1\text{ GB} = 10^9\text{ bytes}$
      * Binary storage units (Lab 2) — $1\text{ KB} = 1024\text{ bytes}$, $1\text{ byte} = 8\text{ bits}$
      * Decimal link rates — $1\text{ Mbps} = 10^6\text{ bit/s}$, $1\text{ Gbps} = 10^9\text{ bit/s}$
      * Byte-rate conversion — $1\text{ Gbps} = 10^9 / 8 = 125{,}000{,}000\text{ B/s} = 125\text{ MB/s}$
    * **Transfer Time & Link Efficiency**
      * Ideal transfer time — $T_{\text{transfer}} = D / R$ with file size $D$ in bits and rate $R$ in $\text{bit/s}$
      * Effective throughput — $R_{\text{eff}} = \eta \cdot R$ where $\eta \in (0,1]$ is efficiency
      * Real transfer time — $T_{\text{real}} = D / (\eta R) = T_{\text{ideal}} / \eta$
      * Percentage slowdown — $(T_{\text{real}} - T_{\text{ideal}}) / T_{\text{ideal}} \times 100\% = (1/\eta - 1) \times 100\%$
      * Real-world gap causes — protocol headers, TCP slow start, ACKs, propagation RTT, congestion, packet loss
    * **Bandwidth-Delay Product (`BDP`) & TCP Windowing**
      * `BDP` formula — $\text{BDP} = R \cdot \text{RTT}$ (bits in flight needed to fill the pipe)
      * Byte conversion — $\text{BDP}_{\text{bytes}} = (R \cdot \text{RTT}) / 8$, $\text{BDP}_{\text{MB}} = \text{BDP}_{\text{bytes}} / 10^6$
      * TCP receive window limit — $R_{\max} \le \text{RWND} / \text{RTT}$ when window size $\text{RWND} < \text{BDP}$
      * Bottleneck condition — if $\text{RWND} = 1\text{ MB}$ at $500\text{ Mbps}$, bottleneck starts when $\text{BDP} > 1\text{ MB}$ ($\text{RTT} > 16\text{ ms}$)
    * **Scientific Python Plotting (Labs & Project)**
      * Vectorized calculations — `numpy` arrays for rate sweeps and parameter grids
      * Curve visualization — `matplotlib.pyplot` with clear `xlabel`/`ylabel` (with units), `title`, `grid`, and `legend`
  * **02 — Optical Fiber Physics & Transmission Windows**
    * **Fiber Structure & Light Propagation**
      * Core (Πυρήνας) — inner high-refractive-index glass guiding light
      * Cladding (Επένδυση) — surrounding lower-index glass ($125\ \mu\text{m}$ standard outer diameter)
      * Buffer & Jacket — primary coating, secondary buffer (loose tube, tight buffer, ribbon), and outer protective sheath
      * Physical mechanism — total internal reflection when incidence angle exceeds critical angle
    * **Fiber Categories (`SMF` vs `MMF`)**
      * Single-Mode Fiber (`SMF`) — narrow core ($8\text{--}10\ \mu\text{m}$, standard $9/125\ \mu\text{m}$), single propagation mode
        * Advantages — negligible modal dispersion, ultra-high bandwidth, lowest attenuation, long-haul distances ($>10\text{--}80\text{ km}$)
        * Dispersion-shifted `SMF` — $4\text{--}8/125\ \mu\text{m}$ core engineered to minimize dispersion near $1550\text{ nm}$
      * Multimode Fiber (`MMF`) — wider core ($50/125\ \mu\text{m}$ or $62.5/125\ \mu\text{m}$), multiple propagation modes
        * Advantages — easier alignment/coupling, compatible with low-cost `LED` sources, lower transceiver/connector cost
        * Step-index vs Graded-index — graded-index ($50/125$, $62.5/125$) reduces intermodal pulse spreading
        * `MMF 50/125` vs `62.5/125` — $50\ \mu\text{m}$ core yields higher modal bandwidth ($500\text{ vs }200\text{ MHz}\cdot\text{km}$ at $850\text{ nm}$)
    * **Attenuation & Decibel Mathematics**
      * Attenuation in $\text{dB}$ — $A_{\text{dB}} = -10\log_{10}(P_{\text{out}}/P_{\text{in}}) = 10\log_{10}(P_{\text{in}}/P_{\text{out}})$
      * Power retention fraction — $\eta_P = P_{\text{out}}/P_{\text{in}} = 10^{-L_{\text{total}}/10}$
      * Absolute power in $\text{dBm}$ — $P_{\text{dBm}} = 10\log_{10}(P_{\text{mW}}/1\text{ mW})$, where $0\text{ dBm} = 1\text{ mW}$ and $1\ \mu\text{W} = -30\text{ dBm}$
      * Specific attenuation — $\alpha = A_{\text{dB}} / L_{\text{km}}$ measured in $\text{dB/km}$ (exponential decay $P(L) = P_0 \cdot 10^{-\alpha L / 10}$)
      * Unit hygiene — $\text{dBm}$ denotes absolute power; subtracting two $\text{dBm}$ values gives a relative difference in $\text{dB}$
    * **Optical Emission Windows & `ITU-T` Bands**
      * Three low-attenuation windows — $1\text{st}$ window $\approx 850\text{ nm}$ ($800\text{--}890\text{ nm}$), $2\text{nd}$ window $\approx 1310/1320\text{ nm}$, $3\text{rd}$ window $\approx 1550\text{ nm}$
      * `ITU-T` standardized bands — `850 Band` ($810\text{--}890\text{ nm}$), `O` ($1260\text{--}1360$), `E` ($1360\text{--}1460$, water peak at $1383\text{ nm}$), `S` ($1460\text{--}1530$), `C` ($1530\text{--}1565$, erbium window), `L` ($1565\text{--}1625$), `U` ($1625\text{--}1675\text{ nm}$)
      * Window trade-offs — $850\text{ nm}$ highest loss ($\sim 2.4\text{--}3.0\text{ dB/km}$), $1310\text{ nm}$ near-zero chromatic dispersion ($\sim 0.35\text{ dB/km}$), $1550\text{ nm}$ minimum attenuation ($\sim 0.22\text{ dB/km}$)
    * **Modal Bandwidth & Bitrate Limits**
      * Definition — $\text{BW}_{\text{modal}}$ in $\text{MHz}\cdot\text{km}$ specifies maximum signal frequency over $1\text{ km}$ of `MMF`
      * Empirical LAN rule — $R_{\max}\ (\text{MB/s}) = \frac{\text{BW}\ (\text{MHz}\cdot\text{km})}{2 \cdot L\ (\text{km})}$
      * Inverse-distance scaling — solving for distance gives $L\ (\text{km}) = \frac{\text{BW}\ (\text{MHz}\cdot\text{km})}{2 \cdot R\ (\text{MB/s})}$
      * Caveat — assumes zero dispersion and degrades if $L$ increases
    * **Losses & Dispersion Mechanisms**
      * Intrinsic absorption & Rayleigh scattering — fundamental material attenuation scaling inversely with $\lambda^4$
      * Macrobending loss — sharp installation bends causing light rays to escape core into cladding
      * Microbending loss — microscopic core deformations from cable manufacturing or crush stress
      * Modal vs Chromatic dispersion — intermodal path differences in `MMF` vs wavelength-dependent velocity in `SMF`
  * **03 — Optical Components, Amplifiers & `WDM` Networks**
    * **Optical Light Sources (`LED` vs `Laser`)**
      * `LED` (Light Emitting Diode) — incoherent source for `MMF`, short distances, rates $< 1\text{ Gbps}$, $850\text{ nm}$ and $1300/1310\text{ nm}$ windows
        * Advantages — long operational lifetime, low cost, immune to temperature variations
      * `Laser` (Light Amplification by Stimulated Emission of Radiation) — coherent focused beam via cavity mirrors for `SMF` and high-speed `MMF`, supports $\ge 1\text{--}10+\text{ Gbps}$
        * Tuning methods — mechanical, acousto-optic, electro-optic, injection-current tuning
    * **Optical Receivers & Sensitivity Scaling**
      * Function — opto-electrical conversion from optical power to electrical current/voltage
      * Responsivity — $\mathcal{R} = (\eta \cdot \lambda_{\text{nm}}) / 1240\ (\text{A/W})$
      * `PIN` photodiode — simple, reliable, no internal gain, bandwidth $10\text{--}20\text{ MHz}$ (standard) or higher, no high-voltage bias
      * `APD` (Avalanche Photodiode) — internal avalanche gain ($0.5\text{--}100\text{ A/W}$), higher sensitivity and bandwidth, requires high voltage and temperature stabilization, higher cost
      * Receiver sensitivity — minimum average received power $S_R$ ($\text{dBm}$) required for target `BER` at bit rate $R$
      * Bit-rate scaling formula — $S_{R'}(\text{dBm}) = S_R(\text{dBm}) + 10\log_{10}(R' / R)$ (higher rate requires higher power, i.e. less negative $\text{dBm}$)
    * **Couplers, Amplifiers & Multiplexers**
      * Optical couplers/splitters — passive power dividers ($50\text{:}50$, $90\text{:}10$, $1\text{:}32$, $1\text{:}64$) or combiners
      * Optical amplifiers — amplify optical signals directly in optical domain without O/E/O conversion
        * `EDFA` (Erbium-Doped Fiber Amplifier) — amplifies $1550\text{ nm}$ `C`-band (`1530--1565 nm`) via Erbium-68 ions pumped by laser
        * `SOA` (Semiconductor Optical Amplifier) — compact semiconductor gain medium, lower gain/higher noise than `EDFA`
        * `Raman` amplifier — uses transmission fiber itself via stimulated Raman scattering for distributed/in-line/booster/pre-amp gain
      * `OADM` (Optical Add-Drop Multiplexer) — selectively drops and/or adds specific $\lambda_i$ channels while passing other wavelengths through
        * Topology & variants — typically deployed in optical ring topologies (and linear WDM paths); fixed-wavelength vs reconfigurable/dynamic (`ROADM`)
        * Amplifier vs `OADM` — amplifier boosts all wavelengths indiscriminately; `OADM` performs wavelength-selective extraction and insertion
      * `OXC` (Optical Cross-Connect) & Optical Switches — static/dynamic lightpath provisioning ($\text{ms}$), protection switching ($\mu\text{s}$), high-speed switching
    * **`WDM`, `CWDM` & `DWDM` Comparison**
      * `WDM` principle — multiplexes multiple independent $\lambda_i$ channels onto a single optical fiber
      * `CWDM` (Coarse WDM, `ITU-T G.694.2` / `G.695`) — $20\text{ nm}$ channel spacing across $1270\text{--}1610\text{ nm}$ ($18$ channels), targets $40\text{--}80\text{ km}$ metro/campus links
        * Economic advantage — ~30% cheaper than `DWDM` using uncooled `DFB` lasers, looser wavelength control, cheaper passive mux/demux, smaller PCB footprint
        * Limitation — wavelengths fall outside `EDFA` amplification band (`C`-band), limiting amplified ultra-long-haul reach
      * `DWDM` (Dense WDM, `ITU-T G.694.1`) — tight channel spacing ($\le 1.6\text{ nm}$ or $100\text{ GHz} \approx 0.8\text{ nm}$ around $1552.52\text{ nm}$), $32\text{--}160+$ channels reaching $\text{Tbps}$ capacity
        * Strengths — compatible with `EDFA` (`C`/`L` bands) for $>80\text{--}300+\text{ km}$ long-haul links, massive capacity scaling
        * Selection rule — choose `CWDM` for small campus or cost-sensitive $\le 40\text{--}80\text{ km}$ links; choose `DWDM` for high-channel-count or `EDFA`-amplified long-haul backbones
    * **Optical Backbone Evolution & `SONET` Rates**
      * Tier reduction — 4-tier (`IP/ATM/SONET/WDM`) $\to$ 3-tier (`IP+MPLS/ATM/WDM`) $\to$ 2-tier (`IP+MPLS Service Layer` over `Optical Transport Layer`)
      * `SONET` Optical Carrier (`OC-n`) formula — $R_{\text{OC-}n} = n \times 51.84\text{ Mbps}$
      * Key rates — `OC-1` $= 51.84\text{ Mbps}$, `OC-3` $= 155.52\text{ Mbps}$, `OC-12` $= 622.08\text{ Mbps}$, `OC-48` $= 2.488\text{ Gbps}$, `OC-192` $= 9.953\text{ Gbps}$
  * **04 — Optical Link Design & Power Budget Engineering**
    * **Link Loss Accounting**
      * Fiber propagation loss — $L_{\text{fiber}} = \alpha \cdot d$ ($\text{dB}$)
      * Connection losses — $L_{\text{conn}} = N_s L_s + N_c L_c$ for $N_s$ splices and $N_c$ connectors
      * Total link loss — $L_{\text{total}} = \alpha d + N_s L_s + N_c L_c + L_{\text{other}}$
      * Standard course loss table — $850\text{ nm MM}$ ($50\ \mu\text{m}: 2.40\text{ dB/km}$, $62.5\ \mu\text{m}: 3.00\text{ dB/km}$, splice $0.1\text{ dB}$), $1300\text{ nm MM}$ ($0.70/0.75\text{ dB/km}$, splice $0.1\text{ dB}$), $1310\text{ nm SM}$ ($0.35\text{ dB/km}$, splice $0.01\text{ dB}$), $1550\text{ nm SM}$ ($0.22\text{ dB/km}$, splice $0.01\text{ dB}$), all connectors $0.75\text{ dB}$
    * **Power Budget & System Margin**
      * Available power budget — $B = P_{\text{tx,min}}(\text{dBm}) - P_{\text{rx,min}}(\text{dBm})$ in $\text{dB}$
      * Adequacy condition — $L_{\text{total}} + M_{\text{sys}} \le B$ where $M_{\text{sys}}$ is safety/aging margin (typically $3\text{ dB}$)
      * Maximum allowable fiber loss — $L_{\text{fiber,max}} = B - M_{\text{sys}} - N_s L_s - N_c L_c$
      * Maximum link distance — $d_{\max} = \frac{B - M_{\text{sys}} - N_s L_s - N_c L_c}{\alpha}$ (higher conservative $\alpha$ yields shorter safe $d_{\max}$)
      * Receiver overload check — verify $P_{\text{rx}} = P_{\text{tx,max}} - L_{\text{total}} \le P_{\text{rx,overload}}$
  * **05 — Optical Field Testing, Splicing & Fault Diagnostics (Lab Test 1)**
    * **Optical Cable Types & Selection**
      * Indoor vs Rack cables — tight-buffered distribution cables, flexible patch cords, and pigtails
      * Outdoor deployments — `Duct` cables (conduits), `Aerial` cables (poles), `Direct Burial` cables (underground trenches/ducts with water-blocking thixotropic gel & steel armor), `Submarine` cables
      * Strength & protection — metallic (central steel wire) or non-metallic (aramid/Kevlar) strength members, corrugated steel tape rodent protection
    * **Optical Connectors & Ferrule Polishing**
      * `ST` (Straight Tip) — round bayonet-lock connector
      * `SC` (Subscriber Connector) — square push-pull profile
      * `LC` (Lucent Connector) — small-form-factor square profile with integrated latch clip
      * `MU` (Miniature Unit) — miniature square profile with clip, smaller than `SC`
      * `FC` (Ferrule Connector) — round threaded screw-on connector suited for high-vibration `SMF` environments
      * `MT-RJ` — dual-fiber small form factor with clip
      * Ferrule contact geometry — `UPC` (Ultra Physical Contact, flat/domed end-face contact) vs `APC` (Angled Physical Contact, $8^\circ$ angled contact minimizing back-reflection; superior return loss to `UPC`); `PAC` is invalid
    * **Fiber Splicing & Splicer Specifications**
      * Preparation workflow — cable jacket stripping, buffer/coating removal, surface cleaning, precision cleaving (scribe & break)
      * Mechanical splicing — V-groove alignment with refractive-index-matching epoxy/gel; higher insertion loss ($\sim 0.2\text{ dB}$) and reflection
      * Fusion splicing — electric-arc melting of two fiber ends; lower insertion loss ($0.1\text{--}0.15\text{ dB}$ or $0.01\text{--}0.1\text{ dB}$), virtually no reflection losses ($-45\text{ to }-55\text{ dB}$), mechanically protected in splice tray
      * Intrinsic vs Extrinsic splice losses — Fresnel reflection/core mismatch vs dust/misalignment
      * Splicer purchasing specs — compatible fiber types/counts, splice loss estimation, return loss, magnification/inspection method, result storage, power supply (NOT connector type identification)
    * **`OTDR` Operating Principles & Capabilities**
      * Physical mechanism — injects short laser pulses and measures backscattered light from Rayleigh scattering plus Fresnel reflections vs round-trip time
      * Distance mapping — $d = \frac{c \cdot t}{2 \cdot \text{IOR}}$ (accuracy depends critically on correct Index of Refraction $\text{IOR} \approx 1.468$)
      * Measurable parameters — total link attenuation, $\text{dB/km}$ slope, connector insertion/return loss, splice loss, absolute fiber length, macro/micro-bending, break/fault distance
      * Non-measurable functions — cannot detect or measure optical signal amplification or optical signal splitting/branching directly as a passive splitter function
      * `OTDR` specifications — dynamic/distance range (MMF/SMF), two-point resolution (improves with narrower pulse width), `Dead Zone` (`Νεκρή Ζώνη`, initial distance $\sim 20\text{--}25\text{ m}$ where reflections saturate receiver and prevent accurate measurements)
      * `OTDR` trace anomalies — `Power Increase` ("gainer" step up between points A and B) indicates splice between fibers with different backscatter/mode-field diameter/NA; requires bidirectional averaging for true loss
    * **Visual Fault Locator (`VFL`) & Optical Power Meter**
      * `VFL` mechanism — injects visible red laser/LED light into fiber because normal IR ($850\text{--}1550\text{ nm}$) is invisible
      * `VFL` capabilities — visually reveals breaks, sharp bends, faulty connectors, fiber continuity/polarity inside cabinets and `OTDR` dead zones
      * `VFL` limitation — cannot numerically measure distance to a fault/leak
      * Power meter — calibrated at $850/1300/1550\text{ nm}$ for end-to-end insertion loss ($\text{mW}$, $\text{dBm}$, $\text{dB}$) via reference + measurement patch leads
  * **06 — Gigabit & 10-Gigabit Ethernet (`1GbE` / `10GbE`)**
    * **`1GbE` Architecture & Physical Media**
      * Standards — `IEEE 802.3z` (fiber & shielded copper, 1998) and `IEEE 802.3ab` (`1000Base-T` over Cat5 UTP)
      * `1000Base-SX` — short-wave $850\text{ nm}$ laser over `MMF` ($62.5\ \mu\text{m}: 220\text{--}275\text{ m}$, $50\ \mu\text{m}: 500\text{--}550\text{ m}$)
      * `1000Base-LX` — long-wave $1310\text{ nm}$ laser over `MMF` ($550\text{ m}$) and `SMF` ($5\text{ km}$, longest `1GbE` IEEE reach)
      * `1000Base-CX` — $150\text{ }\Omega$ shielded copper twinax cable, max $25\text{ m}$ (short rack interconnects)
      * `1000Base-T` — 4-pair $100\text{ }\Omega$ Cat5/Cat5e UTP copper up to $100\text{ m}$; most widely deployed `1GbE` standard today
    * **Half-Duplex `CSMA/CD` & Minimum Frame Size**
      * Collision detection condition — transmitter must stay transmitting until worst-case round-trip signal returns: $T_{\text{tx}} \ge T_{\text{RTT}} = 2 \cdot T_{\text{prop}} = 2d / v$
      * Minimum frame size formula — $N_{\min,\text{bits}} = R \cdot \frac{2d}{v}$, $N_{\min,\text{bytes}} = N_{\min,\text{bits}} / 8$
      * Classic example — at $R = 1\text{ Gbps}$, $d = 1\text{ km}$, $v = 220{,}000\text{ km/s}$, $T_{\text{RTT}} \approx 9.091\ \mu\text{s}$ $\Rightarrow N_{\min} \approx 9091\text{ bits} \approx 1137\text{ bytes}$ (exceeds $64\text{ B}$ standard minimum!)
      * Implication — standard $64\text{-byte}$ frames without slot expansion would shrink `1GbE` collision domain to $\sim 20\text{ m}$
    * **Layer 2 Changes in `1GbE`**
      * `Carrier Extension` — pads frames $< 512\text{ bytes}$ with extension symbols up to $512\text{ byte-times}$ ($4096\text{ bit-times}$) in half-duplex so `CSMA/CD` reaches $\sim 200\text{ m}$ (high overhead on small frames)
      * `Frame Bursting` — transmits multiple small frames back-to-back in a single burst up to $8192\text{ bytes}$ ($1\text{st}$ frame uses carrier extension if $<512\text{ B}$, subsequent frames separated by IPG/extension), recovering throughput
      * `IEEE 802.3x` Flow Control — full-duplex mechanism using special multicast `PAUSE` frames (`01-80-C2-00-00-01`, non-forwarded by switches) to pause sender temporarily when receiver buffer fills; eliminates `CSMA/CD`
      * Complementary L2 standards — `802.1p` (priority), `802.1Q` (`VLAN` tagging), `802.3ad` (link aggregation)
      * Modern elimination of `CSMA/CD` — switched full-duplex point-to-point links have separate Tx/Rx pairs and zero collisions
    * **`CoS` vs `QoS` & `RSVP`**
      * `QoS` (Quality of Service) — deterministic, guaranteed end-to-end service parameters (bandwidth, delay, jitter, loss)
      * `CoS` (Class of Service) — priority classification/marking ("best-effort QoS") without hard $100\%$ delivery guarantees
      * `1GbE` support — standard `1GbE` provides `CoS` (via `802.1p`, `802.1Q`, and `RSVP`), not strict `ATM`-style `QoS`
      * `RSVP` modes — `Best-effort`, `Rate-sensitive`, `Delay-sensitive`; relies on soft-state path/reservation messages
    * **Ethernet Framing, Overhead & Throughput Calculations**
      * Frame components — Preamble/SFD ($8\text{ B}$), Ethernet Header ($14\text{ B}$), Payload ($46\text{--}1500\text{ B}$), `FCS` ($4\text{ B}$), Inter-Frame Gap `IFG` ($12\text{ B}$); total wire overhead $= 8 + 14 + 4 + 12 = 38\text{ B}$ per frame
      * Payload throughput — $\text{Throughput} = R \cdot \frac{L_{\text{payload}}}{L_{\text{payload}} + L_{\text{overhead}}}$ (distinguish whether $512\text{ B}$ includes `14B+4B` header/FCS or is pure payload!)
      * Half-duplex ideal & overhead packet rates — $F_{\text{ideal}} = \frac{R}{8M}$, $F_{\text{ext}} = \frac{R}{8E}$, $F_{\text{burst}} = \frac{kR}{8[E+(k-1)M]}$; with `Preamble+IFG` $H=20\text{ B}$, replace $M \to M+H$ and $E \to E+H$
    * **`10GbE` (`IEEE 802.3ae`) & Metro Ethernet**
      * Full-duplex only — no `CSMA/CD`, optical-only in `802.3ae` (`10GBase-T` later over Cat6 $55\text{ m}$ / Cat6a $100\text{ m}$)
      * `10GBase-SR` — $850\text{ nm}$ `MMF` ($33\text{ m}$ OM1, $82\text{ m}$ OM2, $300\text{ m}$ OM3, $400\text{ m}$ OM4; $65\text{ m}$ legacy spec)
      * `10GBase-LR` — $1310\text{ nm}$ `SMF`, $10\text{ km}$ reach
      * `10GBase-ER` — $1550\text{ nm}$ `SMF`, $40\text{ km}$ reach, $10\text{ Gbps}$ max throughput
      * `10GBase-LX4` (`WWDM`) — $4 \times 3.125\text{ Gbps}$ near $1310\text{ nm}$, `MMF` $300\text{ m}$ / `SMF` $10\text{ km}$
      * `LAN PHY` vs `WAN PHY` — `LAN` ($10.3125\text{ Gbps}$ line rate) vs `WAN` (`SW`/`LW`/`EW`, SONET/SDH OC-192 framing at $\sim 9.953\text{ Gbps}$ / $9.58\text{ Gbps}$ payload)
      * Metro Ethernet services — `E-Line` (point-to-point), `E-LAN` (multipoint-to-multipoint), `E-Tree` (rooted multipoint)
  * **07 — Asynchronous Transfer Mode (`ATM`) (Lab 3)**
    * **Core `ATM` Characteristics**
      * Switching & multiplexing — asynchronous statistical multiplexing over fixed-size cells (avoids wasted empty `STM` slots)
      * Connection-oriented — establishes virtual circuits (`VC`/`VP`) before cell transfer via signaling (`Q.2931`)
      * Hardware speed & `QoS` — uniform short cell size enables fast hardware switching and bounded queuing jitter for multimedia
    * **`ATM` Cell Format & Efficiency**
      * Fixed cell length — $L_{\text{cell}} = 53\text{ bytes} = 5\text{ B header} + 48\text{ B payload}$
      * Payload efficiency — $\eta_{\text{payload}} = 48 / 53 \approx 90.57\%$; header overhead $= 5 / 53 \approx 9.43\%$
      * Useful payload rate — $R_{\text{payload}} = R_{\text{line}} \times (48 / 53)$ (e.g. $155.52\text{ Mbps} \times 48/53 \approx 140.85\text{ Mbps}$)
    * **`UNI` vs `NNI` Header Structure**
      * `UNI` (User-Network Interface) — $4\text{ bits GFC} + 8\text{ bits VPI} + 16\text{ bits VCI} + 3\text{ bits PT} + 1\text{ bit CLP} + 8\text{ bits HEC} = 40\text{ bits} = 5\text{ bytes}$
      * `NNI` (Network-Network Interface) — removes `GFC`, expands `VPI` to $12\text{ bits}$ + $16\text{ bits VCI} + 3\text{ bits PT} + 1\text{ bit CLP} + 8\text{ bits HEC} = 5\text{ bytes}$
      * Address space ratio — `UNI` supports $2^8 = 256$ `VPI`s; `NNI` supports $2^{12} = 4096$ `VPI`s ($16\times$ larger) while cell length stays $53\text{ bytes}$
    * **`ATM` Protocol Stack & `SAR`**
      * 3D architecture — User Plane, Control Plane, Management Plane across Physical, `ATM`, and `AAL` layers
      * `AAL` sublayers — `CS` (Convergence Sublayer: `SSCS` + `CPCS`) and `SAR` (Segmentation and Reassembly)
      * `SAR` calculations — cells needed $N = \lceil D / 48 \rceil$, total line bytes $B_{\text{total}} = 53N$, padding bytes $B_{\text{pad}} = 48N - D$
      * Physical layer sublayers — `TC` (Transmission Convergence: HEC check, cell delineation) and `PMD` (Physical Medium Dependent)
    * **Virtual Paths (`VPI`) & Virtual Channels (`VCI`)**
      * `VCI` (Virtual Channel Identifier) — identifies individual logical connection (`VCL`/`VCC`)
      * `VPI` (Virtual Path Identifier) — bundles multiple `VCI`s sharing a common path (`VPL`/`VPC`)
      * Local significance — `VPI`/`VCI` labels are translated per hop in switch forwarding tables `(port_in, VPI/VCI_in) -> (port_out, VPI/VCI_out)`
      * `VP` vs `VC` switches — `VP` cross-connects switch whole `VPI` bundles leaving `VCI` unchanged; `VC` switches translate both `VPI` and `VCI`
    * **`ATM` Service Categories & `AAL` Types**
      * `CBR` (`AAL1`) — Constant Bit Rate for circuit emulation and synchronous voice/video
      * `VBR` (`AAL2`) — Variable Bit Rate for bursty time-sensitive or data traffic
      * `ABR` / `UBR` (`AAL3/4`, `AAL5`) — Available Bit Rate (feedback-controlled) and Unspecified Bit Rate (best-effort)
  * **08 — Internetworking: Bridges, Spanning Tree & Routing (Lab 3 & Exams)**
    * **Interconnection Devices & `OSI` Layers**
      * Repeater — Layer 1 (Physical), regenerates bits, extends single LAN collision domain
      * Bridge / Switch — Layer 2 (`MAC` sublayer of Data Link), filters/forwards frames by `MAC` address, separates collision domains
      * Router — Layer 3 (Network), connects heterogeneous LANs/WANs using IP addressing and routing protocols
      * Gateway — Layer 4–7 (Transport/Application), translates incompatible protocol stacks
      * Hybrid devices — `Brouter` (bridges non-routable protocols, routes routable ones)
    * **Transparent Bridges (`IEEE 802.1D`)**
      * Self-learning rule — on frame arrival at `ingress_port`, record `MAC_table[SA] = ingress_port`
      * Forwarding rule — if `DA` is known on `out_port != ingress_port`, forward only to `out_port`
      * Filtering rule — if `MAC_table[DA] == ingress_port`, drop/do not forward (`no_forward`)
      * Flooding rule — if `DA` is unknown (or broadcast), flood to `all_ports \ {ingress_port}`
    * **Spanning Tree Algorithm (`STA`)**
      * Purpose — eliminates Layer 2 forwarding loops and broadcast storms by disabling redundant links into an active tree
      * Root election & path cost — lowest Bridge ID becomes Root Bridge; path cost $C(\text{path}) = \sum c_i$
      * Minimum cost to root — $C(B) = \min_{p: B \to B_{\text{root}}} C(p)$, neighbor choice $\text{next}(B) = \arg\min_{v} [c(B,v) + C(v)]$
      * Port roles — Root Port (best path to root), Designated Port (forwarding port per LAN segment), Blocked Port (redundant loop backup)
    * **Minimum-Cost L3 Routing & Next Hop**
      * Path cost minimization — $C(p) = \sum c_i$, optimal path $p^* = \arg\min_p C(p)$
      * Next-hop forwarding — $\text{next\_hop} = \text{first\_router\_after\_source}(p^*)$
      * Bridge vs Router distinction — bridge forwards at Layer 2 using flat `MAC` addresses inside one broadcast/LAN domain; router forwards at Layer 3 using hierarchical `IP` prefixes across distinct networks
    * **Autonomous Systems (`AS`) & Routing Hierarchy**
      * `AS` definition — group of networks and routers under single administrative control running a common intra-domain routing policy/protocol
      * Intra-`AS` routing — `RIP` (distance vector, hop count), `OSPF` (link state, Dijkstra shortest-path cost)
      * Inter-`AS` routing — `BGP` (Border Gateway Protocol) exchanges reachability between Gateway/Border Routers across `AS` boundaries
  * **09 — `FTTH` Passive Optical Networks (`PON`) Design (Project 2)**
    * **Access Architecture & `FTTH` Components**
      * `PON` topology — point-to-multipoint fiber network using passive optical splitters (no field power)
      * `OLT` (Optical Line Terminal) — active provider-side aggregation node terminating `PON` ports
      * `ONU` / `ONT` — subscriber-side optical terminal converting fiber signal to user Ethernet
      * `ODN` (Optical Distribution Network) — passive feeder/distribution fibers, splices, connectors, and splitters
      * Downstream vs Upstream — downstream uses `TDM` broadcast from `OLT` to `ONU`s; upstream uses `TDMA` scheduled time slots via `DBA`
    * **Traffic Demand & Concurrency Sensitivity**
      * Concurrency vs Take-up — concurrency $p$ is fraction of households active simultaneously at peak hour (distinct from market penetration)
      * Peak traffic demand — $D_{\text{peak}} = N_{\text{sub}} \cdot p \cdot R_{\text{target}}$ (e.g. $3000 \times 0.20 \times 100\text{ Mbps} = 60\text{ Gbps}$)
      * Sensitivity sweep — vary $p \in \{10\%, 20\%, 30\%, 40\%\}$ yielding $30, 60, 90, 120\text{ Gbps}$
      * Statistical multiplexing & oversubscription — sum of nominal subscriber rates exceeds shared uplink capacity relying on non-simultaneous peaks
    * **`PON` / `OLT` Dimensioning**
      * Required `OLT` ports — $N_{\text{ports}} = \lceil N_{\text{sub}} / S \rceil$ ($1\text{:}32 \Rightarrow \lceil 3000/32 \rceil = 94$ ports; $1\text{:}64 \Rightarrow 47$ ports)
      * Per-branch expected load — $D_{\text{branch}} \approx S \cdot p \cdot R_{\text{target}}$ (at $p=20\%$: $640\text{ Mbps}$ for $1\text{:}32$, $1.28\text{ Gbps}$ for $1\text{:}64$; at $p=40\%$: $2.56\text{ Gbps}$ exceeding `GPON` downstream!)
      * `GPON` (`ITU-T G.984`) — $2.488\text{ Gbps}$ downstream / $1.244\text{ Gbps}$ upstream nominal per port
      * `XGS-PON` (`ITU-T G.9807.1`) — $10\text{ Gbps}$ symmetric downstream/upstream for higher concurrency or upgrades
    * **`FTTH` Optical Power Budget**
      * Theoretical split loss — $L_{\text{split,ideal}} = 10\log_{10}(S)\text{ dB}$ ($15.05\text{ dB}$ for $1\text{:}32$, $18.06\text{ dB}$ for $1\text{:}64$, plus $\sim 1.5\text{--}2.5\text{ dB}$ excess loss)
      * Total `ODN` path loss — $L_{\text{path}} = \alpha L + L_{\text{split}} + L_{\text{conn}} + L_{\text{splice}} + L_{\text{other}}$
      * Budget & margin check — $\text{Margin} = (P_{\text{tx}} - P_{\text{rx,min}}) - L_{\text{path}} \ge M_{\text{req}}$ checked separately for downstream and upstream wavelengths
  * **10 — `5G` Fixed Wireless Access (`5G FWA`) & Techno-Economic Comparison (Project 2)**
    * **Radio Channel, `SINR` & Shannon Capacity**
      * Linear `SINR` conversion — $\gamma_{\text{linear}} = 10^{\text{SINR}_{\text{dB}} / 10}$ (for $5, 10, 15\text{ dB}$: $\gamma \approx 3.162, 10, 31.623$; never plug $\text{dB}$ directly into $\log_2$!)
      * Shannon capacity model — $C_{\text{cell}} = \eta \cdot B \cdot \log_2(1 + \gamma_{\text{linear}})$ with $B = 100\text{ MHz}$, $\eta = 0.75$
      * Cell capacity results — $154.3\text{ Mbps}$ ($5\text{ dB}$), $259.5\text{ Mbps}$ ($10\text{ dB}$), $377.1\text{ Mbps}$ ($15\text{ dB}$)
      * Modeling caveats — $\eta$ approximates `TDD` UL/DL split, control pilots, scheduler overhead; do not arbitrarily multiply by `MIMO` antennas
    * **Capacity-Driven vs Coverage-Driven Dimensioning**
      * Capacity-driven cell count — $N_{\text{cap}} = \lceil D_{\text{peak}} / C_{\text{cell}} \rceil$ (at $60\text{ Gbps}$: $389, 232, 160$ cells for $5, 10, 15\text{ dB}$)
      * Coverage-driven cell count — $N_{\text{cov}} = \lceil A / (\pi r^2) \rceil$ for $A = 25\text{ km}^2$ ($r = 0.5, 1.0, 1.5\text{ km} \Rightarrow 32, 8, 4$ cells geometric lower bound)
      * Combined design lower bound — $N_{\text{design}} \ge \max(N_{\text{cap}}, N_{\text{cov}})$; high-density urban/suburban `5G FWA` is strongly capacity-limited
      * Cells vs Sectors vs Sites — $N_{\text{sites}} = \lceil N_{\text{cells}} / N_{\text{sectors/site}} \rceil$ (must state sectorization assumption, e.g. 3 sectors/site)
      * Interference coupling — adding dense cells increases inter-cell interference, capping linear capacity scaling
    * **Techno-Economic Cost Indicator (`CAPEX` / `OPEX` / `TCO`)**
      * `CAPEX` vs `OPEX` vs `TCO` — upfront equipment/civil investment vs recurring operational expenses vs total lifecycle cost
      * `FTTH` cost indicator — $C_{\text{FTTH}} = 700 \cdot N_{\text{ports}} + 70 \cdot N_{\text{ONU}} + C_{\text{passive/civil}}$ (explicitly declare trenching/duct/fiber civil assumptions)
      * `5G FWA` cost indicator — $C_{\text{FWA}} = 85{,}000 \cdot N_{\text{sites}} + 180 \cdot N_{\text{CPE}}$ (explicitly declare sectors/site, backhaul, spectrum exclusions)
      * System boundary fairness — compare identical $3000$ households and declare included vs excluded `OPEX`/backhaul items
    * **Qualitative `KPI`s & Engineering Recommendation**
      * Shared-medium behavior — both `PON` and `5G` share access media (fiber `TDM`/`TDMA` per branch vs shared RF spectrum/scheduler per sector)
      * Latency & jitter — `FTTH` offers lower, deterministic latency; `5G FWA` exhibits higher jitter under RF fading, `HARQ` retransmissions, and scheduler contention
      * Deployment speed & complexity — `5G FWA` deploys rapidly without street trenching; `FTTH` requires slower civil works and right-of-way permits
      * Upgrade path — `FTTH` upgrades cleanly via `GPON` $\to$ `XGS-PON` wavelengths on existing `ODN`; `5G FWA` needs more spectrum, densification, massive `MIMO`, and fiber backhaul
      * Conditional recommendation — justify choice via `KPI` table and state exact density, concurrency, civil-cost, or spectrum conditions that reverse the decision

---

*Notes*

- Mastering decibel arithmetic ($\text{dBm} - \text{dBm} = \text{dB}$ vs $10\log_{10}$ linear ratios) and unit hygiene ($\text{MB/s}$ vs $\text{Mbps}$, $\text{dB}$ vs linear $\text{SINR}$) prevents the most frequent calculation errors across both optical exams and the `5G FWA` project.
- In half-duplex `1GbE`, the $\text{CSMA/CD}$ round-trip constraint $N_{\min} = R \cdot (2d/v)$ explains why `Carrier Extension` ($512\text{ B}$ slot time) and `Frame Bursting` ($8192\text{ B}$) were required for `802.3z`, and why modern switched full-duplex `Ethernet` (`802.3x`) eliminates `CSMA/CD` entirely.
- Optical link engineering separates passive power losses ($\alpha d + N_s L_s + N_c L_c + L_{\text{split}}$) from the safety margin and tests receiver sensitivity scaling $S_{R'} = S_R + 10\log_{10}(R'/R)$ alongside `MMF` modal bandwidth limits $R_{\max} = \text{BW}/(2L)$.
- Field diagnostics pair the `OTDR` (Rayleigh backscatter distance mapping, connector/splice losses, and $\sim 20\text{ m}$ dead zone) with the `VFL` (visible fault localization inside cabinets and dead zones), while bidirectional averaging resolves `OTDR` "gainer" artifacts.
- `ATM` relies on fixed $53\text{-byte}$ cells ($48\text{ B}$ payload, `UNI` $8\text{-bit VPI}$ vs `NNI` $12\text{-bit VPI}$) and `SAR` segmentation, whereas Ethernet internetworking uses Layer 2 transparent self-learning and `STA` loop blocking below Layer 3 `IP` shortest-path routing across Autonomous Systems.
- In `Project 2`, `FTTH` and `5G FWA` must be evaluated on identical concurrency ($p = 10\text{--}40\%$) and boundary assumptions: dense $3000$-household areas typically push `5G FWA` into capacity-limited cell counts ($N_{\text{cap}} \gg N_{\text{cov}}$) while `FTTH` scales smoothly via `GPON` $\to$ `XGS-PON` once passive civil infrastructure is built.

*Covered Sections by Workspace Document (Relative Paths)*

- **Module 01 (Transfer Time & Efficiency Basics; Lab 1 prompt formulas):** `Exercises/Lab/lab_01_complete/lab_01_assignment.pdf` (contains brief definitions of bandwidth, throughput, goodput, latency, and $T_{\text{transfer}}$, $R_{\text{eff}}$, $\text{BDP}$ formulas; router buffer $\text{RTT}\cdot C$ mention in `Lectures/05_internetworking/internetworking_annotated_slides.pdf`).
- **Module 02 (Optical Fiber Physics, Windows, Attenuation, Modal Bandwidth):** `Lectures/01_optical_broadband_networks/01_fiber_optics.pdf`, `Lectures/01_optical_broadband_networks/02_optical_attenuation.pdf`, `Lectures/01_optical_broadband_networks/09_optical_unit_9.pdf`, `Resources/Books/broadband_optical_networks_theory_manual.pdf`.
- **Module 03 (LED/Laser, PIN/APD, Receiver Sensitivity Scaling, EDFA/SOA/Raman, OADM, WDM/CWDM/DWDM, Backbone, OC-n Rates):** `Lectures/01_optical_broadband_networks/04_optical_components_part_1.pdf`, `Lectures/01_optical_broadband_networks/04_optical_components_part_2.pdf`, `Lectures/01_optical_broadband_networks/05_optical_networks.pdf`, `Lectures/01_optical_broadband_networks/06_optical_backbone_networks.pdf`, `Lectures/01_optical_broadband_networks/optical_transmission_rates.pdf`, `Resources/Books/broadband_optical_networks_theory_manual.pdf`, `Exercises/General/Problem_Sets/channel_bandwidth_df_dlambda.pdf`.
- **Module 04 (Optical Link Loss Table, Power Budget & Max Distance):** `Lectures/01_optical_broadband_networks/02_optical_attenuation.pdf`, `Lectures/01_optical_broadband_networks/optical_losses_table.pdf`, `Exercises/General/Problem_Sets/ex01_optical_networks.pdf`, `Exercises/General/Problem_Sets/ex02_optical_networks.pdf`, `Exercises/General/Problem_Sets/ex03_optical_networks.pdf`, `Exercises/General/Problem_Sets/ex04_optical_networks.pdf`, `Exercises/Lab/lab_02_complete/lab_02_assignment.pdf`.
- **Module 05 (Fiber Cables, Connectors/Ferrules, Splicers, OTDR, VFL):** `Exercises/Lab/General-Lab-Theory/01_fiber_optics_lab.pdf`, `Exercises/Lab/General-Lab-Theory/02_connector_types_lab.pdf`, `Exercises/Lab/General-Lab-Theory/03_fusion_splicers_lab.pdf`, `Exercises/Lab/General-Lab-Theory/04_otdr_optical_time_domain_reflectometer.pdf`, `Exercises/Lab/General-Lab-Theory/05_visual_fault_locator.pdf`.
- **Module 06 (1GbE, 10GbE, CSMA/CD Min Frame, L2 Changes, 802.3x, CoS vs QoS, Throughput/Overheads):** `Lectures/03_gigabit_ethernet/01_gigabit_ethernet_1g.pdf`, `Lectures/03_gigabit_ethernet/02_gigabit_ethernet_10g.pdf`, `Resources/Books/gigabit_ethernet_theory_manual.pdf`, `Exercises/General/Problem_Sets/ex05_gigabit_ethernet.pdf`, `Exercises/General/Problem_Sets/ex06_gigabit_ethernet.pdf`, `Exercises/General/Problem_Sets/ex07_gigabit_ethernet.pdf`, `Exercises/General/Problem_Sets/tables_10gb_ethernet_exercise_1.pdf`, `Exercises/Lab/lab_02_complete/lab_02_assignment.pdf`.
- **Module 07 (ATM Cells, UNI vs NNI, AAL/SAR, VPI/VCI, Service Classes):** `Lectures/04_atm_networks/atm_networks_slides.pdf`, `Lectures/04_atm_networks/atm_networks_annotated_slides.pdf`, `Exercises/Lab/lab_03_complete/lab_03_assignment.pdf`, `Resources/Books/broadband_optical_networks_theory_manual.pdf`.
- **Module 08 (Bridges, Transparent Self-Learning, Spanning Tree, Routers, Autonomous Systems):** `Lectures/05_internetworking/00_internetworking_overview.pdf`, `Lectures/05_internetworking/01_bridges_slides.pdf`, `Lectures/05_internetworking/02_routers_part_1.pdf`, `Lectures/05_internetworking/03_routers_part_2.pdf`, `Lectures/05_internetworking/04_routing_hierarchy.pdf`, `Lectures/05_internetworking/internetworking_annotated_slides.pdf`, `Exercises/Lab/lab_03_complete/lab_03_assignment.pdf`.
- **Modules 09 & 10 (FTTH PON, 5G FWA, Concurrency, SINR/Shannon, Coverage vs Capacity, Cost Indicators, KPIs):** `Lectures/lecture_08_ftth_and_5g_fwa_theory.pdf`, `Lectures/lecture_09_5g_wireless_optimization.pdf`, `Exercises/Lab/project_02_ftth_vs_5g_fwa.pdf`.

*Needed Info Parts NOT Covered (or Only Partially Covered) in Workspace*

- **Goodput & TCP Receive Window (`RWND`) Bottleneck via `BDP` (Lab 1 Part B):** `Lectures/` and `Resources/Books/` do not teach goodput, end-to-end transport `BDP`, or how `RWND < BDP` caps TCP throughput ($R_{\max} \le \text{RWND}/\text{RTT}$); `Exercises/Lab/lab_01_complete/lab_01_assignment.pdf` only states the equations briefly without transport-layer theory.
- **Python `numpy` & `matplotlib` Plotting Implementation (Lab 1, Lab 2, Project 2):** `Lectures/lecture_08_ftth_and_5g_fwa_theory.pdf` (slide 58) lists plot checklists and `Lectures/lecture_09_5g_wireless_optimization.pdf` shows basic pure-Python optimization loops, but no file covers `numpy` vectorization or `matplotlib` plotting APIs, and `Examples/` and `Resources/Scripts/` contain only empty `README.md` templates.
- **`OTDR` "Power Increase" ("Gainer") Physical Explanation (Lab Test 1 Q9):** `Exercises/Lab/General-Lab-Theory/04_otdr_optical_time_domain_reflectometer.pdf` (slide 21) includes the unlabeled "Power Increase" diagram without any text explaining that it arises from splicing fibers with different Rayleigh backscatter coefficients / mode-field diameters and must be resolved via bidirectional OTDR averaging.
- **Explicit `OADM` Ring Topology Rule (Midterm 1 Q3.3):** `Lectures/01_optical_broadband_networks/04_optical_components_part_2.pdf` and `Resources/Books/broadband_optical_networks_theory_manual.pdf` explain `OADM` add/drop operation and separately mention optical rings, without explicitly stating that `OADM`s are connected in a ring topology.
- **Minimum-Cost L3 Routing & Next-Hop Worked Theory (Lab 3 Ex 6):** `Lectures/05_internetworking/04_routing_hierarchy.pdf` introduces `RIP` and `OSPF` conceptually, without worked shortest-path link-cost summation or `next_hop` selection mechanics (supplied only as brief rules in `Exercises/Lab/lab_03_complete/lab_03_assignment.pdf`).
- **Worked Solutions, Quizzes & Reference Scripts:** `Exams/Solutions/`, `Quizzes/`, `Examples/`, `Resources/Notes/`, `Resources/Scripts/`, and `Resources/Summaries/` currently contain only placeholder `README.md` files (no worked past-exam solutions, `ex01`–`ex07` answer keys, or lab code).
- **Document Errata / Ambiguities to Watch Out For:** `Lectures/01_optical_broadband_networks/optical_transmission_rates.pdf` (slide 3) prints `OC-12 = 601.344 Mbit/s` instead of $12 \times 51.84 = 622.08\text{ Mbit/s}$; `Exams/Papers/Exam_paper_2024_06_null.md` Q4.2 prints $P_{\text{in}} = 300\text{ mW}$, $P_{\text{out}} = 900\text{ mW}$ with hint $\log_{10}(0.5) = -0.48$ (actually $-0.3010$).
