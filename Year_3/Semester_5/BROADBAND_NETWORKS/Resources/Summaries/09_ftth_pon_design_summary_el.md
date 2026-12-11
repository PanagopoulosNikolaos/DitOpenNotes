# Σύνοψη Ενότητας 09: Σχεδιασμός Παθητικών Οπτικών Δικτύων `FTTH` (`PON` / `Project 2`)

Συμπυκνωμένος οδηγός άμεσης εφαρμογής (`plug-and-play`) για την αρχιτεκτονική `FTTH` `PON` (`OLT`–`ODN`–`ONU`/`ONT`, `TDM` έναντι `TDMA`/`DBA`), τη ζήτηση κίνησης και ευαισθησία ταυτοχρονισμού (`Take-up` vs `Concurrency`, `OSR`), τη διαστασιολόγηση `GPON` / `XGS-PON` & θυρών/καρτών `OLT`, και τον αμφίδρομο οπτικό προϋπολογισμό ισχύος (`B+`/`C+`, `N1`/`N2`, `WDM1r`, `Margin`, `L_max`, `Overload`).

---

## Γρήγορο Τυπολόγιο Αναφοράς

| Μέγεθος | Τύπος | Μονάδες | Κρίσιμος Κανόνας / Παγίδα |
| :--- | :--- | :--- | :--- |
| Αποδοτικότητα `TDMA` (`US`) | $\eta_{\text{TDMA}} = \frac{T_{\text{frame}} - K \cdot T_{\text{oh}}}{T_{\text{frame}}}$ | αδιάστατο | `GPON` $T_{\text{frame}} = 125\ \mu\text{s}$· η ομαδοποίηση (`coalescing`) μειώνει το $K$ και αυξάνει το $C_{\text{net,US}}$ |
| Συνολική Ζήτηση Αιχμής | $D_{\text{peak}} = N_{\text{sub}} \cdot p \cdot R_{\text{target}}$ | $\text{Mbps}$ | Διαίρεση με **$1000$** για $\text{Gbps}$, έπειτα με **$8$** για $\text{GB/s}$· το $p$ αφορά τα $N_{\text{sub}}$, ΟΧΙ τα `homes passed` |
| Λόγος Υπερσυνδρομής | $\text{OSR} = \frac{N_{\text{sub}} \cdot R_{\text{target}}}{C_{\text{avail}}}$ | λόγος (`X:1`) | Αθροιστική ονομαστική ζήτηση συνδρομητών προς διαθέσιμη χωρητικότητα |
| Απαιτούμενες Θύρες `OLT` | $N_{\text{ports}} = \left\lceil \frac{N_{\text{sub}}}{S} \right\rceil$ | θύρες (ακέραιος) | Πάντα στρογγυλοποίηση **προς τα πάνω** (`ceil`)· προσθέστε εφεδρεία (π.χ. $+10\%$) πριν από τις κάρτες |
| Φορτίο Κλάδου (`DS` / `US`) | $D_{\text{branch}} \approx S \cdot p \cdot R_{\text{target}}$ | $\text{Mbps}$ | Υποχρεωτικός ξεχωριστός έλεγχος **και** για $D_{\text{branch,DS}} \le C_{\text{usable,DS}}$ **και** $D_{\text{branch,US}} \le C_{\text{usable,US}}$ |
| Ιδανική Απώλεια Διαχωριστή | $L_{\text{split,ideal}} = 10\log_{10}(S)$ | $\text{dB}$ | `1:16` $= 12.04\text{ dB}$, `1:32` $= 15.05\text{ dB}$, `1:64` $= 18.06\text{ dB}$ (+$1.5\text{--}2.5\text{ dB}$ excess loss) |
| Απώλεια Διαδρομής `ODN` | $L_{\text{path}} = \alpha L + L_{\text{split}} + L_{\text{conn}} + L_{\text{splice}} + L_{\text{other}}$ | $\text{dB}$ | **Μην** συμπεριλαμβάνετε το $M_{\text{req}}$ στο $L_{\text{path}}$ (αποφυγή διπλής μέτρησης) |
| Περιθώριο & `Overload` | $\text{Margin} = (P_{\text{tx,min}} - P_{\text{rx,min}}) - L_{\text{path}} \ge M_{\text{req}}$ | $\text{dB}$ | Ελέγξτε επίσης $P_{\text{rx,max}} = P_{\text{tx,max}} - L_{\text{path,min}} \le P_{\text{rx,overload}}$ για μικρό $L$ |
| Γραμμική Ισχύς από $\text{dBm}$ | $P_{\text{mW}} = 10^{P_{\text{dBm}}/10}$ | $\text{mW}$ | $\times 1000$ για $\mu\text{W}$· η διαφορά $\text{dBm} - \text{dBm}$ δίνει $\text{dB}$ |

