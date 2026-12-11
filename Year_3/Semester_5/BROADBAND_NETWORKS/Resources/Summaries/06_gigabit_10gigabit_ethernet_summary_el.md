# Σύνοψη Ενότητας 06: Gigabit & 10-Gigabit Ethernet (`1GbE` / `10GbE`)

Συμπυκνωμένος οδηγός άμεσης εφαρμογής (plug-and-play) για φυσικά μέσα `1GbE` (`802.3z` / `802.3ab`), ελάχιστο πλαίσιο `CSMA/CD` (`half-duplex`), αλλαγές Επιπέδου 2 (`Carrier Extension`, `Frame Bursting`, `802.3x` `PAUSE`), `CoS` έναντι `QoS` & `RSVP`, υπολογισμούς overhead και `throughput` (`512 B`, `1518 B`, `9000 B` Jumbo, ρυθμοί `Lab 2`), καθώς και `10GbE` (`IEEE 802.3ae`) και `Metro Ethernet`.

---

## Γρήγορο Τυπολόγιο Αναφοράς

| Μέγεθος | Τύπος | Μονάδες | Κρίσιμος Κανόνας / Παγίδα |
| :--- | :--- | :--- | :--- |
| Ονομαστικός Ρυθμός σε Bytes | $R_{\text{bytes}} = \frac{R}{8}$ | $\text{B/s}$ | `1GbE`: $10^9 / 8 = 125\text{ MB/s}$ (δεκαδικά προθέματα, ποτέ $1024^2$) |
| `RTT` (`Double Way` `CSMA/CD`) | $T_{\text{RTT}} = \frac{2d}{v}$ | $\text{s}$ | Υποχρεωτικός παράγοντας **$2$**· ελέγξτε $v$ ($220{,}000\text{ km/s}$ Εξετάσεις vs $200{,}000\text{ km/s}$ Lab 2) |
| Ελάχιστο Πλαίσιο (`CSMA/CD`) | $N_{\min,\text{bits}} = R \cdot \frac{2d}{v},\ N_{\min,\text{B}} = \left\lceil\frac{N_{\min,\text{bits}}}{8}\right\rceil$ | $\text{bits},\ \text{B}$ | $1\text{ km}$ στα `1GbE`: $1137\text{ B}$ ($220\text{k}$) ή $1250\text{ B}$ ($200\text{k}$) |
| Μέγιστη Διάμετρος Σύγκρουσης | $d_{\max} = \frac{v \cdot (8 N_{\min,\text{B}})}{2R}$ | $\text{km}$ | Τα `64 B` στα `1GbE` καταρρέουν σε $\sim 20\text{ m}$ πρακτικά ($51.2\text{ m}$ ιδανικά) |
| Συνολικό Wire Overhead | $L_{\text{OH,wire}} = 8 + 14 + 4 + 12 = 38\text{ B}$ | $\text{B}$ | `Preamble` ($8$) + `Hdr` ($14$) + `FCS` ($4$) + `IFG` ($12$)· $H = 20\text{ B}$ (`Preamble+IFG`) |
| Ωφέλιμο `Throughput` | $\text{TP} = R \cdot \frac{L_{\text{payload}}}{L_{\text{payload}} + L_{\text{overhead}}}$ | $\text{bit/s}$ | Διευκρινίστε ρητά αν το δοσμένο μέγεθος (π.χ. $512\text{ B}$) περιλαμβάνει `14B+4B` |
| Ρυθμοί Ιδανικός & `CE` | $F_{\text{ideal}} = \frac{R}{8M},\ F_{\text{ext}} = \frac{R}{8E}$ | $\text{frames/s}$ | Με $H = 20\text{ B}$: $M \to M+H$, $E \to E+H$ ($E = 512\text{ B}$) |
| Ρυθμός `Frame Bursting` | $F_{\text{burst}} = \frac{kR}{8[E + (k-1)M]}$ | $\text{frames/s}$ | Με $H = 20\text{ B}$: παρονομαστής $8[E + (k-1)M + kH]$ (μέγιστη ριπή $8192\text{ B}$) |
| Ρυθμός Γραμμής `10GbE LAN` | $R_{\text{line,LAN}} = 10 \times \frac{66}{64} = 10.3125$ | $\text{Gbps}$ | Κωδικοποίηση `64B/66B` (`WAN PHY` `OC-192`: $9.953\text{ Gbps}$ γραμμής / $9.58\text{ Gbps}$ payload) |

