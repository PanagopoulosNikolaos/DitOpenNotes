# Ενότητα 04: Optical Link Design & Power Budget Engineering (Σχεδιασμός Οπτικής Ζεύξης και Ισοζύγιο Ισχύος)

> **Πηγή scope:** `Resources/Meta/mindmap.md` (Ενότητα 04)
> **Σχετικά εργαστήρια / εξετάσεις:** `Exercises/Lab/lab_02_complete/lab_02_assignment.pdf`, `Exam_paper_2024_11_06_Midterm_1_Team_I.md`, `Exam_paper_2025_02_05_Team_III.md`
> **Τοπικές πηγές:** `Lectures/01_optical_broadband_networks/02_optical_attenuation.pdf`, `Lectures/01_optical_broadband_networks/optical_losses_table.pdf`, `Exercises/General/Problem_Sets/ex01_optical_networks.pdf`, `Exercises/General/Problem_Sets/ex02_optical_networks.pdf`, `Exercises/General/Problem_Sets/ex03_optical_networks.pdf`, `Exercises/General/Problem_Sets/ex04_optical_networks.pdf`, `Exercises/Lab/lab_02_complete/lab_02_assignment.pdf`
> **Κενά που συμπληρώθηκαν εξωτερικά:** Συστηματικός έλεγχος υπερφόρτωσης δέκτη (`receiver overload` με $P_{\text{tx,max}}$) και τυπικό περιθώριο γήρανσης/ασφαλείας ($M_{\text{sys}} = 3\text{ dB}$).