---

## 1. Αρχιτεκτονική Πρόσβασης και Συστατικά `FTTH`

### Θεωρία
Η αρχιτεκτονική `FTTH` (`Fiber to the Home`) επεκτείνει την οπτική ίνα έως την κατοικία μέσω Παθητικού Οπτικού Δικτύου (`PON`) τοπολογίας **σημείου-προς-πολλαπλά σημεία (`P2MP`)** — μία ίνα τροφοδοσίας εξυπηρετεί $S$ συνδρομητές μέσω παθητικών διαχωριστών χωρίς ηλεκτρική τροφοδοσία στο πεδίο:

1. **`OLT` (`Optical Line Terminal`):** Ενεργός κόμβος στο κεντρικό γραφείο (`CO`) του παρόχου· κάθε θύρα `PON` οδηγεί έναν κλάδο συνδρομητών.
2. **`ODN` (`Optical Distribution Network`):** Παθητική υποδομή πεδίου — ίνες τροφοδοσίας (`feeder`) και διανομής (`distribution`), συγκολλήσεις, συνδετήρες και διαχωριστές (`1:32`, `1:64`, κεντρικοί ή κλιμακωτοί).
3. **`ONU` / `ONT` (`Optical Network Unit` / `Terminal`):** Ενεργό τερματικό συνδρομητή που μετατρέπει το οπτικό σήμα σε `Ethernet` / `Wi-Fi` / φωνή (`ONT` εντός κατοικίας).

```mermaid
flowchart LR
    OLT["OLT (Κεντρικό Γραφείο)"] -->|"Ίνα Τροφοδοσίας (TDM DS / TDMA US)"| SPL["Παθητικός Διαχωριστής (1:32 ή 1:64)"]
    SPL -->|"Ίνα Διανομής 1"| ONT1["ONT 1 (Slot 1)"]
    SPL -->|"Ίνα Διανομής 2"| ONT2["ONT 2 (Slot 2)"]
    SPL -->|"Ίνα Διανομής S"| ONTS["ONT S (Slot S)"]
```

| Χαρακτηριστικό | `Downstream` (`OLT -> ONU`) | `Upstream` (`ONU -> OLT`) |
| :--- | :--- | :--- |
| Τεχνική πρόσβασης | **`TDM`** broadcast (συνεχές ενιαίο σήμα) | **`TDMA`** burst mode (προγραμματισμένες χρονοθυρίδες) |
| Λειτουργία | Όλες οι `ONU` λαμβάνουν τη ροή και φιλτράρουν βάσει `Port-ID` / `Alloc-ID` + κρυπτογράφησης | Κάθε `ONU` εκπέμπει μόνο στη θυρίδα της για αποφυγή οπτικών συγκρούσεων |
| Έλεγχος | Λογική πλαισίωση (`GTC`/`GEM`) | **`DBA`** (`Dynamic Bandwidth Allocation`) από το `OLT` βάσει ουρών |