---

## 1. Αρχιτεκτονική `1GbE` και Φυσικά Μέσα

### Θεωρία
- **`IEEE 802.3z` (1998):** Οπτικές ίνες (`1000Base-SX`, `1000Base-LX`) και θωρακισμένος χαλκός (`1000Base-CX`)· υποστηρίζει `half-duplex` (`CSMA/CD`, έως 1 repeater) και `full-duplex`.
- **`IEEE 802.3ab` (1999):** `1000Base-T` πάνω από 4-ζεύγη `Cat5`/`Cat5e` `UTP` — το ευρύτερα διαδεδομένο πρότυπο `1GbE` σήμερα.
- **`GMII` (`Gigabit Medium Independent Interface`):** Λογική διασύνδεση μεταξύ `MAC` και `PHY` που επιτρέπει αλλαγή φυσικού μέσου χωρίς τροποποίηση του `MAC`.

| Πρότυπο | Επιτροπή | Μέσο Μετάδοσης | Μήκος Κύματος / Αντίσταση | Μέγιστη Απόσταση | Βασικός Ρόλος |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `1000Base-SX` | `802.3z` | **Αποκλειστικά `MMF`** ($62.5$ / $50\ \mu\text{m}$) | $850\text{ nm}$ short-wave laser | $220\text{--}275\text{ m}$ ($62.5\ \mu\text{m}$), $500\text{--}550\text{ m}$ ($50\ \mu\text{m}$) | Ενδοκτιριακά backbones μικρής/μεσαίας εμβέλειας |
| `1000Base-LX` | `802.3z` | `MMF` και `SMF` | $1310\text{ nm}$ long-wave laser | $550\text{ m}$ (`MMF`), **$5\text{ km}$ (`SMF`)** | **Μεγαλύτερη έκταση/διάμετρος** στο `1GbE` |
| `1000Base-CX` | `802.3z` | Θωρακισμένο χάλκινο twinax | $150\ \Omega$ | $25\text{ m}$ | Πολύ μικρές συνδέσεις εντός ικριώματος (`rack`) |
| `1000Base-T` | `802.3ab` | 4-ζεύγη `Cat5`/`Cat5e` `UTP` | $100\ \Omega$ (`PAM-5`, `DSP`) | $100\text{ m}$ | **Ευρύτερη χρήση** σε LAN/γραφεία |

- **Πώς πετυχαίνει $1\text{ Gbps}$ το `1000Base-T` σε `Cat5`:** Χρήση και των 4 ζευγών ταυτόχρονα αμφίδρομα (`dual duplex`: $250\text{ Mbps}$ ανά ζεύγος ανά κατεύθυνση), κωδικοποίηση `PAM-5` στα $125\text{ Mbaud}$ ($2\text{ καθαρά bits/σύμβολο}$ + 5η στάθμη για `4D 8-state Trellis` `FEC`), ακύρωση ηχούς, εξισορρόπηση `DSP` και `scrambling`.

### Οπτική Αποτύπωση

![Εμβέλεια Φυσικών Μέσων 1GbE και Ανάλυση 1000Base-T](assets/06_s1_1gbe_media_distances.webp)

