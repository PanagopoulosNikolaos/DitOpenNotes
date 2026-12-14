## Ερώτημα 1: Μέγιστη ζήτηση κίνησης (Peak demand)

Υπολογίζεται σε ένα ενιαίο βήμα, vectorized πάνω στο concurrency χωρίς ρητό loop: η `calcPeakDemand` μετατρέπει το `concurrency` σε numpy array (`np.atleast_1d`) και επιστρέφει μία γραμμή εξόδου για κάθε τιμή.

Τύποι, με τη σειρά:

1. $N_{\text{active}} = N \cdot C$ (`active_users`)
2. $D_{\text{peak}} = N_{\text{active}} \cdot R_{\text{user}}$ (Mbps, `peak_demand_mbps`)
3. $D_{\text{peak}}\,(\text{Gbps}) = D_{\text{peak}}\,(\text{Mbps}) / 1000$ (`peak_demand_gbps`)
4. $\rho = D_{\text{peak}}\,(\text{Gbps}) / A$ (πυκνότητα κίνησης σε Gbps/km², `traffic_density_gbps_per_km2`)

Μεταβλητές και τιμές (`calc.py`):

- Νοικοκυριά, $N$ = 3,000
- Επιθυμητός ρυθμός ανά ενεργό χρήστη, $R_{\text{user}}$ = 100 Mbps
- Βασικό concurrency, $C$ = 0.20 (20%)
- Εύρος ανάλυσης (sweep), $C$ = 0.10 έως 0.40 με βήμα 0.01 (31 τιμές)
- Έκταση περιοχής, $A$ = 25 km² (5 km × 5 km)

Αποτελέσματα στη βασική τιμή ($C = 0.20$): $N_{\text{active}} = 600$, $D_{\text{peak}} = 60,000$ Mbps = 60 Gbps, $\rho = 2.4$ Gbps/km². Σε όλο το εύρος του sweep, η $D_{\text{peak}}$ ανεβαίνει κατά 3 Gbps (3,000 Mbps) και η $\rho$ κατά 0.12 Gbps/km² για κάθε ποσοστιαία μονάδα (+0.01), από 30 Gbps ($\rho = 1.2$ Gbps/km²) στο 10% έως 120 Gbps ($\rho = 4.8$ Gbps/km²) στο 40%.

## Ερώτημα 2: FTTH PON/OLT dimensioning και οπτικός προϋπολογισμός

### 2.1 PON/OLT dimensioning

Τύποι, με τη σειρά (`calcFtthDimensioning`):

1. $N_{\text{ports}} = \lceil N / S \rceil$ (`pon_ports`)
2. $N_{\text{cards}} = \lceil N_{\text{ports}} / P_{\text{card}} \rceil$ (`line_cards`)
3. $N_{\text{active,branch}} = S \cdot C$ (`active_per_pon`)
4. $D_{\text{branch}} = S \cdot C \cdot R_{\text{user}}$ (`peak_load_mbps` / `peak_load_gbps`)
5. $U = D_{\text{branch}} / C_{\text{port}}$ (`utilization`)
6. Επιτυχία (pass) αν $U \le U_{\max}$ (`within_design_limit`)
7. $C_{\max} = C_{\text{port}} / (S \cdot R_{\text{user}})$ (`max_concurrency`), δηλαδή το concurrency στο οποίο ένας κλάδος φτάνει στο 100% της χωρητικότητάς του

Τα βήματα 1 και 2 εξαρτώνται μόνο από το split ratio. Τα βήματα 3–7 επαναλαμβάνονται για κάθε τιμή του concurrency: η `calcFtthDimensioning` έχει εξωτερικό loop στα split ratios και εσωτερικό loop στις τιμές του concurrency. Η στήλη `max_concurrency` δεν εξαρτάται από το `concurrency`, οπότε παραμένει ίδια σε κάθε γραμμή για το ίδιο split.

Μεταβλητές και τιμές (`calc.py`):