- **Μέσος Ρυθμός & Αποδοτικότητα `TDMA`:** Για $N_{\text{active}}$ ενεργές `ONU` σε καθαρό κανάλι $C_{\text{net}}$, $R_{\text{avg,ONU}} = C_{\text{net}} / N_{\text{active}}$. Στο `upstream`, $K$ ριπές ανά πλαίσιο $T_{\text{frame}}$ με overhead $T_{\text{oh}}$ (`guard time + preamble + delimiter`) ανά ριπή δίνουν:
  $$C_{\text{net,US}} = C_{\text{line,US}} \cdot \frac{T_{\text{frame}} - K \cdot T_{\text{oh}}}{T_{\text{frame}}}$$
- **Κεντρικός έναντι Κλιμακωτού `ODN`:** Και οι δύο καταναλώνουν $1$ θύρα `OLT` για τον ίδιο διαχωρισμό $1\text{:}S$, αλλά η κλιμακωτή τοπολογία (`1:4` + `1:8`) μειώνει δραστικά τα συνολικά `fiber-km`.

### Οπτική Αποτύπωση

![Αποδοτικότητα TDMA Upstream στο GPON και Σύγκριση Fiber-km Κεντρικού vs Κλιμακωτού ODN](assets/09_s1_tdma_upstream_efficiency.webp)

### Παραδείγματα Άμεσης Εφαρμογής (`Ενότητα 09.1`)
1. **Ισότιμος Διαμοιρασμός `GPON` (`1:32`, $N_{\text{active}} = 16$):** $R_{\text{avg,DS}} = 2488 / 16 = 155.50\text{ Mbps}$· $R_{\text{avg,US}} = 1244 / 16 = 77.75\text{ Mbps}$.
2. **Κεντρικός vs Κλιμακωτός (`32` κατοικίες στα $3\text{ km}$):** Κεντρικός `1:32` στο `OLT` $= 32 \times 3 = 96\text{ fiber-km}$. Κλιμακωτός `1:4` ($2\text{ km}$ feeder) + $4 \times$`1:8` ($1\text{ km}$ διανομή) $= 2 + 32 = 34\text{ fiber-km}$ (**$64.6\%$ εξοικονόμηση ίνας**, πάντα $1$ θύρα `OLT`).
3. **Overhead `TDMA` ($T_{\text{frame}} = 125\ \mu\text{s}$, $T_{\text{oh}} = 1.5\ \mu\text{s}$, $K = 32$):** $T_{\text{oh,total}} = 32 \times 1.5 = 48\ \mu\text{s}$ ($38.40\%$ απώλεια) $\implies \eta_{\text{TDMA}} = 61.60\% \implies C_{\text{net,US}} = 1244 \times 0.616 = 766.30\text{ Mbps}$. Η ομαδοποίηση ριπών (μικρότερο $K$) ανακτά απόδοση με ελαφρώς μεγαλύτερη καθυστέρηση ουράς.

---

## 2. Ζήτηση Κίνησης και Ευαισθησία Ταυτοχρονισμού

### Θεωρία
Η διαστασιολόγηση μετατρέπει τις ανάγκες χρήστη σε συνολική ζήτηση αιχμής αξιοποιώντας τη **στατιστική πολυπλεξία** (οι συνδρομητές δεν κορυφώνουν ταυτόχρονα, επιτρέποντας **υπερσυνδρομή**):
- **Διείσδυση (`Take-up`):** Κλάσμα των `homes passed` με ενεργή εμπορική συνδρομή ($N_{\text{sub}}$).
- **Ταυτοχρονισμός (`Concurrency`, $p$):** Ντετερμινιστική παραδοχή σχεδιασμού για το κλάσμα των **πραγματικών συνδρομητών** $N_{\text{sub}}$ που ζητούν ταυτόχρονα $R_{\text{target}}$ την ώρα αιχμής.
$$N_{\text{active}} = N_{\text{sub}} \cdot p, \qquad D_{\text{peak}}(\text{Gbps}) = \frac{N_{\text{sub}} \cdot p \cdot R_{\text{target}}(\text{Mbps})}{1000}, \qquad \text{OSR} = \frac{N_{\text{sub}} \cdot R_{\text{target}}}{C_{\text{avail}}}$$