### Παράδειγμα Άμεσης Εφαρμογής (`Ύφος Εξετάσεων` — `2025_02_05` Θ1.1 & `2024_02_13` Θ3.2)
- **Ρυθμός σε Bytes:** $R_{\text{bytes}} = 10^9\text{ bit/s} / 8 = 125{,}000{,}000\text{ B/s} = 125\text{ MB/s}$.
- **Γρήγορη Αντιστοίχιση Μέσων:** Ευρύτερη χρήση $\to$ `1000Base-T`· Οπτικές ίνες $\to$ `SX`, `LX`· Μεγαλύτερη έκταση $\to$ `1000Base-LX` ($5\text{ km}$)· Αποκλειστικά `MMF` $\to$ `1000Base-SX`· Χαλκός $\to$ `CX`, `T`.

---

## 2. `Half-Duplex` `CSMA/CD` και Ελάχιστο Μέγεθος Πλαισίου

### Θεωρία
Στο `half-duplex` `CSMA/CD`, ο πομπός πρέπει να συνεχίζει να μεταδίδει έως ότου επιστρέψει σήμα σύγκρουσης από το πιο απομακρυσμένο άκρο (`RTT` = $2d/v$):
$$T_{\text{tx}} \ge T_{\text{RTT}} \implies \frac{N_{\text{bits}}}{R} \ge \frac{2d}{v} \implies N_{\min,\text{bits}} = R \cdot \frac{2d}{v}$$
Ο δεκαπλασιασμός του $R$ με σταθερό πλαίσιο $64\text{ B}$ υποδεκαπλασιάζει τη διάμετρο σύγκρουσης: $2\text{ km}$ ($10\text{ Mbps}$) $\to 200\text{ m}$ ($100\text{ Mbps}$) $\to \sim 20\text{ m}$ πρακτικά ($51.2\text{ m}$ ιδανικά) στα $1\text{ Gbps}$.

### Οπτική Αποτύπωση

![Ελάχιστο Μέγεθος Πλαισίου CSMA/CD και Κατάρρευση Διαμέτρου Σύγκρουσης](assets/06_s2_csmacd_min_frame_and_diameter.webp)

### Παραδείγματα Άμεσης Εφαρμογής (`Ύφος Εξετάσεων` — `2024_02` / `2024_06` Θ2.1 & `Lab 2` Άσκ. 4)
1. **Θέμα Εξετάσεων ($d = 1\text{ km}$, $v = 220{,}000\text{ km/s}$, $R = 1\text{ Gbps}$):**
   $$T_{\text{RTT}} = \frac{2 \times 1}{220{,}000} \approx 9.091\ \mu\text{s} \implies N_{\min} = 10^9 \times 9.091 \times 10^{-6} \approx 9091\text{ bits} \implies \lceil 9090.91 / 8 \rceil = 1137\text{ B}$$
2. **Σενάριο `Lab 2` ($d = 1\text{ km}$, $v = 200{,}000\text{ km/s}$, $R = 1\text{ Gbps}$):**
   $$T_{\text{RTT}} = \frac{2 \times 1}{200{,}000} = 10\ \mu\text{s} \implies N_{\min} = 10{,}000\text{ bits} = 1250\text{ B}$$

---

## 3. Αλλαγές Επιπέδου 2 στο `1GbE`

### Θεωρία
Για διατήρηση συμβατότητας `802.3` σε `half-duplex` και υψηλή απόδοση σε `full-duplex`, το `IEEE 802.3z` εισήγαγε 3 βασικές αλλαγές `MAC` και 3 συμπληρωματικά πρότυπα:

