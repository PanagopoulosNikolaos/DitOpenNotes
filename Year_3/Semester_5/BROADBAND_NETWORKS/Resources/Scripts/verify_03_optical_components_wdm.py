"""Verification of numerical calculations for Module 03 (Optical Components, Amplifiers, and WDM)."""

import math


def calcResponsivity(eta: float, wavelength_nm: float) -> float:
    """Computes photodiode responsivity R (A/W)."""
    return (eta * wavelength_nm) / 1240.0


def calcScaledSensitivity(sr_dbm: float, r_old: float, r_new: float) -> float:
    """Computes the new receiver sensitivity (dBm) when changing the transmission rate."""
    return sr_dbm + 10.0 * math.log10(r_new / r_old)


def calcNewBitrateFromSensitivity(r_old: float, sr_old_dbm: float, sr_new_dbm: float) -> float:
    """Computes the new transmission rate from a change in receiver sensitivity."""
    return r_old * (10.0 ** ((sr_new_dbm - sr_old_dbm) / 10.0))


def dbmToMw(p_dbm: float) -> float:
    """Converts power from dBm to mW."""
    return 10.0 ** (p_dbm / 10.0)


def mwToDbm(p_mw: float) -> float:
    """Converts power from mW to dBm."""
    return 10.0 * math.log10(p_mw)


def deltaLambdaToDeltaF(wavelength_nm: float, delta_lambda_nm: float) -> float:
    """Converts wavelength width delta_lambda (nm) to frequency width delta_f (GHz)."""
    c = 3.0e8  # m/s
    lam_m = wavelength_nm * 1e-9
    dlam_m = delta_lambda_nm * 1e-9
    df_hz = (c / (lam_m ** 2)) * dlam_m
    return df_hz / 1e9


def deltaFToDeltaLambda(wavelength_nm: float, delta_f_ghz: float) -> float:
    """Converts frequency width delta_f (GHz) to wavelength width delta_lambda (nm)."""
    c = 3.0e8  # m/s
    lam_m = wavelength_nm * 1e-9
    df_hz = delta_f_ghz * 1e9
    dlam_m = (df_hz * (lam_m ** 2)) / c
    return dlam_m * 1e9


def calcOcRateMbps(n: int) -> float:
    """Computes the SONET OC-n transmission rate in Mbps."""
    return n * 51.84


