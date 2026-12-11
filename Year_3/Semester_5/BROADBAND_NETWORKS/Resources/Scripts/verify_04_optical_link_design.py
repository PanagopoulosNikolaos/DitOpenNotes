"""Verification of numerical calculations for Module 04 (Optical Link Design & Power Budget)."""

import math


def calcTotalLinkLoss(
    alpha_db_per_km: float,
    distance_km: float,
    n_splices: int,
    loss_splice_db: float,
    n_connectors: int,
    loss_connector_db: float,
    loss_other_db: float = 0.0,
) -> float:
    """Computes total optical link loss in dB."""
    return (
        alpha_db_per_km * distance_km
        + n_splices * loss_splice_db
        + n_connectors * loss_connector_db
        + loss_other_db
    )


def calcPowerRetention(loss_total_db: float) -> float:
    """Computes the dimensionless power retention ratio P_out / P_in."""
    return 10.0 ** (-loss_total_db / 10.0)


def calcMaxDistanceKm(
    budget_db: float,
    margin_db: float,
    n_splices: int,
    loss_splice_db: float,
    n_connectors: int,
    loss_connector_db: float,
    alpha_db_per_km: float,
) -> float:
    """Computes the maximum allowable link distance in km."""
    l_fiber_max = budget_db - margin_db - n_splices * loss_splice_db - n_connectors * loss_connector_db
    return l_fiber_max / alpha_db_per_km


def dbmToMw(p_dbm: float) -> float:
    """Converts power from dBm to mW."""
    return 10.0 ** (p_dbm / 10.0)


def mwToDbm(p_mw: float) -> float:
    """Converts power from mW to dBm."""
    return 10.0 * math.log10(p_mw)