1. **`Carrier Extension` (`Half-Duplex`):** Προσθέτει ειδικά σύμβολα επέκτασης μετά το `FCS` ώστε πλαίσια $< 512\text{ B}$ να καταλαμβάνουν **`slot time` $512\text{ byte-times}$ ($4096\text{ bit-times}$)**. Αποκαθιστά διάμετρο $\sim 200\text{ m}$ (έως 1 repeater) χωρίς αλλαγή του ελάχιστου πλαισίου ($64\text{ B}$). **Μειονέκτημα:** Μεγάλη σπατάλη εύρους ζώνης στα μικρά πλαίσια ($64/532 \approx 12.03\%$ απόδοση με $H=20\text{ B}$).
2. **`Frame Bursting` (`Half-Duplex`):** Ανακτά την απόδοση μεταδίδοντας διαδοχικά πολλά μικρά πλαίσια σε μία ριπή έως **`8192 bytes`**. Μόνο το **1ο πλαίσιο** υφίσταται `Carrier Extension`· τα επόμενα κρατούν το μέσο με σύμβολα επέκτασης στο `IFG`. **Μειονέκτημα:** Εφαρμογές `Client/Server` ερώτησης-απάντησης σπάνια έχουν ουρές μικρών πλαισίων.
3. **`IEEE 802.3x` Flow Control (`Full-Duplex`):** Απενεργοποιεί το `CSMA/CD`. Όταν γεμίζει ο `buffer` του δέκτη, στέλνει πλαίσιο **`PAUSE`** στη δεσμευμένη διεύθυνση multicast **`01-80-C2-00-00-01`** (η οποία **δεν προωθείται** από switches/γέφυρες), παύοντας προσωρινά τον πομπό τοπικά.
4. **Συμπληρωματικά Πρότυπα `L2`:** **`802.1p`** (προτεραιότητα / `CoS`), **`802.1Q`** (`VLAN` tag 4 bytes), **`802.3ad`** (`Link Aggregation`, συνάθροιση παράλληλων συνδέσεων).
5. **Γιατί Καταργήθηκε το `CSMA/CD`:** Στα σύγχρονα μεταγόμενα (`switched`) δίκτυα `full-duplex` σημείου-προς-σημείο υπάρχουν ξεχωριστά κανάλια `Tx`/`Rx` $\implies$ μηδενικός ανταγωνισμός, μηδενικές συγκρούσεις.

---

## 4. `CoS` έναντι `QoS` και Πρωτόκολλο `RSVP`

### Θεωρία
- **`QoS` (`Quality of Service`, π.χ. `ATM`):** Ντετερμινιστικές, **100% εγγυημένες** παράμετροι (εύρος ζώνης, καθυστέρηση, `jitter`, απώλειες) από άκρο σε άκρο (`connection-oriented`).
- **`CoS` (`Class of Service`, π.χ. `1GbE`):** Ταξινόμηση προτεραιότητας (**`best-effort QoS`**) — δέχεται αιτήσεις **χωρίς 100% εγγύηση** υπό συμφόρηση. Το **`1GbE` παρέχει `CoS`, ΟΧΙ αυστηρό `QoS`**, μέσω `802.1p`, `802.1Q` και `RSVP`.
- **`RSVP` (`Resource reSerVation Protocol`):** Πρωτόκολλο σηματοδοσίας `IETF` για `unicast`/`multicast` (`IGMP`) με 3 τρόπους διαχείρισης:
  1. **`Best-effort`:** Απενεργοποιημένο `RSVP` (κλασικό `IP`).
  2. **`Rate-sensitive` (`Guaranteed bit-rate`):** Σταθερό εύρος ζώνης (π.χ. ροές τύπου `ISDN`).
  3. **`Delay-sensitive`:** Ρυθμιζόμενο άνω όριο καθυστέρησης μεταξύ πακέτων (π.χ. ζωντανή τηλεδιάσκεψη).
- **`Soft-State` & `Tunneling`:** Η περιοδική ανταλλαγή `Path` (Server $\to$ Client) και `Resv` (Client $\to$ Server) προσαρμόζεται σε αλλαγές δρομολόγησης `IP`, χωρίς όμως εγγύηση πόρων στη νέα διαδρομή. Δρομολογητές χωρίς `RSVP` παρακάμπτονται μέσω **`tunneling`** (καταγράφεται ο τελευταίος υποστηριζόμενος κόμβος, χωρίς έλεγχο εντός του μη-`RSVP` κόμβου).