- Νοικοκυριά, $N$ = 3,000
- Split ratios, $S$ = 32 και 64 (1:32 και 1:64)
- Επιθυμητός ρυθμός, $R_{\text{user}}$ = 100 Mbps
- Concurrency, $C$ = 0.20 (βασικό), 0.10–0.40 (sweep)
- Χωρητικότητα GPON downstream ανά θύρα, $C_{\text{port}}$ = 2.488 Gbps (2,488 Mbps, προεπιλογή στην `calcFtthDimensioning`· στις σταθερές του `calc.py` υπάρχει και η τιμή upstream 1.244 Gbps = 1,244 Mbps)
- Όριο αξιοποίησης (utilization ceiling), $U_{\max}$ = 0.80 (παραδοχή)
- Θύρες PON ανά line card, $P_{\text{card}}$ = 16 (παραδοχή)

| Μέγεθος | 1:32 | 1:64 |
|---|---:|---:|
| $N_{\text{ports}}$ | 94 | 47 |
| $N_{\text{cards}}$ | 6 | 3 |
| $N_{\text{active,branch}}$ στο 20% | 6.4 | 12.8 |
| $D_{\text{branch}}$ στο 20% | 640 Mbps (0.64 Gbps) | 1,280 Mbps (1.28 Gbps) |
| $U$ στο 20% | 25.7% | 51.4% |
| $C_{\max}$ (100% φορτίο) | 0.7775 (~0.778) | 0.38875 (~0.389) |
| Μεγαλύτερο $C$ του sweep με $U \le 0.80$ | 0.40 (περνάνε και οι 31 τιμές) | 0.31 (περνάνε 22 από τις 31 τιμές) |
| $U$ στο 40% | 51.4% | 102.9% (υπερβαίνει το 100% του GPON) |