def main() -> None:
    """Runs all verification checks for Module 04."""
    # --- 04.1 Link Loss Accounting ---
    # Exercise 04.1.1 (Easy): SMF 1310 nm, 10 km, 1 splice, 2 connectors (ex02 Ex 1.1)
    l_tot_1 = calcTotalLinkLoss(0.35, 10.0, 1, 0.01, 2, 0.75)
    assert math.isclose(l_tot_1, 5.01, rel_tol=1e-9)

    # Exercise 04.1.2 (Medium): MMF 850 nm (62.5/125), 1.5 km, 2 splices, 4 connectors + power fraction
    l_tot_2 = calcTotalLinkLoss(3.00, 1.5, 2, 0.10, 4, 0.75)
    eta_2 = calcPowerRetention(l_tot_2)
    assert math.isclose(l_tot_2, 7.70, rel_tol=1e-9)
    assert math.isclose(eta_2, 0.169824365, rel_tol=1e-6)

    # Exercise 04.1.3 (Medium): Midterm 1 Q4.2 — SMF 1550 nm, 5 km, 2 splices, 2 connectors + 3 dB margin
    l_link_3 = calcTotalLinkLoss(0.22, 5.0, 2, 0.01, 2, 0.75)
    l_max_with_margin_3 = l_link_3 + 3.0
    assert math.isclose(l_link_3, 2.62, rel_tol=1e-9)
    assert math.isclose(l_max_with_margin_3, 5.62, rel_tol=1e-9)

    # Exercise 04.1.4 (Hard): ex03 Ex 3.1 — 8 km, Pin=120 uW, Pout=3 uW -> 10 km link with connectors every 1 km
    a_db_4 = 10.0 * math.log10(120.0 / 3.0)
    alpha_4 = a_db_4 / 8.0
    # 10 km with connectors every 1 km along the link (9 intermediate + 2 ends = 11, or 9 if internal only;
    # typically every 1 km in 10 km: 9 intermediate or 11 if ends are included. Explicitly use 9 intermediate connectors)
    l_tot_4_10km = calcTotalLinkLoss(alpha_4, 10.0, 0, 0.0, 9, 1.0)
    ratio_4 = 10.0 ** (l_tot_4_10km / 10.0)
    assert math.isclose(a_db_4, 16.0205999, rel_tol=1e-6)
    assert math.isclose(alpha_4, 2.00257499, rel_tol=1e-6)
    assert math.isclose(l_tot_4_10km, 29.0257499, rel_tol=1e-6)
    assert math.isclose(ratio_4, 799.05212, rel_tol=1e-5)

    # Exercise 04.1.5 (Hard): ex03 Ex 3.3 — 100 km, Pin=2 mW, Pout=0.5 uW, 40 splices @ 0.1 dB -> alpha
    l_tot_5 = 10.0 * math.log10(2.0 / 0.0005)  # 2 mW / 0.0005 mW = 4000
    l_splices_5 = 40 * 0.1
    l_fiber_5 = l_tot_5 - l_splices_5
    alpha_5 = l_fiber_5 / 100.0
    assert math.isclose(l_tot_5, 36.0205999, rel_tol=1e-6)
    assert math.isclose(l_fiber_5, 32.0205999, rel_tol=1e-6)
    assert math.isclose(alpha_5, 0.320206, rel_tol=1e-5)

    # --- 04.2 Power Budget & System Margin ---
    # Exercise 04.2.1 (Easy): Exam 2025 Feb Q3.1 — P_tx = 0 dBm, P_out = 1 uW -> Power Budget
    p_rx_dbm_1 = mwToDbm(0.001)  # 1 uW = 0.001 mW = -30 dBm
    b_1 = 0.0 - p_rx_dbm_1
    assert math.isclose(p_rx_dbm_1, -30.0, rel_tol=1e-9)
    assert math.isclose(b_1, 30.0, rel_tol=1e-9)

    # Exercise 04.2.2 (Easy): Midterm 1 Q1 — 10 km, P_tx = 0 dBm, P_out = 10 uW, margin = 3 dB
    p_out_dbm_2 = mwToDbm(0.01)  # 10 uW = 0.01 mW = -20 dBm
    b_2 = 0.0 - p_out_dbm_2
    l_max_2 = b_2 - 3.0
    alpha_2 = l_max_2 / 10.0
    assert math.isclose(p_out_dbm_2, -20.0, rel_tol=1e-9)
    assert math.isclose(b_2, 20.0, rel_tol=1e-9)
    assert math.isclose(l_max_2, 17.0, rel_tol=1e-9)
    assert math.isclose(alpha_2, 1.7, rel_tol=1e-9)

    # Exercise 04.2.3 (Medium): Lab 2 Ex 2 / ex02 Ex 1.2 — MMF 50/125, 850 nm, P_tx = -17 dBm, P_rx,min = -30 dBm
    b_3 = -17.0 - (-30.0)
    l_conn_3 = 1 * 0.10 + 2 * 0.75
    d_max_table = calcMaxDistanceKm(b_3, 0.0, 1, 0.10, 2, 0.75, 2.40)
    d_max_cons = calcMaxDistanceKm(b_3, 0.0, 1, 0.10, 2, 0.75, 2.50)
    assert math.isclose(b_3, 13.0, rel_tol=1e-9)
    assert math.isclose(l_conn_3, 1.60, rel_tol=1e-9)
    assert math.isclose(d_max_table, 4.75, rel_tol=1e-9)
    assert math.isclose(d_max_cons, 4.56, rel_tol=1e-9)

    # Exercise 04.2.4 (Medium): ex03 Ex 3.2 — P_tx = 1 mW, P_rx,min = 1e-5 mW, alpha = 0.2 dB/km
    b_4 = 10.0 * math.log10(1.0 / 1e-5)
    d_max_4 = b_4 / 0.2
    assert math.isclose(b_4, 50.0, rel_tol=1e-9)
    assert math.isclose(d_max_4, 250.0, rel_tol=1e-9)

    # Exercise 04.2.5 (Hard): ex04 Ex 4.1 — Full Power Budget, Margin & Overload check
    # P_tx_min = -10 dBm, P_tx_max = -4 dBm, P_rx_min = -32 dBm, P_rx_overload = -8 dBm
    # 3.5 km @ 2.40 dB/km, 1 splice @ 0.1 dB, 4 connectors @ 0.75 dB, M_req = 3 dB
    b_5 = -10.0 - (-32.0)
    l_tot_5_ex = calcTotalLinkLoss(2.40, 3.5, 1, 0.10, 4, 0.75)
    margin_actual_5 = b_5 - l_tot_5_ex
    extra_loss_headroom_5 = margin_actual_5 - 3.0
    p_rx_max_5 = -4.0 - l_tot_5_ex
    assert math.isclose(b_5, 22.0, rel_tol=1e-9)
    assert math.isclose(l_tot_5_ex, 11.50, rel_tol=1e-9)
    assert math.isclose(margin_actual_5, 10.50, rel_tol=1e-9)
    assert math.isclose(extra_loss_headroom_5, 7.50, rel_tol=1e-9)
    assert math.isclose(p_rx_max_5, -15.50, rel_tol=1e-9)
    assert p_rx_max_5 <= -8.0

    # Exercise 04.2.6 (Hard): ex04 Ex 4.2 — Differential measurement at 10 km (-20 dBm) & 20 km (-23 dBm)
    alpha_6 = (-20.0 - (-23.0)) / (20.0 - 10.0)
    # Part 2: 10 km @ 0.3 dB/km (= 3 dB), coupling losses 3 dB + 1 dB, P_rx_min = -20 dBm
    l_tot_6 = 3.0 + 3.0 + 1.0
    p_tx_min_dbm_6 = -20.0 + l_tot_6
    p_tx_min_mw_6 = dbmToMw(p_tx_min_dbm_6)
    assert math.isclose(alpha_6, 0.30, rel_tol=1e-9)
    assert math.isclose(l_tot_6, 7.0, rel_tol=1e-9)
    assert math.isclose(p_tx_min_dbm_6, -13.0, rel_tol=1e-9)
    assert math.isclose(p_tx_min_mw_6, 0.050118723, rel_tol=1e-6)

    # Exercise 04.2.7 (Hard): SMF 1550 nm design with M_sys = 3 dB, d_max, linear power & overload
    # P_tx,min = -2 dBm, P_tx,max = +2 dBm, P_rx,min = -28 dBm, P_rx,overload = -6 dBm
    # 1550 nm SM (0.22 dB/km, splice 0.01 dB), 6 splices, 2 connectors (0.75 dB), M_sys = 3 dB
    b_7 = -2.0 - (-28.0)
    d_max_7 = calcMaxDistanceKm(b_7, 3.0, 6, 0.01, 2, 0.75, 0.22)
    l_tot_at_20km = calcTotalLinkLoss(0.22, 20.0, 6, 0.01, 2, 0.75)
    p_rx_max_20km = 2.0 - l_tot_at_20km
    p_rx_min_at_dmax_mw = dbmToMw(-28.0)
    assert math.isclose(b_7, 26.0, rel_tol=1e-9)
    assert math.isclose(d_max_7, 97.454545, rel_tol=1e-5)
    assert math.isclose(l_tot_at_20km, 5.96, rel_tol=1e-9)
    assert math.isclose(p_rx_max_20km, -3.96, rel_tol=1e-9)  # > -6 dBm -> overload!
    assert math.isclose(p_rx_min_at_dmax_mw * 1e3, 1.584893, rel_tol=1e-5)  # 1.585 uW

    print("All Module 04 verification checks passed successfully.")


if __name__ == "__main__":
    main()