```mermaid
sequenceDiagram
    participant S as "RSVP Server (Αποστολέας)"
    participant R as "Ενδιάμεσοι Routers"
    participant C as "RSVP Client (Παραλήπτης)"
    S->>R: "Path (καταγραφή διαδρομής)"
    R->>C: "Path"
    C->>R: "Resv (Αίτηση Κράτησης)"
    R->>S: "Resv"
    S->>C: "Ροή Δεδομένων (Rate / Delay-sensitive)"
```

---

## 5. Πλαισιοποίηση Ethernet, Overhead & Υπολογισμοί `Throughput`

### Θεωρία
Κάθε πλαίσιο Ethernet στη γραμμή φέρει **$38\text{ bytes}$** συνολικό overhead γύρω από το ωφέλιμο φορτίο:

| Πεδίο Γραμμής | `Preamble` + `SFD` | `Ethernet Header` (`DA+SA+Type`) | `Payload` (`Data/Pad`) | `FCS` (`CRC-32`) | `IFG` (Κενό) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Μέγεθος (`Bytes`) | $8\text{ B}$ ($7+1$) | $14\text{ B}$ ($6+6+2$) | $46\text{--}1500\text{ B}$ | $4\text{ B}$ | $12\text{ B}$ |
| Επίπεδο | Φυσικό (`H = 20 B` με `IFG`) | Πλαίσιο `L2` (`64–1518 B` με `Payload` & `FCS`) | Πακέτο `L3` (`IP`) | Πλαίσιο `L2` | Φυσικό |

### Οπτική Αποτύπωση

![Απόδοση Full-Duplex 1GbE ανά Μέγεθος Πλαισίου και Ανάκτηση με Frame Bursting](assets/06_s5_ethernet_efficiency_and_bursting.webp)

### Παραδείγματα Άμεσης Εφαρμογής (`Ύφος Εξετάσεων` & `Lab 2`)
1. **Κορεσμός Θύρας Switch (`64 B` έναντι `1518 B` με $H = 20\text{ B}$):**
   - `64 B` ($84\text{ B} = 672\text{ bits}$): $10^9 / 672 \approx \mathbf{1{,}488{,}095\text{ pps}}$ ($1.488\text{ Mpps}$).
   - `1518 B` ($1538\text{ B} = 12{,}304\text{ bits}$): $10^9 / 12{,}304 \approx \mathbf{81{,}274\text{ pps}}$ (`L2` TP $= 987.00\text{ Mbps}$· `L3` `1500 B` TP $= 975.29\text{ Mbps}$).
2. **Αμφισημία Πακέτου `512 B` (`2025_02_05` Θέμα 4):**
   - **Ερμηνεία Α (το `512 B` περιλαμβάνει `14B+4B`):** $L_{\text{payload}} = 494\text{ B}$, $L_{\text{wire}} = 512 + 20 = 532\text{ B} \implies 1000 \times \frac{494}{532} \approx \mathbf{928.57\text{ Mbps}}$.
   - **Ερμηνεία Β (το `512 B` είναι καθαρό payload):** $L_{\text{wire}} = 512 + 38 = 550\text{ B} \implies 1000 \times \frac{512}{550} \approx \mathbf{930.91\text{ Mbps}}$.
3. **`Jumbo Frame` `9000 B` (`ex07`, `Eth 14+4`, `IP 20`, `TCP 20+12` = $70\text{ B}$ εσωτερικές κεφαλίδες):**
   - $L_{\text{payload}} = 9000 - 70 = 8930\text{ B}$, $L_{\text{wire}} = 9000 + 20 = 9020\text{ B} \implies \text{Goodput} = 1000 \times \frac{8930}{9020} \approx \mathbf{990.02\text{ Mbps}}$ ($123.75\text{ MB/s}$, $99.00\%$).