def main() -> None:
    """Runs all verification checks for Module 03."""
    # --- 03.1 LED vs Laser ---
    # 10 Gbps = 10e9 bps, bit time = 100 ps = 0.1 ns
    bit_time_10g_ns = 1e9 / 10e9
    assert math.isclose(bit_time_10g_ns, 0.1, rel_tol=1e-9)

    # --- 03.2 Optical Receivers & Sensitivity ---
    # Exercise 03.2.1 (Easy): PIN responsivity at 1300 nm with eta=0.80
    r_1300 = calcResponsivity(0.80, 1300.0)
    r_1300_max = calcResponsivity(1.00, 1300.0)
    assert math.isclose(r_1300, 0.8387096774, rel_tol=1e-6)
    assert math.isclose(r_1300_max, 1.0483870968, rel_tol=1e-6)
    # Photodiode current for Pin = 50 uW = 50e-6 W
    i_ph_ua = r_1300 * 50.0
    assert math.isclose(i_ph_ua, 41.93548387, rel_tol=1e-6)

    # Exercise 03.2.2 (Medium): APD gain and linear power
    # Pin = -28 dBm, APD gain M = 15, R_primary = 0.85 A/W -> R_eff = 12.75 A/W
    p_in_mw_2 = dbmToMw(-28.0)
    i_apd_ua = 12.75 * (p_in_mw_2 * 1e3)  # mW -> uW yields uA
    assert math.isclose(p_in_mw_2, 0.00158489319, rel_tol=1e-6)
    assert math.isclose(i_apd_ua, 20.207388, rel_tol=1e-5)

    # Exercise 03.2.3 (Medium): Sensitivity scaling from 10 Gbps to 1 Gbps (Exam 2025 Feb Q3.2)
    sr_1g = calcScaledSensitivity(-60.0, 10.0, 1.0)
    p_sr_1g_mw = dbmToMw(sr_1g)
    assert math.isclose(sr_1g, -70.0, rel_tol=1e-9)
    assert math.isclose(p_sr_1g_mw, 1e-7, rel_tol=1e-9)

    # Exercise 03.2.4 (Hard): Inverse rate calculation from sensitivity (Midterm 1 Q2)
    r_new_midterm = calcNewBitrateFromSensitivity(0.1, -60.0, -50.0)
    p_old_nw = dbmToMw(-60.0) * 1e6
    p_new_nw = dbmToMw(-50.0) * 1e6
    assert math.isclose(r_new_midterm, 1.0, rel_tol=1e-9)
    assert math.isclose(p_old_nw, 1.0, rel_tol=1e-9)
    assert math.isclose(p_new_nw, 10.0, rel_tol=1e-9)

    # Exercise 03.2.5 (Hard): Combined upgrade 2.5 Gbps -> 10 Gbps and PIN -> APD
    sr_10g = calcScaledSensitivity(-24.0, 2.5, 10.0)
    assert math.isclose(sr_10g, -17.9794000867, rel_tol=1e-6)
    p_sr_10g_uw = dbmToMw(sr_10g) * 1e3
    assert math.isclose(p_sr_10g_uw, 15.924286, rel_tol=1e-5)

    # --- 03.3 Couplers, Amplifiers & Multiplexers ---
    # Exercise 03.3.1 (Easy): 1:32 splitter loss, ideal and with 1.5 dB excess loss
    split_loss_32 = 10.0 * math.log10(32.0)
    assert math.isclose(split_loss_32, 15.05149978, rel_tol=1e-6)
    p_out_split_dbm = 3.0 - (split_loss_32 + 1.5)
    p_out_split_uw = dbmToMw(p_out_split_dbm) * 1e3
    assert math.isclose(p_out_split_dbm, -13.55149978, rel_tol=1e-6)
    assert math.isclose(p_out_split_uw, 44.141798, rel_tol=1e-5)

    # Exercise 03.3.2 (Medium): Asymmetric 90:10 coupler with Pin = 4 mW, excess loss 0.4 dB
    p_in_dbm_c = mwToDbm(4.0)
    loss_90 = -10.0 * math.log10(0.90)
    loss_10 = -10.0 * math.log10(0.10)
    p_90_dbm = p_in_dbm_c - loss_90 - 0.4
    p_10_dbm = p_in_dbm_c - loss_10 - 0.4
    assert math.isclose(p_in_dbm_c, 6.0205999, rel_tol=1e-6)
    assert math.isclose(loss_90, 0.4575749, rel_tol=1e-6)
    assert math.isclose(loss_10, 10.0, rel_tol=1e-9)
    assert math.isclose(dbmToMw(p_90_dbm), 3.283214, rel_tol=1e-5)
    assert math.isclose(dbmToMw(p_10_dbm), 0.3648016, rel_tol=1e-5)

    # Exercise 03.3.4 (Hard): Line with EDFA (G = 22 dB)
    # Tx = 0 dBm, 80 km @ 0.22 dB/km = 17.6 dB, 4 splices @ 0.01 = 0.04, 2 conn @ 0.75 = 1.50
    loss_span1 = 80.0 * 0.22 + 4 * 0.01 + 2 * 0.75
    p_edfa_in = 0.0 - loss_span1
    p_edfa_out = p_edfa_in + 22.0
    p_edfa_out_mw = dbmToMw(p_edfa_out)
    assert math.isclose(loss_span1, 19.14, rel_tol=1e-9)
    assert math.isclose(p_edfa_in, -19.14, rel_tol=1e-9)
    assert math.isclose(p_edfa_out, 2.86, rel_tol=1e-9)
    assert math.isclose(p_edfa_out_mw, 1.931968, rel_tol=1e-5)

    # --- 03.4 WDM, CWDM & DWDM ---
    # Exercise 03.4.1 (Easy): Convert delta_lambda = 0.8 nm at 1550 nm -> delta_f ≈ 99.90 GHz
    df_1550 = deltaLambdaToDeltaF(1550.0, 0.8)
    assert math.isclose(df_1550, 99.8959417, rel_tol=1e-5)

    # Exercise 03.4.2 (Medium): channel_bandwidth_df_dlambda.pdf example at 1310 nm
    df_1310 = deltaLambdaToDeltaF(1310.0, 0.8)
    dlam_1310 = deltaFToDeltaLambda(1310.0, 100.0)
    assert math.isclose(df_1310, 139.852, rel_tol=1e-4)
    assert math.isclose(dlam_1310, 0.572033, rel_tol=1e-5)

    # Exercise 03.4.3 (Medium): Channels in [1536, 1556 nm] spectrum with 500 GHz vs 100 GHz
    df_band_20nm = deltaLambdaToDeltaF(1546.0, 20.0)  # center lambda = 1546 nm
    n_500 = int(df_band_20nm // 500.0)
    n_100 = int(df_band_20nm // 100.0)
    assert math.isclose(df_band_20nm, 2510.34, rel_tol=1e-4)
    assert n_500 == 5
    assert n_100 == 25

    # Exercise 03.4.4 (Hard): Total DWDM C-band capacity (1530-1565 nm = 35 nm)
    df_cband = deltaLambdaToDeltaF(1547.5, 35.0)
    n_cband_100g = int(df_cband // 100.0)
    cap_tbps = n_cband_100g * 100.0 / 1000.0  # 100 Gbps per channel -> Tbps
    assert math.isclose(df_cband, 4384.59, rel_tol=1e-4)
    assert n_cband_100g == 43
    assert math.isclose(cap_tbps, 4.3, rel_tol=1e-9)

    # --- 03.5 Optical Backbone Evolution & SONET Rates ---
    assert math.isclose(calcOcRateMbps(1), 51.84, rel_tol=1e-9)
    assert math.isclose(calcOcRateMbps(3), 155.52, rel_tol=1e-9)
    assert math.isclose(calcOcRateMbps(12), 622.08, rel_tol=1e-9)
    assert math.isclose(calcOcRateMbps(48), 2488.32, rel_tol=1e-9)
    assert math.isclose(calcOcRateMbps(192), 9953.28, rel_tol=1e-9)

    # Exercise 03.5.3 (Hard): Combining OC-192 + DWDM 32 channels & 100 GB transfer time
    total_rate_bps = 32 * calcOcRateMbps(192) * 1e6
    t_100gb_s = (100.0 * 1e9 * 8.0) / total_rate_bps
    assert math.isclose(total_rate_bps / 1e9, 318.50496, rel_tol=1e-6)
    assert math.isclose(t_100gb_s, 2.511735, rel_tol=1e-5)

    print("All Module 03 verification checks passed successfully.")


if __name__ == "__main__":
    main()
