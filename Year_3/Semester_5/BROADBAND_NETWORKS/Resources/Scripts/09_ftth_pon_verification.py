"""Verification of Module 09 calculations: FTTH Passive Optical Networks (PON) Design."""

import math
import numpy as np


def dbToLinear(db_value: float) -> float:
    """Converts a value from dB to a linear power ratio."""
    return 10.0 ** (db_value / 10.0)


def dbmToMw(dbm_value: float) -> float:
    """Converts absolute power from dBm to mW."""
    return 10.0 ** (dbm_value / 10.0)


def mwToDbm(mw_value: float) -> float:
    """Converts absolute power from mW to dBm."""
    return 10.0 * math.log10(mw_value)


def calcPeakDemandGbps(n_sub: int, concurrency: float, rate_mbps: float) -> float:
    """Computes total peak demand in Gbps."""
    return (n_sub * concurrency * rate_mbps) / 1000.0


def calcOltPorts(n_sub: int, split_ratio: int) -> int:
    """Computes the required number of OLT ports (rounded up)."""
    return math.ceil(n_sub / split_ratio)


def calcIdealSplitLossDb(split_ratio: int) -> float:
    """Computes ideal splitter loss 10*log10(S) in dB."""
    return 10.0 * math.log10(split_ratio)


def main() -> None:
    """Runs verification for all numerical exercises of Module 09."""
    # --- 09.1 Exercises ---
    # Exercise 09.1.1: 16 active ONUs on GPON (2.488 Gbps DS / 1.244 Gbps US)
    gpon_ds_mbps = 2488.0
    gpon_us_mbps = 1244.0
    active_onus = 16
    print(f"09.1.1 DS/ONU = {gpon_ds_mbps / active_onus:.2f} Mbps, US/ONU = {gpon_us_mbps / active_onus:.2f} Mbps")

    # Exercise 09.1.3: TDMA GPON frame 125 us, 32 ONUs, 1500 ns guard+overhead per burst
    frame_us = 125.0
    overhead_per_onu_us = 1.5
    total_overhead_us = 32 * overhead_per_onu_us
    tdma_eff = (frame_us - total_overhead_us) / frame_us
    net_us_mbps = gpon_us_mbps * tdma_eff
    print(f"09.1.3 TDMA eff = {tdma_eff * 100:.2f}%, net US = {net_us_mbps:.2f} Mbps")

    # --- 09.2 Exercises ---
    # Exercise 09.2.1: N=3000, p=0.20, R=100 Mbps
    d_peak_0921 = calcPeakDemandGbps(3000, 0.20, 100.0)
    assert math.isclose(d_peak_0921, 60.0), f"Expected 60.0, got {d_peak_0921}"
    d_peak_gbs = d_peak_0921 / 8.0
    print(f"09.2.1 D_peak = {d_peak_0921:.1f} Gbps = {d_peak_gbs:.2f} GB/s")

    # Exercise 09.2.2: Sensitivity sweep p in {10%, 20%, 30%, 40%}
    p_values = np.array([0.10, 0.20, 0.30, 0.40])
    d_sweep = (3000 * p_values * 100.0) / 1000.0
    assert np.allclose(d_sweep, [30.0, 60.0, 90.0, 120.0])
    total_nominal_gbps = (3000 * 100.0) / 1000.0  # 300 Gbps
    oversub_40g = total_nominal_gbps / 40.0
    print(f"09.2.2 D_sweep = {d_sweep.tolist()} Gbps, oversubscription at 40G = {oversub_40g:.2f}:1")

    # Exercise 09.2.3: 5000 homes passed, 60% take-up -> 3000 sub, p=25%, R=150 Mbps
    n_sub_0923 = int(5000 * 0.60)
    d_peak_0923 = calcPeakDemandGbps(n_sub_0923, 0.25, 150.0)
    print(f"09.2.3 N_sub = {n_sub_0923}, N_active = {n_sub_0923 * 0.25:.0f}, D_peak = {d_peak_0923:.2f} Gbps")

    # Exercise 09.2.4: N_sub=4000, R=100 Mbps, uplink=80 Gbps, eff=0.85 -> p_max
    usable_uplink_mbps = 80.0 * 1000.0 * 0.85
    p_max_0924 = usable_uplink_mbps / (4000 * 100.0)
    print(f"09.2.4 Usable uplink = {usable_uplink_mbps / 1000.0:.1f} Gbps, p_max = {p_max_0924 * 100:.2f}%")

    # Exercise 09.2.5: 70% @ 100 Mbps, 30% @ 300 Mbps, N_sub=3000, p=20%
    r_avg_0925 = 0.70 * 100.0 + 0.30 * 300.0
    d_peak_0925 = calcPeakDemandGbps(3000, 0.20, r_avg_0925)
    nominal_sum_0925 = (3000 * r_avg_0925) / 1000.0
    print(f"09.2.5 R_avg = {r_avg_0925:.1f} Mbps, D_peak = {d_peak_0925:.1f} Gbps, nominal = {nominal_sum_0925:.1f} Gbps")

    # --- 09.3 Exercises ---
    # Exercise 09.3.1: OLT ports
    ports_32 = calcOltPorts(3000, 32)
    ports_64 = calcOltPorts(3000, 64)
    assert ports_32 == 94 and ports_64 == 47
    print(f"09.3.1 1:32 -> {ports_32} ports ({ports_32*32} slots), 1:64 -> {ports_64} ports ({ports_64*64} slots)")

    # Exercise 09.3.2: Per-branch load
    for split in [32, 64]:
        for p in [0.20, 0.40]:
            d_br = split * p * 100.0
            print(f"09.3.2 Split 1:{split}, p={p*100:.0f}% -> D_branch = {d_br:.1f} Mbps ({d_br/1000.0:.3f} Gbps)")

    # Exercise 09.3.3: Symmetric/asymmetric check S=64, p=30%, R_DS=100, R_US=40 vs 80
    d_br_ds = 64 * 0.30 * 100.0
    d_br_us_40 = 64 * 0.30 * 40.0
    d_br_us_80 = 64 * 0.30 * 80.0
    print(f"09.3.3 S=64, p=30%: DS={d_br_ds:.1f} Mbps, US(40)={d_br_us_40:.1f} Mbps, US(80)={d_br_us_80:.1f} Mbps")

    # Exercise 09.3.4: GPON usable eff=0.85 -> p_max for 1:32 and 1:64 (R_DS=100, R_US=60)
    c_usable_ds = 2488.0 * 0.85
    c_usable_us = 1244.0 * 0.85
    for split in [32, 64]:
        p_max_ds = c_usable_ds / (split * 100.0)
        p_max_us = c_usable_us / (split * 60.0)
        print(f"09.3.4 1:{split}: C_us_DS={c_usable_ds:.2f} Mbps -> p_max_DS={p_max_ds*100:.2f}%, C_us_US={c_usable_us:.2f} Mbps -> p_max_US={p_max_us*100:.2f}%")

    # Exercise 09.3.5: 3000 sub, 10% spare, 16-port line cards
    ports_32_spare = math.ceil(ports_32 * 1.10)
    ports_64_spare = math.ceil(ports_64 * 1.10)
    cards_32 = math.ceil(ports_32_spare / 16)
    cards_64 = math.ceil(ports_64_spare / 16)
    d_br_32_35 = 32 * 0.35 * 100.0
    d_br_64_35 = 64 * 0.35 * 100.0
    print(f"09.3.5 1:32 -> {ports_32_spare} ports ({cards_32} cards), D_br={d_br_32_35:.0f} Mbps; 1:64 -> {ports_64_spare} ports ({cards_64} cards), D_br={d_br_64_35:.0f} Mbps")

    # --- 09.4 Exercises ---
    # Exercise 09.4.1: Ideal split loss
    for s in [16, 32, 64]:
        print(f"09.4.1 1:{s} ideal split loss = {calcIdealSplitLossDb(s):.2f} dB, fraction = {100.0/s:.4f}%")

    # Exercise 09.4.2: ODN path loss (L=10 km, alpha=0.35, 2 dB conn+splice, 17.0 / 20.5 splitter)
    l_fiber = 10.0 * 0.35
    l_path_32 = l_fiber + 17.0 + 2.0
    l_path_64 = l_fiber + 20.5 + 2.0
    print(f"09.4.2 L_path(1:32) = {l_path_32:.2f} dB, L_path(1:64) = {l_path_64:.2f} dB")

    # Exercise 09.4.3: Budget=28 dB, P_tx=+3 dBm -> Margin & linear power
    margin_32 = 28.0 - l_path_32
    margin_64 = 28.0 - l_path_64
    p_rx_32_dbm = 3.0 - l_path_32
    p_rx_64_dbm = 3.0 - l_path_64
    p_rx_32_uw = dbmToMw(p_rx_32_dbm) * 1000.0
    p_rx_64_uw = dbmToMw(p_rx_64_dbm) * 1000.0
    print(f"09.4.3 Margin 1:32={margin_32:.2f} dB, P_rx={p_rx_32_dbm:.2f} dBm ({p_rx_32_uw:.3f} uW)")
    print(f"09.4.3 Margin 1:64={margin_64:.2f} dB, P_rx={p_rx_64_dbm:.2f} dBm ({p_rx_64_uw:.3f} uW)")

    # Exercise 09.4.4: L_max for Class B+ (28 dB) and Class C+ (32 dB), 1:64 (20.5 dB), 4*0.5 + 6*0.05 = 2.3 dB, M_req=3 dB, alpha=0.35
    l_fixed = 20.5 + 2.3 + 3.0
    l_max_b = (28.0 - l_fixed) / 0.35
    l_max_c = (32.0 - l_fixed) / 0.35
    print(f"09.4.4 L_max(B+) = {l_max_b:.2f} km, L_max(C+) = {l_max_c:.2f} km")

    # Exercise 09.4.5: Bidirectional DS (1490nm, alpha=0.25, P_tx=+3, P_rx_min=-27) vs US (1310nm, alpha=0.35, P_tx=+2, P_rx_min=-28)
    # L=12 km, 1:32 (17.2 dB), conn+splice=2.2 dB, M_req=3.0 dB
    l_path_ds = 12.0 * 0.25 + 17.2 + 2.2
    l_path_us = 12.0 * 0.35 + 17.2 + 2.2
    budget_ds = 3.0 - (-27.0)  # 30 dB
    budget_us = 2.0 - (-28.0)  # 30 dB
    margin_ds = budget_ds - l_path_ds
    margin_us = budget_us - l_path_us
    print(f"09.4.5 DS: L_path={l_path_ds:.2f} dB, Margin={margin_ds:.2f} dB; US: L_path={l_path_us:.2f} dB, Margin={margin_us:.2f} dB")

    # Exercise 09.4.6: Overload check at L=0.2 km, alpha=0.25, (a) 1:32 Class B+ (+5 dBm, 16 dB split, 1 dB conn) vs (b) 1:16 Class C+ (+7 dBm, 12.5 dB split, 1 dB conn)
    l_path_min_32 = 0.2 * 0.25 + 16.0 + 1.0
    p_rx_max_32_dbm = 5.0 - l_path_min_32
    p_rx_max_32_mw = dbmToMw(p_rx_max_32_dbm)
    l_path_min_16 = 0.2 * 0.25 + 12.5 + 1.0
    p_rx_max_16_dbm = 7.0 - l_path_min_16
    p_rx_max_16_mw = dbmToMw(p_rx_max_16_dbm)
    p_overload_mw = dbmToMw(-8.0)
    print(f"09.4.6 (a) L_min={l_path_min_32:.2f} dB, P_rx_max={p_rx_max_32_dbm:.2f} dBm ({p_rx_max_32_mw:.4f} mW), Overload=-8 dBm ({p_overload_mw:.4f} mW)")
    print(f"09.4.6 (b) L_min={l_path_min_16:.2f} dB, P_rx_max={p_rx_max_16_dbm:.2f} dBm ({p_rx_max_16_mw:.4f} mW)")

    # Exercise 09.4.7: XGS-PON upgrade (1270nm US alpha=0.40, 1577nm DS alpha=0.22), WDM1r=1.5 dB, 1:64 (20.5 dB), L=8 km, conn+splice=2.0 dB, M_req=3.0 dB
    l_path_xgs_ds = 8.0 * 0.22 + 20.5 + 2.0 + 1.5
    l_path_xgs_us = 8.0 * 0.40 + 20.5 + 2.0 + 1.5
    req_budget_ds = l_path_xgs_ds + 3.0
    req_budget_us = l_path_xgs_us + 3.0
    print(f"09.4.7 XGS-PON DS L_path={l_path_xgs_ds:.2f} dB (req {req_budget_ds:.2f} dB), US L_path={l_path_xgs_us:.2f} dB (req {req_budget_us:.2f} dB)")


if __name__ == "__main__":
    main()