| Ταυτοχρονισμός $p$ | Ενεργά Νοικοκυριά $N_{\text{active}}$ ($N_{\text{sub}}=3000$) | Ζήτηση Αιχμής $D_{\text{peak}}$ ($R_{\text{target}}=100\text{ Mbps}$) | Ισοδύναμο σε $\text{GB/s}$ |
| :--- | :--- | :--- | :--- |
| $10\%$ ($0.10$) | $300$ | $30\text{ Gbps}$ | $3.75\text{ GB/s}$ |
| $20\%$ ($0.20$) | $600$ | $60\text{ Gbps}$ | $7.50\text{ GB/s}$ |
| $30\%$ ($0.30$) | $900$ | $90\text{ Gbps}$ | $11.25\text{ GB/s}$ |
| $40\%$ ($0.40$) | $1200$ | $120\text{ Gbps}$ | $15.00\text{ GB/s}$ |

### Οπτική Αποτύπωση

![Ανάλυση Ευαισθησίας Ζήτησης Αιχμής ως προς τον Ταυτοχρονισμό p στο Project 2](assets/09_s2_concurrency_demand_sweep.webp)

### Παραδείγματα Άμεσης Εφαρμογής (`Ενότητα 09.2` — Στυλ `Project 2`)
1. **Αλυσίδα Μονάδων ($p=20\%$, $N_{\text{sub}}=3000$, $R=100\text{ Mbps}$):** $N_{\text{active}} = 600 \implies D_{\text{peak}} = 60{,}000\text{ Mbps} = 60.0\text{ Gbps} = 60/8 = 7.50\text{ GB/s}$.
2. **Παγίδα `Take-up` vs `Concurrency`:** $5000$ `homes passed`, $60\%$ `take-up`, $p=25\%$, $R=150\text{ Mbps} \implies N_{\text{sub}} = 5000 \times 0.60 = 3000 \implies N_{\text{active}} = 3000 \times 0.25 = 750 \implies D_{\text{peak}} = 112.50\text{ Gbps}$ (ποτέ $5000 \times 0.25$ απευθείας!).
3. **Αντίστροφο $p_{\max}$ & Κλιμάκωση `Uplink`:** $N_{\text{sub}}=4000$, $R=100\text{ Mbps}$, `uplink` $80\text{ Gbps}$ με ωφέλιμη απόδοση $\eta=85\%$ ($C_{\text{usable}} = 68.0\text{ Gbps}$):
   $$p_{\max} = \frac{68{,}000}{4000 \times 100} = 17.00\%$$
   Στο $p=25\%$, η ζήτηση είναι $100.0\text{ Gbps}$ (έλλειμμα $32.0\text{ Gbps}$) $\implies$ αρκεί $1$ επιπλέον ζεύξη $40\text{ Gbps}$ ($34.0\text{ Gbps}$ ωφέλιμα).
4. **Διζωνικό Προφίλ:** $70\%$ στα $100\text{ Mbps}$ + $30\%$ στα $300\text{ Mbps} \implies R_{\text{avg}} = 0.7(100) + 0.3(300) = 160\text{ Mbps} \implies D_{\text{peak}}(3000, p=0.2) = 96.0\text{ Gbps}$.

---

## 3. Διαστασιολόγηση `PON` και Θυρών `OLT`

### Θεωρία
Η διαστασιολόγηση απαιτεί **δύο ανεξάρτητους ελέγχους**: (1) πλήθος θυρών `OLT` $N_{\text{ports}} = \lceil N_{\text{sub}} / S \rceil$, και (2) επάρκεια φορτίου κλάδου $D_{\text{branch}} \approx S \cdot p \cdot R_{\text{target}} \le C_{\text{usable}}$ **ξεχωριστά** σε `DS` και `US`.

