# Σημειώσεις — Project 02: FTTH έναντι 5G Fixed Wireless Access


## 1. Area + Traffic Values — Κοινές παράμετροι περιοχής & κίνησης

- **area: $A = 25\ \text{km}^2$** — Συνολικό γεωγραφικό αποτύπωμα προς κάλυψη 

- **households: $N = 3000$** — Συνολικά δυνητικά νοικοκυριά. Συνεπάγεται πυκνότητα $120\ \text{νοικοκυριά/km}^2$ (χαμηλής πυκνότητας προαστιακή / ημιαστική περιοχή).

- **target_rate: $R_{\text{user}} = 100\ \text{Mbps}$** — Ελάχιστο throughput που απαιτείται ανά *ενεργό* χρήστη κατά τις ώρες αιχμής.

- **concurrency_baseline: $c = 0.20\ (20\%)$** — Ποσοστό των $3000$ νοικοκυριών που τραβούν ταυτόχρονα $100\ \text{Mbps}$ στην αιχμή.

- **concurrency_sensitivity: $c_{\text{range}} = 10\%\text{–}40\%$** — Εύρος ($0.10\text{–}0.40$, βήμα $1\%$ → 31 τιμές) για έλεγχο ευαισθησίας σε ελαφρύτερη/βαρύτερη αιχμή.

---

## 2. FTTH Values — Παράμετροι οπτικής πρόσβασης

- **split_ratios: $1{:}32$ και $1{:}64$** — Πόσα νοικοκυριά (ONUs) μοιράζονται μία θύρα OLT PON μέσω παθητικού οπτικού splitter. 

- **olt_port_cost: $700\ \text{€/port}$** — Κόστος ενεργής θύρας PON στο Central Office (OLT).

- **onu_cost: $70\ \text{€/ONU}$** — Optical Network Unit (οπτικό modem πελάτη), $1$ ανά νοικοκυριό.

- **fiber_deployment_cost_per_household: $800\ \text{€/household}$** — *Δηλωμένη υπόθεση* για παθητική υποδομή/ίνα: αγωγοί, καλώδια, splitters, drop fibers. Τιμή για χαμηλής πυκνότητας.

---

## 3. 5G FWA Values — Παράμετροι ασύρματης πρόσβασης

- **channel_bandwidth: $B = 100\ \text{MHz}$** — Φάσμα που διατίθεται ανά κυψέλη/τομέα (τυπικός φορέας n78, μεσαία ζώνη $3.5\ \text{GHz}$).

- **efficiency_factor: $\eta = 0.75$** — Συντελεστής υλοποίησης/overhead (κανάλια ελέγχου, cyclic prefix, guard bands και απόσταση από το θεωρητικό όριο Shannon).

- **sinr_scenarios: $\text{SINR}_{\text{dB}} = 5,\ 10,\ 15\ \text{dB}$** — Σενάρια: $5\ \text{dB}$ κακό (άκρο κυψέλης), $10\ \text{dB}$ μέτριο (τυπικό), $15\ \text{dB}$ καλό (κοντά στον σταθμό / LoS).

- **cell_radius_scenarios: $R = 0.5,\ 1.0,\ 1.5\ \text{km}$** — Ακτίνα κάλυψης ανά κυψέλη/σταθμό, για έλεγχο αν το δίκτυο είναι **coverage-limited** ή **capacity-limited**.
- **site_cost: $85{,}000\ \text{€/site}$** — Κόστος ανά σταθμό βάσης 5G (gNodeB, κεραίες, ιστός/πολιτικά έργα, backhaul).

- **cpe_cost: $180\ \text{€/CPE}$** — Customer Premises Equipment (5G FWA router / εξωτερική μονάδα), $1$ ανά νοικοκυριό.

---
## Demand 1: Peak Traffic Demand & Sensitivity ($10\text{--}40\%$ Concurrency)
1. **Active users at peak:**
   $$N_{\text{active}}(c) = N \cdot c$$
2. **Aggregate peak traffic demand:**
   $$D_{\text{peak, Mbps}}(c) = N_{\text{active}}(c) \cdot R_{\text{user}} = N \cdot c \cdot R_{\text{user}}$$
   $$D_{\text{peak, Gbps}}(c) = \frac{D_{\text{peak, Mbps}}(c)}{1000}$$
   *(In telecom/networking bitrates, always use decimal SI: $1\ \text{Gbps} = 1000\ \text{Mbps}$.)*
3. **Peak traffic density (useful later when comparing against 5G cell area):**
   $$\rho_{\text{traffic}}(c) = \frac{D_{\text{peak, Gbps}}(c)}{A} \quad [\text{Gbps/km}^2]$$