Σημειώσεις:
- Το όριο σχεδίασης $U \le 0.80$ αντιστοιχεί σε μέγιστο επιτρεπτό concurrency $0.80 \cdot C_{\max}$, δηλαδή `0.622` για 1:32 και `0.311` για 1:64 (γι' αυτό στο 1:64 το `0.31` περνάει με `U = 79.7%`, ενώ το `0.32` αποτυγχάνει με `U = 82.3%`).
- Τόσο με 94 θύρες (1:32) όσο και με 47 θύρες (1:64) προκύπτουν $3,008$ διαθέσιμες θέσεις, άρα $3,008 - 3,000 = 8$ αχρησιμοποίητες θέσεις.

### 2.2 Οπτικός προϋπολογισμός (Optical power budget)

Τύποι, με τη σειρά (`calcOpticalBudget`):

1. $L_{\text{fiber}} = \alpha \cdot d$ (`fiber_loss_db`)
2. $L_{\text{split}}$ (`splitter_loss_db`): τιμή από πίνακα ανά split ratio (17.0 dB για 1:32, 20.5 dB για 1:64 — οι ιδανικές τιμές $10\log_{10}32 \approx 15.05$ dB και $10\log_{10}64 \approx 18.06$ dB είναι μόνο θεωρητική αναφορά)
3. $L_{\text{conn}} = n_c \cdot \ell_c$ (`connector_loss_db`)
4. $L_{\text{splice}} = n_s \cdot \ell_s$ (`splice_loss_db`)
5. $L_{\text{total}} = L_{\text{fiber}} + L_{\text{split}} + L_{\text{conn}} + L_{\text{splice}} + M$ (`total_loss_db`)
6. Περιθώριο (margin / headroom) $= B_{\text{class}} - L_{\text{total}}$· περνάει (pass) αν το περιθώριο είναι $\ge 0$ dB

Ο κώδικας προσθέτει το περιθώριο ασφαλείας $M$ μέσα στο `total_loss_db`, οπότε οι τιμές `margin_class_b_plus_db` και `margin_class_c_plus_db` δείχνουν τι απομένει αφού συνυπολογιστεί και το $M$. Γίνεται ένα loop πάνω στα split ratios και οι έλεγχοι για Class B+ και Class C+ βγαίνουν σε ξεχωριστές στήλες.

Μεταβλητές και τιμές (`calc.py`):

- Μήκος οπτικής ίνας, $d$ = 8.0 km (παραδοχή)
- Εξασθένηση ίνας, $\alpha$ = 0.35 dB/km (στα 1310 nm, upstream χειρότερη περίπτωση)
- Απώλεια splitter, $L_{\text{split}}$ = 17.0 dB για 1:32, 20.5 dB για 1:64
- Connectors, $n_c$ = 2, με $\ell_c$ = 0.5 dB το καθένα
- Κολλήσεις (splices), $n_s$ = 4, με $\ell_s$ = 0.1 dB η καθεμία
- Περιθώριο ασφαλείας (safety margin), $M$ = 3.0 dB
- Οπτικός προϋπολογισμός κλάσεων GPON, $B_{\text{B+}}$ = 28.0 dB και $B_{\text{C+}}$ = 32.0 dB

| Μέγεθος | 1:32 | 1:64 |
|---|---:|---:|
| $L_{\text{fiber}}$ | 2.8 dB | 2.8 dB |
| $L_{\text{split}}$ | 17.0 dB | 20.5 dB |
| $L_{\text{conn}}$, $L_{\text{splice}}$ | 1.0 dB, 0.4 dB | 1.0 dB, 0.4 dB |
| $L_{\text{total}}$ (με $M = 3.0$ dB) | 24.2 dB | 27.7 dB |
| Περιθώριο B+ (28.0 dB) | 3.8 dB (pass) | 0.3 dB (pass) |
| Περιθώριο C+ (32.0 dB) | 7.8 dB (pass) | 4.3 dB (pass) |

Με απόσταση 8 km, 2 connectors και 4 splices, περνάνε και τα δύο splits. Παρ' όλα αυτά, στο 1:64 το περιθώριο για Class B+ είναι οριακό (μόλις 0.3 dB), οπότε μεγαλύτερο μήκος ίνας ή περισσότερα splices θα απαιτούσαν οπτικά Class C+.

## Ερώτημα 3: Χωρητικότητα 5G ανά κυψέλη (cell)

### 3.1 Χωρητικότητα μίας κυψέλης

Τύποι, με τη σειρά (`calcCellCapacity`):

1. $\gamma = 10^{\text{SINR}_{\text{dB}}/10}$ (`sinr_linear` — μετατροπή του SINR από dB σε γραμμική κλίμακα πριν μπει στον λογάριθμο)
2. $\eta_{\text{spec}} = \log_2(1 + \gamma)$ (bps/Hz, `spectral_efficiency_bps_hz`)
3. $C_{\text{cell}} = \eta \cdot B \cdot \log_2(1 + \gamma)$ (Mbps, `cell_capacity_mbps`, και `/ 1000` για `cell_capacity_gbps`)

Ο υπολογισμός είναι vectorized πάνω στα σενάρια SINR, χωρίς ρητό loop.

Μεταβλητές και τιμές (`calc.py`):

- Εύρος ζώνης (bandwidth), $B$ = 100.0 MHz
- Συντελεστής απόδοσης/overhead, $\eta$ = 0.75
- Σενάρια SINR = 5.0, 10.0 και 15.0 dB

| SINR | $\gamma$ | $\log_2(1+\gamma)$ | $C_{\text{cell}}$ |
|---:|---:|---:|---:|
| 5 dB | 3.1623 | 2.0574 bps/Hz | 154.303 Mbps (0.1543 Gbps) |
| 10 dB | 10.0000 | 3.4594 bps/Hz | 259.457 Mbps (0.2595 Gbps) |
| 15 dB | 31.6228 | 5.0278 bps/Hz | 377.086 Mbps (0.3771 Gbps) |

### 3.2 Κυψέλες και sites βάσει χωρητικότητας

Τύποι, με τη σειρά (`calcCellsFromCapacity` — το Ερώτημα 1 δίνει την $D_{\text{peak}}$ και το 3.1 τη $C_{\text{cell}}$):

1. $N_{\text{cap}} = \lceil D_{\text{peak}} / C_{\text{cell}} \rceil$ (`cells_required`, με `cells_exact = D_peak / C_cell`)
2. $N_{\text{sites}} = \lceil N_{\text{cap}} / n_{\text{sec}} \rceil$ (`sites_required`)
3. Ενεργά νοικοκυριά ανά κυψέλη $= N_{\text{active}} / N_{\text{cap}}$ (`active_per_cell`)
4. Λόγος φόρτου κυψέλης $= D_{\text{peak}} / (N_{\text{cap}} \cdot C_{\text{cell}})$ (`cell_load_ratio`, πάντα $\le 1$)

Loops: το εξωτερικό loop τρέχει στα σενάρια SINR και το εσωτερικό στις τιμές του concurrency.

Μεταβλητές και τιμές (`calc.py`):

- Μέγιστη ζήτηση, $D_{\text{peak}}$ = 30,000 Mbps στο 10%, 60,000 Mbps στο 20%, 120,000 Mbps στο 40%
- Τομείς (sectors) ανά site, $n_{\text{sec}}$ = 3
- Χωρητικότητα κυψέλης, $C_{\text{cell}}$ = 154.303, 259.457 και 377.086 Mbps

| SINR | $N_{\text{cap}}$ στο 10% | στο 20% | στο 40% | Sites στο 10% | στο 20% | στο 40% |
|---:|---:|---:|---:|---:|---:|---:|
| 5 dB | 195 | 389 | 778 | 65 | 130 | 260 |
| 10 dB | 116 | 232 | 463 | 39 | 78 | 155 |
| 15 dB | 80 | 160 | 319 | 27 | 54 | 107 |

Στο 20% concurrency, τα ενεργά νοικοκυριά ανά κυψέλη (`active_per_cell`) είναι 1.54 (5 dB), 2.59 (10 dB) και 3.75 (15 dB), με λόγο φόρτου (`cell_load_ratio`) πάνω από `0.994` σε όλες τις περιπτώσεις.

## Ερώτημα 4: Κάλυψη και σύγκριση με χωρητικότητα

### 4.1 Κυψέλες κάλυψης (Coverage-driven cells)

Τύποι, με τη σειρά (`calcCoverageCells`, με προεπιλογή το εξάγωνο `shape="hex"`):

1. $A_{\text{hex}} = \tfrac{3\sqrt{3}}{2}r^2$ για εξάγωνο, ή $A_{\text{circle}} = \pi r^2$ για κύκλο (`cell_area_km2`)
2. $N_{\text{cov}} = \lceil A / A_{\text{cell}} \rceil$ (`cells_coverage`, με `cells_exact = A / A_cell`)

Ο υπολογισμός είναι vectorized πάνω στις ακτίνες, χωρίς ρητό loop.

Μεταβλητές και τιμές (`calc.py`):

- Έκταση, $A$ = 25.0 km²
- Ακτίνα κυψέλης, $r$ = 0.5, 1.0 και 1.5 km

| Ακτίνα $r$ | $A_{\text{hex}}$ | $N_{\text{cov}}$ (εξάγωνο) | $A_{\text{circle}}$ | $N_{\text{cov}}$ (κύκλος) |
|---:|---:|---:|---:|---:|
| 0.5 km | 0.6495 km² | 39 | 0.7854 km² | 32 |
| 1.0 km | 2.5981 km² | 10 | 3.1416 km² | 8 |
| 1.5 km | 5.8457 km² | 5 | 7.0686 km² | 4 |

Το πλήθος για τον κύκλο αποτελεί αυστηρό γεωμετρικό κάτω όριο γιατί αγνοεί τις επικαλύψεις, ενώ τα εξάγωνα καλύπτουν το επίπεδο χωρίς κενά.

### 4.2 Σύγκριση κάλυψης με χωρητικότητα

Τύποι, με τη σειρά (`calcCoverageVsCapacity`):

1. $N_{\text{design}} = \max(N_{\text{cap}}, N_{\text{cov}})$ (`cells_design`)
2. $N_{\text{sites}} = \lceil N_{\text{design}} / n_{\text{sec}} \rceil$ (`sites_design`)
3. Ο δεσμευτικός περιορισμός (`binding_constraint`) είναι όποιο από τα $N_{\text{cap}}$ και $N_{\text{cov}}$ είναι μεγαλύτερο (`"capacity"` αν $N_{\text{cap}} \ge N_{\text{cov}}$)
4. Λόγος $= N_{\text{cap}} / N_{\text{cov}}$ (`capacity_to_coverage_ratio`)
5. Ισοδύναμη ακτίνα κυψέλης για ομοιόμορφη κατανομή: $r_{\text{cap}} = \sqrt{A / (\pi N_{\text{cap}})}$ (`capacity_equiv_radius_km`)

Loops: το εξωτερικό loop τρέχει στις γραμμές χωρητικότητας (SINR) και το εσωτερικό στις ακτίνες κάλυψης. Στο βασικό concurrency 20%, οι είσοδοι χωρητικότητας είναι $N_{\text{cap}}$ = 389, 232 και 160 (με προεπιλογή `shape="hex"`, οπότε $N_{\text{cov}}$ = 39, 10 και 5).

| SINR | Λόγος στα 0.5 km | στα 1.0 km | στα 1.5 km | $r_{\text{cap}}$ (έξοδος κώδικα) |
|---:|---:|---:|---:|---:|
| 5 dB | 9.97 | 38.9 | 77.8 | 0.143 km |
| 10 dB | 5.95 | 23.2 | 46.4 | 0.185 km |
| 15 dB | 4.10 | 16.0 | 32.0 | 0.223 km |

Οι λόγοι στον πίνακα αντιστοιχούν στο εξαγωνικό μοντέλο (`shape="hex"`). Σε κάθε περίπτωση κυριαρχεί η χωρητικότητα (`capacity`), άρα $N_{\text{design}} = N_{\text{cap}}$ και τα απαιτούμενα sites είναι $N_{\text{sites}}$ = 130, 78 και 54. Σημείωση: η `calcCoverageVsCapacity` υπολογίζει πάντα το `capacity_equiv_radius_km` με τον τύπο του κύκλου $\sqrt{A / (\pi N_{\text{cap}})}$ ακόμα και όταν `shape="hex"` (αν υπολογιζόταν με εμβαδό εξαγώνου, οι αντίστοιχες τιμές θα ήταν 0.157, 0.204 και 0.245 km).

## Ερώτημα 5: Δείκτης κόστους (Cost indicator)

### 5.1 Κόστος FTTH

Τύποι, με τη σειρά (`calcFtthCost`, loop πάνω στα split ratios, με $N_{\text{ports}} = \lceil N / S \rceil$):

1. $C_{\text{OLT}} = N_{\text{ports}} \cdot c_{\text{port}}$ (`olt_cost_eur`)
2. $C_{\text{ONU}} = N \cdot c_{\text{ONU}}$ (`onu_cost_eur`)
3. $C_{\text{passive}} = N \cdot c_{\text{passive}}$ (`passive_cost_eur`)
4. $C_{\text{FTTH}} = C_{\text{OLT}} + C_{\text{ONU}} + C_{\text{passive}}$ (`total_cost_eur`)
5. $c_{\text{HH}} = C_{\text{FTTH}} / N$ (`cost_per_household_eur`)

Μεταβλητές και τιμές (`calc.py`):

- Κόστος θύρας OLT, $c_{\text{port}}$ = 700 €
- Κόστος ONU, $c_{\text{ONU}}$ = 70 €
- Κόστος παθητικού δικτύου (passive/fiber) ανά νοικοκυριό, $c_{\text{passive}}$ = 800 € (παραδοχή)

| Στοιχείο | 1:32 | 1:64 |
|---|---:|---:|
| $C_{\text{OLT}}$ | 65,800 € | 32,900 € |
| $C_{\text{ONU}}$ | 210,000 € | 210,000 € |
| $C_{\text{passive}}$ | 2,400,000 € | 2,400,000 € |
| $C_{\text{FTTH}}$ | 2,675,800 € | 2,642,900 € |
| $c_{\text{HH}}$ | 891.93 € | 880.97 € |

Το κόστος του FTTH δεν εξαρτάται από το concurrency.

### 5.2 Κόστος 5G FWA

Τύποι, με τη σειρά (`calc5gCost`, με $N_{\text{sites}}$ από τα 3.2 και 4.2):

1. $C_{\text{sites}} = N_{\text{sites}} \cdot c_{\text{site}}$ (`site_cost_eur`)
2. $C_{\text{CPE}} = N \cdot c_{\text{CPE}}$ (`cpe_cost_eur`)
3. $C_{\text{5G}} = C_{\text{sites}} + C_{\text{CPE}}$ (`total_cost_eur`)
4. $c_{\text{HH}} = C_{\text{5G}} / N$ (`cost_per_household_eur`)

Loop: η `calc5gCost` κάνει loop στις τιμές του `concurrency` (από προεπιλογή τρέχει μόνο για το βασικό `0.20`) και σε κάθε επανάληψη καλεί την `calcCoverageVsCapacity`, η οποία έχει τα δικά της loops για SINR και ακτίνα. Οι γραμμές για τις διάφορες ακτίνες βγαίνουν ίδιες, γιατί σε όλα τα σενάρια δεσμεύει η χωρητικότητα.

Μεταβλητές και τιμές (`calc.py`):

- Κόστος ανά site, $c_{\text{site}}$ = 85,000 € (gNodeB, κεραίες, ιστός/πολιτικά έργα και backhaul)
- Κόστος CPE ανά νοικοκυριό, $c_{\text{CPE}}$ = 180 €
- Συνολικό κόστος CPE, $C_{\text{CPE}}$ = 540,000 €

| SINR | Sites (20%) | $C_{\text{5G}}$ (20%) | $c_{\text{HH}}$ (20%) | Sites (40%) | $C_{\text{5G}}$ (40%) | $c_{\text{HH}}$ (40%) |
|---:|---:|---:|---:|---:|---:|---:|
| 5 dB | 130 | 11,590,000 € | 3,863.33 € | 260 | 22,640,000 € | 7,546.67 € |
| 10 dB | 78 | 7,170,000 € | 2,390.00 € | 155 | 13,715,000 € | 4,571.67 € |
| 15 dB | 54 | 5,130,000 € | 1,710.00 € | 107 | 9,635,000 € | 3,211.67 € |

### 5.3 Σημείο ισορροπίας (Break-even)

Τύπος (αναλυτικός έλεγχος από τα αποτελέσματα των `calcFtthCost` και `calc5gCost`, δεν υπολογίζεται σε ξεχωριστή συνάρτηση του `calc.py`):

$$N_{\text{sites}}^{*} = \frac{C_{\text{FTTH}} - C_{\text{CPE}}}{c_{\text{site}}}$$

Για split 1:32 προκύπτει $N_{\text{sites}}^{*} = (2,675,800 - 540,000) / 85,000 \approx 25.13$ sites, ενώ για 1:64 προκύπτει $(2,642,900 - 540,000) / 85,000 = 24.74$ sites. Ακόμα και στο καλύτερο σενάριο 5G στο 20% concurrency (15 dB) απαιτούνται 54 sites, οπότε το FTTH βγαίνει οικονομικότερο σε κάθε εξεταζόμενο σενάριο. Πρόκειται για απλοποιημένη σύγκριση μόνο ως προς το CAPEX: στο `calc.py` το κόστος ανά site (85,000 €) περιλαμβάνει εξοπλισμό 5G και backhaul, αλλά μένουν εκτός οι άδειες φάσματος και τα λειτουργικά έξοδα (OPEX).