| Παράμετρος | `GPON` (`ITU-T G.984`) | `XGS-PON` (`ITU-T G.9807.1`) |
| :--- | :--- | :--- |
| Ονομαστικός `Downstream` | **$2.488\text{ Gbps}$** ($2488\text{ Mbps}$) | **$10\text{ Gbps}$** ($9.953\text{ Gbps}$ γραμμής) |
| Ονομαστικός `Upstream` | **$1.244\text{ Gbps}$** ($1244\text{ Mbps}$) | **$10\text{ Gbps}$** ($9.953\text{ Gbps}$ γραμμής) |
| Συμμετρία | Ασύμμετρο ($2:1$) | Συμμετρικό ($1:1$) |
| Τυπικός Ρόλος | Οικιακή πρόσβαση, μέτριος $p$ | Υψηλός $p$, επιχειρήσεις, `5G` backhaul |

### Οπτική Αποτύπωση

![Φορτίο Κλάδου GPON vs Ταυτοχρονισμός και Πλήθος Θυρών / Καρτών OLT](assets/09_s3_pon_branch_capacity_limits.webp)

### Παραδείγματα Άμεσης Εφαρμογής (`Ενότητα 09.3` — Στυλ `Project 2`)
1. **Θύρες & Κάρτες `OLT` ($N_{\text{sub}}=3000$, $10\%$ εφεδρεία, $16$ θύρες/κάρτα):**
   - `1:32`: $N_{\text{base}} = \lceil 3000/32 \rceil = 94$ θύρες ($8$ κενές θέσεις στις $3008$) $\xrightarrow{+10\%} \lceil 94 \times 1.10 \rceil = 104$ θύρες $\implies \lceil 104/16 \rceil = 7$ κάρτες.
   - `1:64`: $N_{\text{base}} = \lceil 3000/64 \rceil = 47$ θύρες ($8$ κενές θέσεις στις $3008$) $\xrightarrow{+10\%} \lceil 47 \times 1.10 \rceil = 52$ θύρες $\implies \lceil 52/16 \rceil = 4$ κάρτες.
2. **Παγίδα Στενού Σημείου `Upstream` (`1:64`, $\eta_{\text{PON}} = 85\%$):** $C_{\text{usable,DS}} = 2114.8\text{ Mbps}$, $C_{\text{usable,US}} = 1057.4\text{ Mbps}$. Με $R_{\text{DS}}=100$, $R_{\text{US}}=60\text{ Mbps}$:
   $$p_{\max,\text{DS},64} = \frac{2114.8}{64 \times 100} = 33.04\%, \qquad p_{\max,\text{US},64} = \frac{1057.4}{64 \times 60} = 27.54\%$$
   Στο $p = 30\%$, το `DS` περνά ($1920 < 2114.8$) αλλά **το `US` κορέννυται** ($1152 > 1057.4\text{ Mbps}$)!
3. **Επιλογή Τεχνολογίας στο $p = 35\%$ (`GPON` ωφέλιμο $= 2.10\text{ Gbps}$, `XGS-PON` $= 8.50\text{ Gbps}$):** Ο κλάδος `1:32` ζητά $1.12\text{ Gbps}$ (`GPON` OK)· ο `1:64` ζητά $2.24\text{ Gbps} > 2.10\text{ Gbps}$ (απαιτείται υποχρεωτικά **`XGS-PON`** ή μείωση σε `1:32`).

---

## 4. Οπτικός Προϋπολογισμός Ισχύος `FTTH`

### Θεωρία
Ένας κλάδος που επαρκεί σε χωρητικότητα αποτυγχάνει αν η οπτική ισχύς βγει εκτός δυναμικής περιοχής του δέκτη — απαιτείται **αμφίδρομος** (`DS` + `US`) έλεγχος τόσο για **ευαισθησία** (μέγιστη απόσταση) όσο και για **υπερφόρτωση** (ελάχιστη απόσταση):