4. **`Lab 2` Άσκηση 5 (`M = 64 B`, `E = 512 B`, `k = 10`, `H = 20 B`):**
   - **Χωρίς $H$:** $F_{\text{ideal}} = 1{,}953{,}125\text{ fps}$, $F_{\text{ext}} = 244{,}140.6\text{ fps}$, $T_{\text{burst}} = 8.704\ \mu\text{s}$, $F_{\text{burst}} = 1{,}148{,}897.1\text{ fps}$.
   - **Με $H = 20\text{ B}$:** $F_{\text{ideal,OH}} = 1{,}488{,}095.2\text{ fps}$, $F_{\text{ext,OH}} = 234{,}962.4\text{ fps}$ ($120.30\text{ Mbps}$), $F_{\text{burst,OH}} = \frac{10^{10}}{8(512 + 9\cdot 64 + 10\cdot 20)} \approx \mathbf{970{,}496.9\text{ fps}}$ ($496.89\text{ Mbps}$, $49.69\%$).

---

## 6. `10GbE` (`IEEE 802.3ae`) και `Metro Ethernet`

### Θεωρία
- **Αποκλειστικά `Full-Duplex`:** Το `IEEE 802.3ae` (2002) καταργεί οριστικά το `CSMA/CD`. Το αρχικό `802.3ae` αφορά **μόνο οπτικές ίνες**· αργότερα προστέθηκαν χάλκινο `10GBase-T` (`802.3an`: `Cat6` $55\text{ m}$, `Cat6a` $100\text{ m}$) και `SFP+` `DAC` Twinax ($7\text{ m}$).

| Πρότυπο `10GbE` | `PHY` | Μέσο & Μήκος Κύματος | Μέγιστη Εμβέλεια | Σημειώσεις |
| :--- | :--- | :--- | :--- | :--- |
| `10GBase-SR` | `LAN` | `MMF` ($850\text{ nm}$) | $33\text{ m}$ (`OM1`), $82\text{ m}$ (`OM2`), $300\text{ m}$ (`OM3`), $400\text{ m}$ (`OM4`) | Παλαιά προδιαγραφή $65\text{ m}$· `LC` (`SFP+`) |
| `10GBase-LRM` | `LAN` | `MMF` ($1310\text{ nm}$) | $220\text{ m}$ (`OM1`/`OM2`) | Για legacy υποδομές `MMF` |
| `10GBase-LR` | `LAN` | `SMF` ($1310\text{ nm}$) | $10\text{ km}$ | Τυπική ζεύξη `SMF` |
| `10GBase-ER` | `LAN` | `SMF` ($1550\text{ nm}$) | **$40\text{ km}$** | **Μέγιστη εμβέλεια `10GbE`** (`10 Gbps` max) |
| `10GBase-LX4` (`WWDM`) | `LAN` | `MMF` / `SMF` ($4 \times 3.125\text{ Gbps}$ @ $1310\text{ nm}$) | $300\text{ m}$ (`MMF`), $10\text{ km}$ (`SMF`) | Πολυπλεξία 4 μηκών κύματος (`8B/10B`, $12.5\text{ Gbaud}$) |
| `10GBase-SW`/`LW`/`EW` | `WAN` | `MMF` $850$ / `SMF` $1310$ / `SMF` $1550\text{ nm}$ | $65\text{ m}$ / $10\text{ km}$ / $40\text{ km}$ | Πλαισιοποίηση `SONET/SDH OC-192` στο `PHY` |
| `10GBase-T` | `LAN` | Χαλκός `Cat6` / `Cat6a` | $55\text{ m}$ / $100\text{ m}$ | Μεταγενέστερο `802.3an` (έως $500\text{ MHz}$) |