## Πίνακας Περιεχομένων
- [04.1 Link Loss Accounting (Καταγραφή Απωλειών Ζεύξης)](#041-link-loss-accounting-καταγραφή-απωλειών-ζεύξης)
- [04.2 Power Budget & System Margin (Ισοζύγιο Ισχύος και Περιθώριο Συστήματος)](#042-power-budget--system-margin-ισοζύγιο-ισχύος-και-περιθώριο-συστήματος)
- [Οδηγός Προετοιμασίας Εξετάσεων](#οδηγός-προετοιμασίας-εξετάσεων)
- [Σύνοψη Ενότητας](#σύνοψη-ενότητας)

---

## 04.1 Link Loss Accounting (Καταγραφή Απωλειών Ζεύξης)

### Βασική Θεωρία και Ορισμοί

Ο σχεδιασμός μιας παθητικής οπτικής ζεύξης από άκρο σε άκρο ξεκινά από την άθροιση όλων των πηγών εξασθένησης (`link loss accounting`). Οι συνολικές απώλειες $L_{\text{total}}$ (σε $\text{dB}$) αποτελούνται από:

1. **Απώλεια διάδοσης ίνας (`Fiber Propagation Loss`, $L_{\text{fiber}}$):** Η ενδογενής εξασθένηση του μέσου κατά μήκος $d$ ($\text{km}$), ανάλογη της ειδικής εξασθένησης $\alpha$ ($\text{dB/km}$).
2. **Απώλειες συνδέσεων (`Connection Losses`, $L_{\text{conn}}$):** Το άθροισμα των απωλειών από $N_s$ συγκολλήσεις/συναρμογές (`splices`, με απώλεια $L_s$ έκαστη) και $N_c$ οπτικούς συνδετήρες (`connectors`, με απώλεια $L_c$ έκαστος).
3. **Λοιπές απώλειες (`Other Losses`, $L_{\text{other}}$):** Τυχόν παθητικοί διαχωριστές (`splitters`), ζεύκτες (`couplers`), πολυπλέκτες `WDM` ή απώλειες σύζευξης (`coupling losses`).

**Τυπικός Πίνακας Απωλειών Οπτικών Ινών Μαθήματος (`optical_losses_table.pdf`):**

| Μήκος Κύματος / Τύπος Ίνας | Διάμετρος Πυρήνα | Εξασθένηση $\alpha$ ($\text{dB/km}$) | Συγκόλληση / Splice $L_s$ ($\text{dB}$) | Συνδετήρας / Connector $L_c$ ($\text{dB}$) | Modal Bandwidth ($\text{MHz}\cdot\text{km}$) |
|---|---|---|---|---|---|
| $850\text{ nm}$ `MM` | $50\ \mu\text{m}$ | $2.40\text{ dB/km}$ | $0.10\text{ dB}$ | $0.75\text{ dB}$ | $500$ |
| $850\text{ nm}$ `MM` | $62.5/125\ \mu\text{m}$ | $3.00\text{ dB/km}$ | $0.10\text{ dB}$ | $0.75\text{ dB}$ | $200$ |
| $1300\text{ nm}$ `MM` | $50\ \mu\text{m}$ | $0.70\text{ dB/km}$ | $0.10\text{ dB}$ | $0.75\text{ dB}$ | $500$ |
| $1300\text{ nm}$ `MM` | $62.5/125\ \mu\text{m}$ | $0.75\text{ dB/km}$ | $0.10\text{ dB}$ | $0.75\text{ dB}$ | $500$ |
| $1310\text{ nm}$ `SM` | $9\ \mu\text{m}$ | $0.35\text{ dB/km}$ | $0.01\text{ dB}$ | $0.75\text{ dB}$ | `-` |
| $1550\text{ nm}$ `SM` | $9\ \mu\text{m}$ | $0.22\text{ dB/km}$ | $0.01\text{ dB}$ | $0.75\text{ dB}$ | `-` |

### Τύποι και Παραγωγές

Η απώλεια διάδοσης της ίνας και οι απώλειες συνδέσεων δίνονται από:

$$L_{\text{fiber}} = \alpha \cdot d \quad (\text{dB})$$

$$L_{\text{conn}} = N_s L_s + N_c L_c \quad (\text{dB})$$

Η συνολική απώλεια ζεύξης είναι το αλγεβρικό άθροισμα σε $\text{dB}$:

$$L_{\text{total}} = \alpha \cdot d + N_s L_s + N_c L_c + L_{\text{other}} \quad (\text{dB})$$

Από τον ορισμό της εξασθένησης $L_{\text{total}} = 10\log_{10}(P_{\text{in}}/P_{\text{out}})$, το αδιάστατο κλάσμα διατήρησης ισχύος ($\eta_P$) και ο λόγος ισχύος εισόδου προς έξοδο προκύπτουν αντίστοιχα:

$$\eta_P = \frac{P_{\text{out}}}{P_{\text{in}}} = 10^{-L_{\text{total}}/10}, \qquad \frac{P_{\text{in}}}{P_{\text{out}}} = 10^{L_{\text{total}}/10}$$

> **Πρακτική Σημείωση:** Στον τυπικό πίνακα του μαθήματος, κάθε συνδετήρας (`connector`) έχει απώλεια $L_c = 0.75\text{ dB}$ ανεξάρτητα από τον τύπο της ίνας, ενώ οι συγκολλήσεις (`splices`) διαφέρουν: $0.10\text{ dB}$ στις πολύτροπες (`MM`) έναντι $0.01\text{ dB}$ στις μονότροπες (`SM`).

### Λυμένες Ασκήσεις

`Κατηγορία: Μεσαίο (5 ασκήσεις) — αιτιολογία: συνδυασμός πίνακα απωλειών, πολλαπλών συνιστωσών, αντίστροφης εξαγωγής α και μετατροπής dB σε κλάσμα γραμμικής ισχύος.`

#### Άσκηση 04.1.1 (Εύκολη): Συνολική Απώλεια Ζεύξης `SMF` στα $1310\text{ nm}$ (Ύφος `ex02`)
**Εκφώνηση:** *(Βασισμένη στο `ex02_optical_networks.pdf`, Άσκηση 1.1)* Για οπτική γραμμή μήκους $d = 10\text{ km}$ με μονότροπη οπτική ίνα (`SMF`) στα $1310\text{ nm}$, η οποία περιλαμβάνει $1$ συναρμογή (`splice`) και $2$ συνδετήρες στα άκρα (`connectors`), να υπολογιστεί η συνολική απώλεια σήματος με βάση τον πίνακα απωλειών του μαθήματος.

**Λύση:**
1. Από τον πίνακα απωλειών για $1310\text{ nm}$ `SM`: $\alpha = 0.35\text{ dB/km}$, $L_s = 0.01\text{ dB}$, $L_c = 0.75\text{ dB}$.
2. Υπολογίζουμε την απώλεια της ίνας:
   $$L_{\text{fiber}} = 0.35\text{ dB/km} \times 10\text{ km} = 3.50\text{ dB}$$
3. Υπολογίζουμε τις απώλειες συνδέσεων ($N_s = 1$, $N_c = 2$):
   $$L_{\text{conn}} = (1 \times 0.01\text{ dB}) + (2 \times 0.75\text{ dB}) = 0.01 + 1.50 = 1.51\text{ dB}$$
4. Συνολική απώλεια:
   $$L_{\text{total}} = 3.50\text{ dB} + 1.51\text{ dB} = 5.01\text{ dB}$$

**Απάντηση:** $L_{\text{total}} = 5.01\text{ dB}$.

#### Άσκηση 04.1.2 (Μέτρια): Ζεύξη `MMF` $62.5/125\ \mu\text{m}$ στα $850\text{ nm}$ και Διατήρηση Ισχύος
**Εκφώνηση:** Μία πολύτροπη ίνα `MMF` $62.5/125\ \mu\text{m}$ στα $850\text{ nm}$ έχει μήκος $d = 1.5\text{ km}$, $N_s = 2$ συγκολλήσεις και $N_c = 4$ συνδετήρες. (α) Να υπολογιστούν η απώλεια ίνας $L_{\text{fiber}}$, η απώλεια συνδέσεων $L_{\text{conn}}$ και η συνολική απώλεια $L_{\text{total}}$. (β) Ποιο ποσοστό της αρχικής ισχύος φτάνει στον δέκτη;

**Λύση:**
1. Από τον πίνακα για $850\text{ nm}$ `MM` ($62.5/125\ \mu\text{m}$): $\alpha = 3.00\text{ dB/km}$, $L_s = 0.10\text{ dB}$, $L_c = 0.75\text{ dB}$.
2. Απώλεια ίνας και συνδέσεων:
   $$L_{\text{fiber}} = 3.00\text{ dB/km} \times 1.5\text{ km} = 4.50\text{ dB}$$
   $$L_{\text{conn}} = (2 \times 0.10\text{ dB}) + (4 \times 0.75\text{ dB}) = 0.20 + 3.00 = 3.20\text{ dB}$$
3. Συνολική απώλεια:
   $$L_{\text{total}} = 4.50 + 3.20 = 7.70\text{ dB}$$
4. Κλάσμα ισχύος στον δέκτη:
   $$\eta_P = \frac{P_{\text{out}}}{P_{\text{in}}} = 10^{-7.70/10} = 10^{-0.77} \approx 0.1698 \implies 16.98\%$$

**Απάντηση:** (α) $L_{\text{fiber}} = 4.50\text{ dB}$, $L_{\text{conn}} = 3.20\text{ dB}$, $L_{\text{total}} = 7.70\text{ dB}$. (β) Φτάνει το $16.98\%$ της ισχύος.

#### Άσκηση 04.1.3 (Μέτρια): Απώλεια Γραμμής `SMF` $1550\text{ nm}$ με Περιθώριο Ασφαλείας (Ύφος Προόδου 1)
**Εκφώνηση:** *(Βασισμένη στο `Exam_paper_2024_11_06_Midterm_1_Team_I.md`, Θέμα 4.2)* Μονότροπη οπτική ίνα (`SMF`) στα $1550\text{ nm}$ έχει μήκος $d = 5\text{ km}$, $2$ συνδετήρες στα άκρα και $2$ ενδιάμεσες συγκολλήσεις (`splices`). Με βάση τον πίνακα απωλειών του μαθήματος, να υπολογιστεί η απώλεια της γραμμής καθώς και η μέγιστη απώλεια σχεδιασμού αν προστεθεί περιθώριο ασφαλείας $M_{\text{sys}} = 3\text{ dB}$.

**Λύση:**
1. Από τον πίνακα για $1550\text{ nm}$ `SM`: $\alpha = 0.22\text{ dB/km}$, $L_s = 0.01\text{ dB}$, $L_c = 0.75\text{ dB}$.
2. Απώλεια στοιχείων ζεύξης:
   $$L_{\text{total}} = (0.22 \times 5) + (2 \times 0.01) + (2 \times 0.75) = 1.10 + 0.02 + 1.50 = 2.62\text{ dB}$$
3. Προσθέτοντας το περιθώριο ασφαλείας $M_{\text{sys}} = 3\text{ dB}$:
   $$L_{\text{design,max}} = 2.62\text{ dB} + 3.00\text{ dB} = 5.62\text{ dB}$$

> **Ανακρίβεια Πηγής:** Στο `Exam_paper_2024_11_06_Midterm_1_Team_I.md` (Θέμα 4.2), το περιθώριο αναγράφεται εσφαλμένα ως `3 dBm`. Το περιθώριο (`margin`) είναι διαφορά στάθμης και μετράται αυστηρά σε **`dB`**, όχι σε `dBm`.

**Απάντηση:** $L_{\text{total}} = 2.62\text{ dB}$· με περιθώριο $3\text{ dB}$, η μέγιστη απώλεια σχεδιασμού είναι $5.62\text{ dB}$.

#### Άσκηση 04.1.4 (Δύσκολη): Εκτίμηση $\alpha$ και Κλιμάκωση Ζεύξης με Συνδετήρες (Ύφος `ex03`)
**Εκφώνηση:** *(Βασισμένη στο `ex03_optical_networks.pdf`, Άσκηση 3.1)* Μία οπτική ίνα μήκους $8\text{ km}$ τροφοδοτείται με $P_{\text{in}} = 120\ \mu\text{W}$ και αποδίδει στην έξοδο $P_{\text{out}} = 3\ \mu\text{W}$. (α) Υπολογίστε τη συνολική εξασθένηση σε $\text{dB}$ και την ειδική εξασθένηση $\alpha$ ($\text{dB/km}$). (β) Εάν η ίδια ίνα χρησιμοποιηθεί σε ζεύξη μήκους $10\text{ km}$ με $9$ ενδιάμεσους συνδετήρες (ανά $1\text{ km}$ κατά μήκος της ζεύξης, $L_c = 1\text{ dB}$ έκαστος, χωρίς συγκολλήσεις), ποια είναι η συνολική εξασθένηση; (γ) Ποιος είναι ο γραμμικός λόγος $P_{\text{in}}/P_{\text{out}}$ για το ερώτημα (β);

**Λύση:**
1. Συνολική και ειδική εξασθένηση στα $8\text{ km}$:
   $$A_{\text{dB}} = 10\log_{10}\left(\frac{120\ \mu\text{W}}{3\ \mu\text{W}}\right) = 10\log_{10}(40) \approx 16.021\text{ dB}$$
   $$\alpha = \frac{16.021\text{ dB}}{8\text{ km}} \approx 2.003\text{ dB/km}$$
2. Συνολική εξασθένηση στα $10\text{ km}$ με $N_c = 9$ συνδετήρες των $1\text{ dB}$:
   $$L_{\text{total}} = (2.0026\text{ dB/km} \times 10\text{ km}) + (9 \times 1\text{ dB}) = 20.026 + 9.000 = 29.026\text{ dB}$$
3. Γραμμικός λόγος ισχύος εισόδου προς έξοδο:
   $$\frac{P_{\text{in}}}{P_{\text{out}}} = 10^{29.0257/10} = 10^{2.90257} \approx 799.05$$

**Απάντηση:** (α) $16.02\text{ dB}$ και $\alpha \approx 2.003\text{ dB/km}$. (β) $L_{\text{total}} \approx 29.03\text{ dB}$. (γ) $P_{\text{in}}/P_{\text{out}} \approx 799.1$.

#### Άσκηση 04.1.5 (Δύσκολη): Αντίστροφος Υπολογισμός Συντελεστή $\alpha$ Παρουσία Συγκολλήσεων (Ύφος `ex03`)
**Εκφώνηση:** *(Βασισμένη στο `ex03_optical_networks.pdf`, Άσκηση 3.3)* Σε οπτικό καλώδιο μήκους $d = 100\text{ km}$ εισέρχεται οπτική ισχύς $P_{\text{in}} = 2\text{ mW}$ και εξέρχεται ισχύς $P_{\text{out}} = 0.5\ \mu\text{W}$. Κατά μήκος του καλωδίου υπάρχουν $N_s = 40$ συγκολλήσεις (`splices`), καθεμία με εξασθένηση $L_s = 0.1\text{ dB}$. Να υπολογιστεί ο συντελεστής εξασθένησης $\alpha$ της ίνας σε $\text{dB/km}$.

**Λύση:**
1. Μετατρέπουμε τις ισχείς στην ίδια μονάδα ($\text{mW}$): $P_{\text{out}} = 0.5\ \mu\text{W} = 0.0005\text{ mW}$.
2. Υπολογίζουμε τη συνολική εξασθένηση της ζεύξης:
   $$L_{\text{total}} = 10\log_{10}\left(\frac{2\text{ mW}}{0.0005\text{ mW}}\right) = 10\log_{10}(4000) \approx 36.021\text{ dB}$$
3. Αφαιρούμε τις απώλειες των $40$ συγκολλήσεων:
   $$L_{\text{splices}} = 40 \times 0.1\text{ dB} = 4.00\text{ dB}$$
   $$L_{\text{fiber}} = L_{\text{total}} - L_{\text{splices}} = 36.021 - 4.000 = 32.021\text{ dB}$$
4. Διαιρούμε με το μήκος $d = 100\text{ km}$:
   $$\alpha = \frac{32.021\text{ dB}}{100\text{ km}} \approx 0.320\text{ dB/km}$$

**Απάντηση:** $\alpha \approx 0.320\text{ dB/km}$.

**Πηγές:** Τοπικές: `Lectures/01_optical_broadband_networks/optical_losses_table.pdf`, `Exercises/General/Problem_Sets/ex02_optical_networks.pdf`, `Exercises/General/Problem_Sets/ex03_optical_networks.pdf`, `Exercises/Lab/lab_02_complete/lab_02_assignment.pdf`, `Exams/Papers/Exam_paper_2024_11_06_Midterm_1_Team_I.md` | Εξωτερικές / Γνώση πράκτορα: Καμία.

---

## 04.2 Power Budget & System Margin (Ισοζύγιο Ισχύος και Περιθώριο Συστήματος)

### Βασική Θεωρία και Ορισμοί

Το **ισοζύγιο ισχύος (`Power Budget`, $B$)** εκφράζει τη μέγιστη συνολική εξασθένηση (σε $\text{dB}$) που μπορεί να ανεχθεί μία οπτική ζεύξη από τον πομπό έως τον δέκτη υπό τις δυσμενέστερες συνθήκες λειτουργίας (ελάχιστη ισχύς πομπού $P_{\text{tx,min}}$ και ελάχιστη απαιτούμενη ισχύς/ευαισθησία δέκτη $P_{\text{rx,min}}$).

Για αξιόπιστη λειτουργία καθ' όλη τη διάρκεια ζωής του συστήματος, προβλέπεται **περιθώριο συστήματος (`System / Safety Margin`, $M_{\text{sys}}$)**, τυπικά $3\text{ dB}$, το οποίο καλύπτει γήρανση πηγών (`LED`/`Laser`), μελλοντικές επισκευαστικές συγκολλήσεις, ρύπανση συνδετήρων και διακυμάνσεις θερμοκρασίας.

Επιπλέον, σε μικρές αποστάσεις με ισχυρό πομπό, πρέπει να ελέγχεται η **υπερφόρτωση δέκτη (`Receiver Overload`)**: η μέγιστη λαμβανόμενη ισχύς $P_{\text{rx}}$ (με $P_{\text{tx,max}}$) δεν επιτρέπεται να υπερβαίνει το όριο κορεσμού $P_{\text{rx,overload}}$ του φωτοανιχνευτή, διότι αλλοιώνεται το `BER` ή καταστρέφεται ο δέκτης.

```mermaid
flowchart LR
    TX["P_tx,min (dBm)"] -->|"- L_fiber (a * d)"| SP["- N_s*L_s - N_c*L_c"]
    SP -->|"- M_sys (3 dB)"| RX["P_rx >= P_rx,min (dBm)"]
    TXMAX["P_tx,max (dBm)"] -->|"- L_total"| OV["P_rx <= P_rx,overload"]
```
*Διάγραμμα 04.1: Έλεγχος ισοζυγίου ισχύος (ελάχιστη στάθμη λήψης) και ελέγχου υπερφόρτωσης δέκτη.*

### Τύποι και Παραγωγές

1. **Διαθέσιμο Ισοζύγιο Ισχύος ($B$):**
   $$B = P_{\text{tx,min}}(\text{dBm}) - P_{\text{rx,min}}(\text{dBm}) \quad (\text{dB})$$

2. **Συνθήκη Επάρκειας Σχεδιασμού:**
   $$L_{\text{total}} + M_{\text{sys}} \le B$$

3. **Μέγιστη Επιτρεπτή Απώλεια Ίνας ($L_{\text{fiber,max}}$):**
   $$L_{\text{fiber,max}} = B - M_{\text{sys}} - N_s L_s - N_c L_c - L_{\text{other}} \quad (\text{dB})$$

4. **Μέγιστη Απόσταση Ζεύξης ($d_{\max}$):**
   $$d_{\max} = \frac{B - M_{\text{sys}} - N_s L_s - N_c L_c - L_{\text{other}}}{\alpha} \quad (\text{km})$$
   Όσο μεγαλύτερη (συντηρητικότερη) τιμή $\alpha$ επιλέγεται στον παρονομαστή, τόσο μικρότερη (ασφαλέστερη) προκύπτει η μέγιστη απόσταση $d_{\max}$.

5. **Έλεγχος Υπερφόρτωσης Δέκτη (`Overload Check`):**
   $$P_{\text{rx,max}} = P_{\text{tx,max}}(\text{dBm}) - L_{\text{total}}(\text{dB}) \le P_{\text{rx,overload}}(\text{dBm})$$

> **Παγίδα:** Η αφαίρεση δύο μεγεθών σε $\text{dBm}$ δίνει αποτέλεσμα σε **$\text{dB}$** ($\text{dBm} - \text{dBm} = \text{dB}$). Το ισοζύγιο $B$ και το περιθώριο $M_{\text{sys}}$ εκφράζονται πάντα σε $\text{dB}$, ποτέ σε $\text{dBm}$.

### Λυμένες Ασκήσεις

`Κατηγορία: Δύσκολο / εκτεταμένο (7 ασκήσεις) — αιτιολογία: κεντρικό εξεταστικό θέμα με πολλαπλές παραλλαγές (μετατροπές ισχύος, d_max, συντηρητικός σχεδιασμός, διαφορική μέτρηση α και έλεγχος overload).`

#### Άσκηση 04.2.1 (Εύκολη): Υπολογισμός `Power Budget` από Μονάδες $\mu\text{W}$ (Ύφος Εξετάσεων Φεβ. 2025)
**Εκφώνηση:** *(Βασισμένη στο `Exam_paper_2025_02_05_Team_III.md`, Θέμα 3.1)* Η πηγή που τροφοδοτεί μία οπτική ίνα έχει ισχύ $P_{\text{tx}} = 0\text{ dBm}$ και στην έξοδο της οπτικής ίνας λαμβάνεται ελάχιστη ισχύς $P_{\text{rx,min}} = 1\ \mu\text{W}$. Ποιο είναι το `power budget` της συγκεκριμένης οπτικής ζεύξης;

**Λύση:**
1. Μετατρέπουμε τη λαμβανόμενη ισχύ από $\mu\text{W}$ σε $\text{mW}$ και έπειτα σε $\text{dBm}$:
   $$1\ \mu\text{W} = 10^{-3}\text{ mW} \implies P_{\text{rx,min}} = 10\log_{10}(10^{-3}) = -30\text{ dBm}$$
2. Υπολογίζουμε το ισοζύγιο ισχύος:
   $$B = P_{\text{tx}} - P_{\text{rx,min}} = 0\text{ dBm} - (-30\text{ dBm}) = 30\text{ dB}$$

**Απάντηση:** $B = 30\text{ dB}$.

#### Άσκηση 04.2.2 (Εύκολη): `Power Budget`, Μέγιστη Εξασθένηση με Περιθώριο και $\alpha$ (Ύφος Προόδου 1)
**Εκφώνηση:** *(Βασισμένη στο `Exam_paper_2024_11_06_Midterm_1_Team_I.md`, Θέμα 1)* Έστω οπτική ίνα μήκους $d = 10\text{ km}$ με ισχύ εισόδου $P_{\text{tx}} = 0\text{ dBm}$ και μέση οπτική ισχύ εξόδου $P_{\text{out}} = 10\ \mu\text{W}$. Να υπολογιστούν: (α) το `Power Budget` $B$, (β) η μέγιστη συνολική επιτρεπτή εξασθένηση αν χρησιμοποιηθεί περιθώριο $M_{\text{sys}} = 3\text{ dB}$, και (γ) η μέγιστη ειδική εξασθένηση $\alpha$ ($\text{dB/km}$) υπό αυτό το περιθώριο.

**Λύση:**
1. Μετατρέπουμε $P_{\text{out}} = 10\ \mu\text{W} = 10^{-2}\text{ mW}$ σε $\text{dBm}$:
   $$P_{\text{out,dBm}} = 10\log_{10}(10^{-2}) = -20\text{ dBm}$$
   $$B = 0\text{ dBm} - (-20\text{ dBm}) = 20\text{ dB}$$
2. Μέγιστη εξασθένηση γραμμής με περιθώριο $M_{\text{sys}} = 3\text{ dB}$:
   $$L_{\text{max}} = B - M_{\text{sys}} = 20\text{ dB} - 3\text{ dB} = 17\text{ dB}$$
3. Μέγιστη ειδική εξασθένηση για $10\text{ km}$:
   $$\alpha = \frac{17\text{ dB}}{10\text{ km}} = 1.7\text{ dB/km}$$

**Απάντηση:** (α) $B = 20\text{ dB}$. (β) $L_{\text{max}} = 17\text{ dB}$. (γ) $\alpha = 1.7\text{ dB/km}$.

#### Άσκηση 04.2.3 (Μέτρια): Μέγιστη Απόσταση `MMF` $50\ \mu\text{m}$ και Συντηρητικός Σχεδιασμός (Ύφος `Lab 2` / `ex02`)
**Εκφώνηση:** *(Βασισμένη στα `lab_02_assignment.pdf` Άσκηση 2 & `ex02_optical_networks.pdf` Άσκηση 1.2)* Πολύτροπη ίνα $50\ \mu\text{m}$ στα $850\text{ nm}$ συνδέει οπτικό switch με $P_{\text{tx,min}} = -17\text{ dBm}$ και δέκτη με ευαισθησία $P_{\text{rx,min}} = -30\text{ dBm}$. Υπάρχουν $1$ συναρμογή ($0.10\text{ dB}$) και $2$ συνδετήρες ($0.75\text{ dB}$ έκαστος), χωρίς πρόσθετο περιθώριο ασφαλείας ($M_{\text{sys}} = 0\text{ dB}$). Να υπολογιστούν: (α) το `budget` $B$, (β) η απώλεια συνδέσεων $L_{\text{conn}}$, (γ) η μέγιστη απόσταση $d_{\max}$ με την τιμή πίνακα $\alpha_1 = 2.40\text{ dB/km}$ και με τη συντηρητική τιμή $\alpha_2 = 2.50\text{ dB/km}$, και (δ) ποια τιμή είναι συντηρητικότερη.

**Λύση:**
1. Διαθέσιμο `power budget`:
   $$B = -17\text{ dBm} - (-30\text{ dBm}) = 13\text{ dB}$$
2. Απώλειες συνδέσεων και διαθέσιμη απώλεια για την ίνα:
   $$L_{\text{conn}} = (1 \times 0.10) + (2 \times 0.75) = 1.60\text{ dB}$$
   $$L_{\text{fiber,max}} = 13.00 - 1.60 = 11.40\text{ dB}$$
3. Μέγιστη απόσταση για $\alpha_1 = 2.40\text{ dB/km}$ και $\alpha_2 = 2.50\text{ dB/km}$:
   $$d_{\max,1} = \frac{11.40\text{ dB}}{2.40\text{ dB/km}} = 4.75\text{ km}, \qquad d_{\max,2} = \frac{11.40\text{ dB}}{2.50\text{ dB/km}} = 4.56\text{ km}$$
4. Η τιμή $\alpha_2 = 2.50\text{ dB/km}$ είναι συντηρητικότερη, διότι επιβάλλει μικρότερο μέγιστο μήκος ($4.56\text{ km} < 4.75\text{ km}$), αφήνοντας ασφάλεια έναντι ατελειών ίνας.

**Απάντηση:** (α) $B = 13\text{ dB}$. (β) $L_{\text{conn}} = 1.60\text{ dB}$. (γ) $4.75\text{ km}$ ($\alpha_1$) και $4.56\text{ km}$ ($\alpha_2$). (δ) Συντηρητικότερη η $\alpha_2 = 2.50\text{ dB/km}$.

#### Άσκηση 04.2.4 (Μέτρια): Μέγιστο Μήκος Ζεύξης από Γραμμικές Ισχείς (Ύφος `ex03`)
**Εκφώνηση:** *(Βασισμένη στο `ex03_optical_networks.pdf`, Άσκηση 3.2)* Μία οπτική ίνα έχει εξασθένηση $\alpha = 0.2\text{ dB/km}$. Η ισχύς του πομπού είναι $P_{\text{tx}} = 1\text{ mW}$ και η ευαισθησία του δέκτη $P_{\text{rx,min}} = 10^{-5}\text{ mW}$. Υποθέτοντας ότι δεν υπάρχουν ενισχυτές ή ενδιάμεσες συνδέσεις/περιθώριο, ποιο είναι το μέγιστο μήκος της οπτικής ζεύξης;

**Λύση:**
1. Μετατρέπουμε τις ισχείς σε $\text{dBm}$ (ή παίρνουμε απευθείας τον λόγο):
   $$P_{\text{tx}} = 10\log_{10}(1) = 0\text{ dBm}, \quad P_{\text{rx,min}} = 10\log_{10}(10^{-5}) = -50\text{ dBm}$$
   $$B = 0 - (-50) = 50\text{ dB}$$
2. Μέγιστο μήκος ζεύξης:
   $$d_{\max} = \frac{50\text{ dB}}{0.2\text{ dB/km}} = 250\text{ km}$$

**Απάντηση:** $d_{\max} = 250\text{ km}$.

#### Άσκηση 04.2.5 (Δύσκολη): Πλήρης Έλεγχος Σταθερότητας, Περιθωρίου και `Overload` (Ύφος `ex04`)
**Εκφώνηση:** *(Βασισμένη στο `ex04_optical_networks.pdf`, Άσκηση 4.1)* Μία ζεύξη `MMF` $50\ \mu\text{m}$ στα $850\text{ nm}$ ($\alpha = 2.40\text{ dB/km}$) μήκους $d = 3.5\text{ km}$ έχει $1$ συναρμογή ($0.10\text{ dB}$) και $4$ συνδετήρες ($0.75\text{ dB}$ έκαστος). Ο πομπός έχει $P_{\text{tx,min}} = -10\text{ dBm}$ και $P_{\text{tx,max}} = -4\text{ dBm}$, ενώ ο δέκτης έχει ευαισθησία $P_{\text{rx,min}} = -32\text{ dBm}$ και όριο υπερφόρτωσης $P_{\text{rx,overload}} = -8\text{ dBm}$. Απαιτείται περιθώριο συστήματος $M_{\text{sys}} = 3\text{ dB}$. (α) Να ελεγχθεί αν η ζεύξη είναι σταθερή. (β) Ποιο είναι το διαθέσιμο επιπλέον περιθώριο απωλειών πέραν του $M_{\text{sys}}$; (γ) Υπάρχει κίνδυνος υπερφόρτωσης του δέκτη;

**Λύση:**
1. Διαθέσιμο ισοζύγιο ισχύος:
   $$B = -10\text{ dBm} - (-32\text{ dBm}) = 22.00\text{ dB}$$
2. Συνολική απώλεια ζεύξης:
   $$L_{\text{total}} = (2.40 \times 3.5) + (1 \times 0.10) + (4 \times 0.75) = 8.40 + 0.10 + 3.00 = 11.50\text{ dB}$$
3. Έλεγχος επάρκειας με $M_{\text{sys}} = 3\text{ dB}$:
   $$L_{\text{total}} + M_{\text{sys}} = 11.50 + 3.00 = 14.50\text{ dB} \le 22.00\text{ dB}$$
   Η ζεύξη είναι σταθερή. Το επιπλέον περιθώριο απωλειών είναι $22.00 - 14.50 = 7.50\text{ dB}$ (συνολικό πραγματικό περιθώριο $10.50\text{ dB}$).
4. Έλεγχος υπερφόρτωσης (`overload`):
   $$P_{\text{rx,max}} = P_{\text{tx,max}} - L_{\text{total}} = -4.00\text{ dBm} - 11.50\text{ dB} = -15.50\text{ dBm} \le -8.00\text{ dBm}$$
   Δεν υπάρχει κίνδυνος υπερφόρτωσης.

**Απάντηση:** (α) Ναι, $14.50\text{ dB} \le 22.00\text{ dB}$. (β) Επιπλέον περιθώριο $7.50\text{ dB}$. (γ) Όχι, $P_{\text{rx,max}} = -15.50\text{ dBm} \le -8\text{ dBm}$.

#### Άσκηση 04.2.6 (Δύσκολη): Διαφορική Μέτρηση $\alpha$ με Δύο Μπομπίνες και Ελάχιστη Ισχύς Πηγής (Ύφος `ex04`)
**Εκφώνηση:** *(Βασισμένη στο `ex04_optical_networks.pdf`, Άσκηση 4.2)* Σε πείραμα μέτρησης του συντελεστή εξασθένησης $\alpha$, η ισχύς στην έξοδο μπομπίνας μήκους $d_1 = 10\text{ km}$ μετράται $P_1 = -20\text{ dBm}$, ενώ υπό τις ίδιες συνθήκες σύζευξης για μπομπίνα μήκους $d_2 = 20\text{ km}$ μετράται $P_2 = -23\text{ dBm}$. (α) Ποιος είναι ο συντελεστής $\alpha$ ($\text{dB/km}$); (β) Για ζεύξη $10\text{ km}$ με αυτή την ίνα, απώλειες σύζευξης πηγής-ίνας $3\text{ dB}$, ίνας-ανιχνευτή $1\text{ dB}$ και ευαισθησία δέκτη $-20\text{ dBm}$, ποια είναι η ελάχιστη απαιτούμενη ισχύς εξόδου της πηγής σε $\text{dBm}$ και σε $\text{mW}$;

**Λύση:**
1. Επειδή οι απώλειες σύζευξης είναι ίδιες στις δύο μετρήσεις, η διαφορά στάθμης οφείλεται αποκλειστικά στη διαφορά μήκους $\Delta d = 20 - 10 = 10\text{ km}$:
   $$\alpha = \frac{P_1 - P_2}{d_2 - d_1} = \frac{-20\text{ dBm} - (-23\text{ dBm})}{20\text{ km} - 10\text{ km}} = \frac{3\text{ dB}}{10\text{ km}} = 0.30\text{ dB/km}$$
2. Συνολική απώλεια στη ζεύξη των $10\text{ km}$:
   $$L_{\text{total}} = (0.30 \times 10) + 3.0 + 1.0 = 3.0 + 3.0 + 1.0 = 7.0\text{ dB}$$
3. Ελάχιστη ισχύς πηγής σε $\text{dBm}$ και μετατροπή σε $\text{mW}$:
   $$P_{\text{tx,min}} = P_{\text{rx,min}} + L_{\text{total}} = -20\text{ dBm} + 7\text{ dB} = -13\text{ dBm}$$
   $$P_{\text{tx,min,mW}} = 10^{-13/10}\text{ mW} \approx 0.0501\text{ mW}$$

> **Ανακρίβεια Πηγής:** Στο `ex04_optical_networks.pdf` (Άσκηση 4.2) η πρώτη μέτρηση τυπώνεται ως `20 dBm` αντί `-20 dBm` (ενώ η δεύτερη είναι `-23 dBm`). Η διαφορά $\alpha = (-20 - (-23))/10 = 0.30\text{ dB/km}$ επιβεβαιώνεται και από τη σημείωση του ίδιου προβλήματος (`Οπτική ίνα μήκους 10 km (3 dB απώλειες)`).

**Απάντηση:** (α) $\alpha = 0.30\text{ dB/km}$. (β) $P_{\text{tx,min}} = -13\text{ dBm} \approx 0.0501\text{ mW}$.

#### Άσκηση 04.2.7 (Δύσκολη): Σχεδιασμός `SMF` $1550\text{ nm}$, Μέγιστο Μήκος και Κίνδυνος `Overload`
**Εκφώνηση:** Μία ζεύξη `SMF` στα $1550\text{ nm}$ ($\alpha = 0.22\text{ dB/km}$, $L_s = 0.01\text{ dB}$, $L_c = 0.75\text{ dB}$) περιλαμβάνει $6$ συγκολλήσεις, $2$ συνδετήρες και απαιτεί περιθώριο συστήματος $M_{\text{sys}} = 3\text{ dB}$. Ο πομπός έχει $P_{\text{tx,min}} = -2\text{ dBm}$ και $P_{\text{tx,max}} = +2\text{ dBm}$, ενώ ο δέκτης έχει $P_{\text{rx,min}} = -28\text{ dBm}$ και $P_{\text{rx,overload}} = -6\text{ dBm}$. (α) Υπολογίστε το $d_{\max}$ και την ελάχιστη γραμμική ισχύ στον δέκτη (σε $\mu\text{W}$) στο όριο ευαισθησίας. (β) Εάν η ίδια διάταξη εγκατασταθεί σε μικρότερη διαδρομή $d = 20\text{ km}$, ελέγξτε αν προκύπτει υπερφόρτωση δέκτη.

**Λύση:**
1. Ισοζύγιο ισχύος και απώλεια συνδέσεων:
   $$B = -2 - (-28) = 26\text{ dB}, \quad L_{\text{conn}} = (6 \times 0.01) + (2 \times 0.75) = 1.56\text{ dB}$$
2. Μέγιστη απόσταση:
   $$d_{\max} = \frac{26.00 - 3.00 - 1.56}{0.22} = \frac{21.44}{0.22} \approx 97.45\text{ km}$$
3. Γραμμική ισχύς στο όριο ευαισθησίας ($-28\text{ dBm}$):
   $$P_{\text{rx,min,mW}} = 10^{-28/10}\text{ mW} \approx 0.001585\text{ mW} = 1.585\ \mu\text{W}$$
4. Έλεγχος υπερφόρτωσης στα $d = 20\text{ km}$:
   $$L_{\text{total}}(20\text{ km}) = (0.22 \times 20) + 1.56 = 4.40 + 1.56 = 5.96\text{ dB}$$
   $$P_{\text{rx,max}} = +2.00\text{ dBm} - 5.96\text{ dB} = -3.96\text{ dBm} > -6.00\text{ dBm}$$
   Προκύπτει **υπερφόρτωση (`overload`)** κατά $2.04\text{ dB}$· απαιτείται οπτικός εξασθενητής (`attenuator`) $\ge 2.04\text{ dB}$.

**Απάντηση:** (α) $d_{\max} \approx 97.45\text{ km}$, $P_{\text{rx,min}} \approx 1.585\ \mu\text{W}$. (β) Ναι, στα $20\text{ km}$ ισχύει $P_{\text{rx,max}} = -3.96\text{ dBm} > -6\text{ dBm}$ (απαιτείται εξασθενητής $\ge 2.04\text{ dB}$).

### Υλοποίηση σε Python

```python
import math


def calcMaxDistanceKm(
    budget_db: float,
    margin_db: float,
    n_splices: int,
    loss_splice_db: float,
    n_connectors: int,
    loss_connector_db: float,
    alpha_db_per_km: float,
) -> float:
    """Υπολογίζει τη μέγιστη επιτρεπτή απόσταση ζεύξης σε km."""
    l_fiber_max = budget_db - margin_db - n_splices * loss_splice_db - n_connectors * loss_connector_db
    return l_fiber_max / alpha_db_per_km


d_max = calcMaxDistanceKm(26.0, 3.0, 6, 0.01, 2, 0.75, 0.22)
assert math.isclose(d_max, 97.454545, rel_tol=1e-5)
```

**Πηγές:** Τοπικές: `Lectures/01_optical_broadband_networks/02_optical_attenuation.pdf`, `Lectures/01_optical_broadband_networks/optical_losses_table.pdf`, `Exercises/General/Problem_Sets/ex02_optical_networks.pdf`, `Exercises/General/Problem_Sets/ex03_optical_networks.pdf`, `Exercises/General/Problem_Sets/ex04_optical_networks.pdf`, `Exercises/Lab/lab_02_complete/lab_02_assignment.pdf`, `Exams/Papers/Exam_paper_2024_11_06_Midterm_1_Team_I.md`, `Exams/Papers/Exam_paper_2025_02_05_Team_III.md` | Εξωτερικές / Γνώση πράκτορα: Έλεγχος υπερφόρτωσης (`receiver overload`) με $P_{\text{tx,max}}$.

---

## Οδηγός Προετοιμασίας Εξετάσεων

### Γρήγορη Αναφορά Τύπων

| Μέγεθος | Τύπος | Μονάδες | Σημείωση |
|---|---|---|---|
| Συνολική απώλεια ζεύξης | $L_{\text{total}} = \alpha d + N_s L_s + N_c L_c + L_{\text{other}}$ | $\text{dB}$ | $d$ σε $\text{km}$, $\alpha$ σε $\text{dB/km}$ |
| Κλάσμα διατήρησης ισχύος | $\eta_P = P_{\text{out}}/P_{\text{in}} = 10^{-L_{\text{total}}/10}$ | Αδιάστατο | $\times 100\%$ για ποσοστό |
| Διαθέσιμο `Power Budget` | $B = P_{\text{tx,min}} - P_{\text{rx,min}}$ | $\text{dB}$ | $\text{dBm} - \text{dBm} = \text{dB}$ |
| Συνθήκη επάρκειας | $L_{\text{total}} + M_{\text{sys}} \le B$ | $\text{dB}$ | Τυπικά $M_{\text{sys}} = 3\text{ dB}$ |
| Μέγιστη απόσταση ζεύξης | $d_{\max} = \frac{B - M_{\text{sys}} - N_s L_s - N_c L_c}{\alpha}$ | $\text{km}$ | Μεγαλύτερο $\alpha \Rightarrow$ μικρότερο $d_{\max}$ |
| Έλεγχος `Overload` | $P_{\text{rx,max}} = P_{\text{tx,max}} - L_{\text{total}} \le P_{\text{rx,overload}}$ | $\text{dBm}$ | Κρίσιμο σε μικρές αποστάσεις |

### Λίστα Ελέγχου Εξετάσεων

| Κατηγορία | Στοιχεία |
|---|---|
| **Αποστήθιση** | Τυπικές τιμές πίνακα (`1550 nm SM: 0.22 dB/km`, `1310 nm SM: 0.35 dB/km`, `splice SM: 0.01 dB`, `splice MM: 0.1 dB`, `connector: 0.75 dB`), τύπος $B = P_{\text{tx,min}} - P_{\text{rx,min}}$, τύπος $d_{\max}$, $1\ \mu\text{W} = -30\text{ dBm}$, $1\text{ mW} = 0\text{ dBm}$. |
| **Κατανόηση** | Γιατί αφαιρούνται οι απώλειες συνδετήρων, συγκολλήσεων και το $M_{\text{sys}}$ πριν τη διαίρεση με $\alpha$· γιατί συντηρητικότερο $\alpha$ δίνει μικρότερο $d_{\max}$· πώς μετράται $\alpha$ με δύο μήκη ίνας ανεξάρτητα από τις απώλειες σύζευξης. |
| **Μόνο στο Βιβλίο / Εκτός Διαλέξεων** | Συστηματικός έλεγχος υπερφόρτωσης δέκτη (`overload`) με $P_{\text{tx,max}}$. |

### Κοινές Παγίδες

1. **Μονάδες $\text{dB}$ vs $\text{dBm}$:** Το `Power Budget` $B$ και το περιθώριο $M_{\text{sys}}$ είναι **πάντα σε $\text{dB}$** ($\text{dBm} - \text{dBm} = \text{dB}$).
2. **Παράλειψη αφαίρεσης $L_s, L_c, M_{\text{sys}}$ πριν τη διαίρεση με $\alpha$:** Πρώτα αφαιρούμε όλες τις σταθερές απώλειες και το περιθώριο από το $B$, και **μόνο μετά** διαιρούμε με $\alpha$ για να βρούμε το $d_{\max}$.
3. **Συνδυασμός $\text{mW}/\mu\text{W}$ με $\text{dBm}$:** Όταν η είσοδος δίνεται σε $\text{dBm}$ και η έξοδος σε $\mu\text{W}$ (π.χ. $0\text{ dBm}$ και $10\ \mu\text{W}$), μετατρέπουμε πρώτα τα $\mu\text{W}$ σε $\text{dBm}$ ($10\ \mu\text{W} = -20\text{ dBm}$) πριν αφαιρέσουμε.

### Παραπομπές σε Θέματα Εξετάσεων

| Αρχείο Εξετάσεων / Εργασίας | Σχετικές Ερωτήσεις | Δυσκολία (1-5) |
|---|---|---|
| `Exercises/Lab/lab_02_complete/lab_02_assignment.pdf` | Ασκήσεις 1 & 2 (Απώλειες ζεύξης, $\eta_P$, `Power Budget`, $d_{\max}$) | 3 |
| `Exams/Papers/Exam_paper_2024_11_06_Midterm_1_Team_I.md` | Θέμα 1 (`Power Budget`, margin $3\text{ dB}$, $\alpha$), Θέμα 4.2 (`1550 nm SM` με πίνακα) | 3 |
| `Exams/Papers/Exam_paper_2025_02_05_Team_III.md` | Θέμα 3.1 (`Power Budget` από $0\text{ dBm}$ και $1\ \mu\text{W}$) | 2 |

---

## Σύνοψη Ενότητας

Ο σχεδιασμός οπτικής ζεύξης διαχωρίζει συστηματικά τις παθητικές απώλειες ($L_{\text{total}} = \alpha d + N_s L_s + N_c L_c + L_{\text{other}}$) από το διαθέσιμο ισοζύγιο ισχύος ($B = P_{\text{tx,min}} - P_{\text{rx,min}}$) και το περιθώριο συστήματος ($M_{\text{sys}} \approx 3\text{ dB}$). Η συνθήκη $L_{\text{total}} + M_{\text{sys}} \le B$ καθορίζει τη μέγιστη επιτρεπτή απόσταση $d_{\max}$, ενώ σε μικρές αποστάσεις ο έλεγχος $P_{\text{tx,max}} - L_{\text{total}} \le P_{\text{rx,overload}}$ διασφαλίζει την προστασία του δέκτη από κορεσμό.