| Πρότυπο | Μήκη Κύματος `DS` / `US` | Οπτικές Κλάσεις & Μέγιστος Προϋπολογισμός `ODN` | Σημειώσεις |
| :--- | :--- | :--- | :--- |
| `GPON` (`G.984.2`) | $1490\text{ nm}$ / $1310\text{ nm}$ | **`B+` ($28\text{ dB}$)**, **`C+` ($32\text{ dB}$)** | Τα $1310\text{ nm}$ (`US`) έχουν υψηλότερη απώλεια ίνας ($\sim 0.35$ vs $0.25\text{ dB/km}$) |
| `XGS-PON` (`G.9807.1`) | $1577\text{ nm}$ / $1270\text{ nm}$ | `N1` ($29\text{ dB}$), `N2` ($31\text{ dB}$), `E1` ($33\text{ dB}$), `E2` ($35\text{ dB}$) | Συνύπαρξη με `GPON` προσθέτει φίλτρο `WDM1r` ($\sim 1.0\text{--}1.5\text{ dB}$) |

- **Απώλεια Διαχωριστή:** Ιδανική $L_{\text{split,ideal}} = 10\log_{10}(S)$ (`1:16` $\to 12.04\text{ dB}$ / $6.25\%$, `1:32` $\to 15.05\text{ dB}$ / $3.125\%$, `1:64` $\to 18.06\text{ dB}$ / $1.5625\%$). Με υπερβάλλουσες απώλειες ($1.5\text{--}2.5\text{ dB}$): $\sim 17.0\text{ dB}$ (`1:32`) και $\sim 20.5\text{ dB}$ (`1:64`).
- **Εξισώσεις Προϋπολογισμού:**
  $$L_{\text{path}} = \alpha L + L_{\text{split}} + L_{\text{conn}} + L_{\text{splice}} + L_{\text{other}}, \qquad B_{\text{avail}} = P_{\text{tx,min}} - P_{\text{rx,min}}$$
  $$\text{Margin} = B_{\text{avail}} - L_{\text{path}} \ge M_{\text{req}}\ (\text{τυπ. } 3\text{ dB}), \qquad P_{\text{rx,max}} = P_{\text{tx,max}} - L_{\text{path,min}} \le P_{\text{rx,overload}}$$

### Οπτική Αποτύπωση

![Όριο Εμβέλειας GPON 1:64 (B+ vs C+) και Προϋπολογισμός Συνύπαρξης XGS-PON + WDM1r](assets/09_s4_optical_power_budget_and_reach.webp)

### Παραδείγματα Άμεσης Εφαρμογής (`Ενότητα 09.4`)
1. **Απώλεια Διαδρομής, Περιθώριο & $\mu\text{W}$ ($L=10\text{ km}$, $\alpha=0.35$, `conn+splice`=2.0, $B_{\text{avail}}=28\text{ dB}$, $P_{\text{tx}}=+3\text{ dBm}$, $M_{\text{req}}=3\text{ dB}$):**
   - `1:32` ($17.0\text{ dB}$): $L_{\text{path}} = 3.5 + 17.0 + 2.0 = 22.5\text{ dB} \implies \text{Margin} = 5.5\text{ dB}$ (OK). $P_{\text{rx}} = +3 - 22.5 = -19.5\text{ dBm} = 1000 \times 10^{-1.95} = 11.22\ \mu\text{W}$.
   - `1:64` ($20.5\text{ dB}$): $L_{\text{path}} = 26.0\text{ dB} \implies \text{Margin} = 2.0\text{ dB} < 3.0\text{ dB}$ (**Αποτυχία**). $P_{\text{rx}} = -23.0\text{ dBm} = 5.012\ \mu\text{W}$.
