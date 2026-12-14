# PROJECT 2 — FTTH έναντι 5G Fixed Wireless Access

## Σενάριο

Περιοχή $25\ \text{km}^2$ με $3000$ νοικοκυριά, target $100\ \text{Mbps}$ ανά ενεργό χρήστη και concurrency $20\%$. Συγκρίνετε πλήρη FTTH λύση με 5G FWA. Για το 5G χρησιμοποιήστε $B = 100\ \text{MHz}$, $\eta = 0.75$ και τουλάχιστον τρία representative SINR scenarios: $5,\ 10,\ 15\ \text{dB}$. Για FTTH εξετάστε $1:32$ και $1:64$.
> Για την εργασία και τη δική σας ευκολία μπορείτε να χρησιμοποιήσετε για ενδεικτικές τιμές.
## Υποχρεωτική ανάλυση

1. Peak traffic demand και sensitivity για $10\text{--}40\%$ concurrency.
2. FTTH PON/OLT dimensioning και optical budget.
3. 5G capacity ανά cell και αριθμός cells από capacity.
4. Coverage estimate για cell radius $0.5,\ 1.0,\ 1.5\ \text{km}$ και σύγκριση με capacity-driven cell count.
5. Απλοποιημένο cost indicator. Χρησιμοποιήστε FTTH: 700 €/PON port, 70 €/ONU και δηλωμένη υπόθεση για passive/fiber deployment. 5G: 85,000 €/site και 180 €/CPE.
6. Σύγκριση latency expectations, scalability, shared-medium behavior, deployment speed και upgrade path σε ποιοτικό επίπεδο.
7. Τελική σύσταση και συνθήκες υπό τις οποίες θα άλλαζε η σύσταση.

## Τελικός πίνακας KPI

| KPI | FTTH | 5G FWA |
| :--- | :--- | :--- |
| Peak capacity | | |
| Coverage | | |
| User throughput | | |
| Latency considerations | | |
| Scalability | | |
| Cost indicator | | |
| Deployment complexity | | |
| Upgrade potential | | |

## Παραδοτέα και rubric

Report 10–12 σελίδων, κώδικας, 4–6 plots, τελικός KPI table και παρουσίαση 10 λεπτών.

## Παραδοτέο

### Κριτήρια αξιολόγησης

| Κριτήριο | Βαρύτητα |
| :--- | ---: |
| Τεχνική ορθότητα | $35\%$ |
| Sensitivity/scenarios | $20\%$ |
| Techno-economic σύγκριση | $20\%$ |
| Engineering recommendation | $15\%$ |
| Παρουσίαση | $10\%$ |

---

## Παράρτημα Α — Πρότυπο δομής εργαστηριακής αναφοράς

1. Σκοπός
2. Δεδομένα και παραδοχές
3. Μεθοδολογία
4. Αποτελέσματα
5. Διαγράμματα/πίνακες
6. Συζήτηση
7. Απαντήσεις ερωτημάτων
8. Συμπεράσματα
9. Κώδικας ή σύνδεσμος/παράρτημα κώδικα

## Παράρτημα Β — Ελάχιστες απαιτήσεις Python plots

Κάθε plot πρέπει να περιέχει σαφή `xlabel`/`ylabel` με μονάδες, `title`, `grid` όταν βοηθά στην ανάγνωση, `legend` όταν υπάρχουν πολλαπλές καμπύλες και επαρκή ανάλυση. Αποφύγετε τρισδιάστατα ή διακοσμητικά γραφήματα όταν δεν προσθέτουν πληροφορία.