- **`LAN PHY` έναντι `WAN PHY`:** Ο `LAN PHY` χρησιμοποιεί κωδικοποίηση `64B/66B` ($10.3125\text{ Gbps}$ ρυθμός γραμμής για $10\text{ Gbps}$ `MAC`). Ο `WAN PHY` ενθυλακώνει Ethernet σε **`SONET/SDH OC-192` / `STM-64`** απευθείας στο `PHY` ($9.953\text{ Gbps}$ γραμμής / $9.58\text{ Gbps}$ payload), εξαλείφοντας την ανάγκη ακριβών routers μετατροπής Επιπέδου 3.
- **Υπηρεσίες `Metro Ethernet`:**
  1. **`E-Line` (`VLL`/`EPVS`):** Σημείου-προς-σημείο (`Point-to-Point`, εικονική μισθωμένη γραμμή).
  2. **`E-LAN` (`VPLS`/`TLS`):** Πολλαπλών-προς-πολλαπλά σημεία (`Multipoint-to-Multipoint`).
  3. **`E-Tree`:** Ριζωμένη δενδρική τοπολογία (`Point-to-Multipoint`, χωρίς απευθείας επικοινωνία μεταξύ φύλλων).

### Οπτική Αποτύπωση

![Εμβέλεια Μέσων 10GbE και Σύγκριση Ρυθμών LAN vs WAN PHY](assets/06_s6_10gbe_media_and_phy_rates.webp)

### Παράδειγμα Άμεσης Εφαρμογής (`Ύφος Εξετάσεων` — `2024_06` Θέμα 1.1)
Θύρα switch κέντρου δεδομένων με ένδειξη **`10GBase-ER`**:
- Μέγιστη ρυθμο-απόδοση: **$10\text{ Gbps}$**.
- Ρεαλιστικότερο μήκος ίνας μεταξύ $\{200\text{ m}, 500\text{ m}, 10\text{ km}, 40\text{ km}\}$: **$40\text{ km}$** (`ER` = Extended Reach, $1550\text{ nm}$ `SMF`).

---

## Λίστα Κοινών Παγίδων Εξετάσεων
1. **Παράλειψη του $2$ στο `CSMA/CD`:** Η ανίχνευση σύγκρουσης απαιτεί **`RTT` = $2d/v$**, όχι μονόδρομο $d/v$.
2. **Τιμή Ταχύτητας Σήματος $v$:** Ελέγξτε την εκφώνηση — στα θέματα εξετάσεων δίνεται συνήθως $v = 220{,}000\text{ km/s}$ ($1137\text{ B}$), ενώ στο `Lab 2` δίνεται $v = 200{,}000\text{ km/s}$ ($1250\text{ B}$).
3. **Υπολογισμός Wire Overhead:** Το συνολικό overhead στη γραμμή είναι **$38\text{ B}$** ($8\text{ B}$ Preamble + $14\text{ B}$ Hdr + $4\text{ B}$ FCS + $12\text{ B}$ IFG). Δηλώστε ρητά αν το δοσμένο μέγεθος πλαισίου (π.χ. $512\text{ B}$) περιλαμβάνει `14B+4B` ή είναι καθαρό payload.
4. **Δεκαδικά vs Δυαδικά Προθέματα:** Οι ρυθμοί δικτύου είναι δεκαδικοί ($1\text{ Gbps} = 10^9\text{ bit/s} = 125\text{ MB/s}$), ενώ μεγέθη αρχείων όπως `64 KB` χρησιμοποιούν $1024\text{ B}$.
5. **`CoS` έναντι `QoS`:** Το `1GbE` προσφέρει **`CoS`** (`best-effort QoS`), **όχι** ντετερμινιστικό `QoS`.
6. **Ανακρίβειες Πηγών:**
   - `Lectures/03_gigabit_ethernet/02_gigabit_ethernet_10g.pdf` (διαφάνεια «LAN Technologies»): Αναφέρει εσφαλμένα ότι το `10GbE` χρησιμοποιεί `CSMA/CD`. Ορθό (`IEEE 802.3ae`): **το `10GbE` είναι αυστηρά `full-duplex` ΧΩΡΙΣ `CSMA/CD`**.
   - `Resources/Books/gigabit_ethernet_theory_manual.pdf`: Αναγράφει `1514 B` στο §2.1.1.1 (χωρίς `4 B` `FCS`) αντί `1518 B`, και τυπογραφικά «64 και 128 bytes» (αντί `64 και 1518 bytes`) και «1 δισ. Bps» (αντί `bps`) στο §2.3.