2. **Μέγιστη Εμβέλεια $L_{\max}$ (`1:64`, $4$ συνδ. $\times 0.5\text{ dB}$, $6$ συγκ. $\times 0.05\text{ dB}$, $M_{\text{req}}=3\text{ dB}$, $\alpha_{1310}=0.35$):**
   $$L_{\text{fixed}} = 20.5 + 2.30 + 3.0 = 25.80\text{ dB} \implies L_{\max,\text{B+}} = \frac{28.0 - 25.80}{0.35} = 6.29\text{ km}, \quad L_{\max,\text{C+}} = \frac{32.0 - 25.80}{0.35} = 17.71\text{ km}$$
3. **Υπερφόρτωση Κοντινού Συνδρομητή ($L=0.2\text{ km}$, $\alpha=0.25$, $L_{\text{conn}}=1.0$, $P_{\text{rx,overload}}=-8.0\text{ dBm}$):**
   - `Class C+` (`1:16`, $L_{\text{split,min}}=12.5\text{ dB}$, $P_{\text{tx,max}}=+7\text{ dBm}$): $L_{\text{path,min}} = 13.55\text{ dB} \implies P_{\text{rx,max}} = +7 - 13.55 = -6.55\text{ dBm} > -8.0\text{ dBm}$ (**Υπερφόρτωση** κατά $1.45\text{ dB}$, $0.221\text{ mW} > 0.159\text{ mW}$) $\implies$ απαιτείται οπτικός εξασθενητής $\ge 2\text{ dB}$.
4. **Αναβάθμιση `XGS-PON` + `WDM1r` (`1:64`, $L=8\text{ km}$, $L_{\text{WDM1r}}=1.5\text{ dB}$, $M_{\text{req}}=3\text{ dB}$):**
   - `DS` ($1577\text{ nm}$, $\alpha=0.22$): $B_{\text{req,DS}} = 1.76 + 20.5 + 2.0 + 1.5 + 3.0 = 28.76\text{ dB}$ (`N1` $29\text{ dB}$ OK).
   - `US` ($1270\text{ nm}$, $\alpha=0.40$): $B_{\text{req,US}} = 3.20 + 20.5 + 2.0 + 1.5 + 3.0 = 30.20\text{ dB}$ (`N1` αποτυγχάνει!) $\implies$ απαιτείται τουλάχιστον **Κλάση `N2` ($31\text{ dB}$)**.

---

## Λίστα Ελέγχου & Κοινές Παγίδες Εξετάσεων

- **Όχι Διπλή Μέτρηση Περιθωρίου:** Υπολογίστε το $L_{\text{path}}$ *χωρίς* το $M_{\text{req}}$, και έπειτα ελέγξτε $B_{\text{avail}} - L_{\text{path}} \ge M_{\text{req}}$.
- **Πρώτα Έλεγχος στο `Upstream`:** Το `GPON` `US` έχει μισό ρυθμό ($1.244\text{ Gbps}$) και μεγαλύτερη εξασθένηση ίνας ($1310\text{ nm}$: $0.35\text{ dB/km}$ vs $1490\text{ nm}$: $0.25\text{ dB/km}$)· στο `XGS-PON` τα $1270\text{ nm}$ `US` είναι ακόμη πιο απωλεστικά ($\sim 0.40\text{ dB/km}$).
- **`Take-up` vs `Concurrency`:** Πολλαπλασιάζετε πάντα το $p$ επί τους ενεργούς συνδρομητές $N_{\text{sub}}$, ποτέ επί τα `homes passed`.
- **`dBm` vs `dB`:** $\text{dBm} - \text{dBm} = \text{dB}$ (απώλεια/κέρδος)· $\text{dBm} - \text{dB} = \text{dBm}$ (απόλυτη ισχύς). Μετατροπή σε γραμμική ισχύ: $P_{\text{mW}} = 10^{P_{\text{dBm}}/10}$.
- **Επαλήθευση σε `Python`:** Όλοι οι αριθμητικοί υπολογισμοί επαληθεύονται στο [09_ftth_pon_verification.py](../Scripts/09_ftth_pon_verification.py).
