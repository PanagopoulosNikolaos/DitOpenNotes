"""Verification of numerical calculations for Module 02 (Optical Fibers and Transmission Windows)."""

import math
import numpy as np


def criticalAngleDeg(n_core: float, n_clad: float) -> float:
    """Computes the critical angle of total internal reflection in degrees."""
    return math.degrees(math.asin(n_clad / n_core))


def numericalAperture(n_core: float, n_clad: float) -> float:
    """Computes the numerical aperture (NA) of a step-index optical fiber."""
    return math.sqrt(n_core**2 - n_clad**2)


def mwToDbm(power_mw: float) -> float:
    """Converts linear power from mW to dBm."""
    return 10.0 * math.log10(power_mw)


def dbmToMw(power_dbm: float) -> float:
    """Converts power from dBm to linear power (mW)."""
    return 10.0 ** (power_dbm / 10.0)


def attenuationDb(p_in: float, p_out: float) -> float:
    """Computes attenuation in dB (positive convention)."""
    return -10.0 * math.log10(p_out / p_in)


def modalMaxRateMBps(bw_mhz_km: float, length_km: float) -> float:
    """Computes the maximum rate (MB/s) from the modal bandwidth."""
    return bw_mhz_km / (2.0 * length_km)


def modalMaxLengthKm(bw_mhz_km: float, rate_mbps_bytes: float) -> float:
    """Computes the maximum length (km) for a given rate (MB/s)."""
    return bw_mhz_km / (2.0 * rate_mbps_bytes)


def rayleighScaling(alpha_ref: float, lambda_ref_nm: float, lambda_target_nm: float) -> float:
    """Computes Rayleigh attenuation based on the lambda^-4 scaling law."""
    return alpha_ref * (lambda_ref_nm / lambda_target_nm) ** 4


def main() -> None:
    """Runs verification checks for all Module 02 exercises."""
    # 02.1: Structure and Light Propagation
    theta_c = criticalAngleDeg(1.48, 1.46)
    assert math.isclose(theta_c, 80.5737, rel_tol=1e-4)

    na = numericalAperture(1.49, 1.47)
    theta_a = math.degrees(math.asin(na / 1.0))
    assert math.isclose(na, 0.24331, rel_tol=1e-4)
    assert math.isclose(theta_a, 14.0823, rel_tol=1e-4)

    # 02.2: Optical Fiber Categories (SMF vs MMF)
    r_50 = modalMaxRateMBps(500.0, 0.5)
    r_625 = modalMaxRateMBps(200.0, 0.5)
    assert math.isclose(r_50, 500.0)
    assert math.isclose(r_625, 200.0)
    assert math.isclose(modalMaxRateMBps(500.0, 4.0), 62.5)
    assert math.isclose(dbmToMw(-1.4) * 100.0, 72.4436, rel_tol=1e-4)
    assert math.isclose(dbmToMw(-2.8) * 100.0, 52.4807, rel_tol=1e-4)

    # 02.3: Attenuation and Decibel Math
    assert math.isclose(attenuationDb(2.0, 0.5), 6.0206, rel_tol=1e-4)
    assert math.isclose(mwToDbm(5.0), 6.9897, rel_tol=1e-4)
    assert math.isclose(mwToDbm(0.1), -10.0, rel_tol=1e-6)
    assert math.isclose(mwToDbm(0.001), -30.0, rel_tol=1e-6)
    assert math.isclose(dbmToMw(-13.0), 0.0501187, rel_tol=1e-4)

    # Exam problem 2024-02-13: 5 km, Pin = 100 uW, Pout = 10 uW
    a_exam_feb24 = attenuationDb(100e-6, 10e-6)
    assert math.isclose(a_exam_feb24, 10.0, rel_tol=1e-6)
    assert math.isclose(a_exam_feb24 / 5.0, 2.0, rel_tol=1e-6)

    # Exponential attenuation over 20 km at 0.35 dB/km from +3 dBm
    p_out_20km_dbm = 3.0 - 0.35 * 20.0
    p_out_20km_mw = dbmToMw(p_out_20km_dbm)
    assert math.isclose(p_out_20km_dbm, -4.0)
    assert math.isclose(p_out_20km_mw, 0.398107, rel_tol=1e-4)

    # Midterm 1 2024-11-06: 10 km, Pin = 0 dBm, Pout = 10 uW = 0.01 mW
    p_rx_min_dbm = mwToDbm(0.01)
    budget_midterm = 0.0 - p_rx_min_dbm
    assert math.isclose(budget_midterm, 20.0)
    assert math.isclose((budget_midterm - 3.0) / 10.0, 1.7)
    assert math.isclose(dbmToMw(-2.2), 0.60256, rel_tol=1e-4)

    # June 2024 Q4.2 erratum check
    assert math.isclose(math.log10(0.5), -0.30103, rel_tol=1e-4)
    assert math.isclose(attenuationDb(0.9, 0.3), 4.77121, rel_tol=1e-4)

    # Multi-segment link 35 km, P0 = 4 mW, alpha = 0.22 dB/km, 2 conn (0.75), 4 splices (0.01)
    p0_dbm = mwToDbm(4.0)
    l_total_35 = 0.22 * 35.0 + 2 * 0.75 + 4 * 0.01
    p_out_35_dbm = p0_dbm - l_total_35
    p_out_35_mw = dbmToMw(p_out_35_dbm)
    # Distance where P(L) = 50 uW (0.05 mW) with the same connectors/splices
    p_target_dbm = mwToDbm(0.05)
    l_target = (p0_dbm - p_target_dbm - (2 * 0.75 + 4 * 0.01)) / 0.22
    assert math.isclose(l_total_35, 9.24, rel_tol=1e-6)
    assert math.isclose(p_out_35_dbm, -3.2194, rel_tol=1e-4)
    assert math.isclose(p_out_35_mw, 0.4765, rel_tol=1e-3)
    assert math.isclose(l_target, 79.503, rel_tol=1e-3)

    # 02.4: Transmission Windows & ITU-T
    # 50 km comparison 1310 vs 1550
    ratio_1550_1310 = 10.0 ** ((17.5 - 11.0) / 10.0)
    assert math.isclose(ratio_1550_1310, 4.4668, rel_tol=1e-4)
    # 40 km from +2 dBm
    assert math.isclose(dbmToMw(2.0 - 40.0 * 0.35), 0.063096, rel_tol=1e-4)
    assert math.isclose(dbmToMw(2.0 - 40.0 * 0.22), 0.208930, rel_tol=1e-4)
    assert math.isclose((2.0 - (-20.0)) / 0.35, 62.8571, rel_tol=1e-4)

    # 02.5: Modal Bandwidth
    assert math.isclose(modalMaxRateMBps(500.0, 2.0), 125.0)
    assert math.isclose(modalMaxRateMBps(600.0, 1.8), 166.6667, rel_tol=1e-4)
    assert math.isclose(modalMaxRateMBps(600.0, 9.0), 33.3333, rel_tol=1e-4)
    assert math.isclose(modalMaxLengthKm(600.0, 100.0), 3.0)
    assert math.isclose(modalMaxLengthKm(200.0, 125.0), 0.8)
    assert math.isclose(modalMaxLengthKm(500.0, 125.0), 2.0)
    assert math.isclose(modalMaxLengthKm(500.0, 250.0), 1.0)
    assert math.isclose((10.0 - 3.0 - 2 * 0.75) / 0.70, 7.8571, rel_tol=1e-4)

    # 02.6: Losses & Dispersion
    assert math.isclose(rayleighScaling(2.0, 850.0, 1310.0), 0.3543, rel_tol=1e-3)
    assert math.isclose(rayleighScaling(2.0, 850.0, 1550.0), 0.1808, rel_tol=1e-3)
    dt_laser_ps = 17.0 * 0.5 * 40.0
    dt_led_ps = 17.0 * 40.0 * 40.0
    assert math.isclose(dt_laser_ps, 340.0)
    assert math.isclose(dt_led_ps, 27200.0)
    assert math.isclose(dbmToMw(-0.44), 0.90365, rel_tol=1e-4)
    assert math.isclose(dbmToMw(-6.44), 0.22699, rel_tol=1e-4)

    # Vectorized check with NumPy for the three windows
    lambdas = np.array([850.0, 1310.0, 1550.0])
    rayleigh_vals = 2.0 * (850.0 / lambdas) ** 4
    print("NumPy Rayleigh verification (dB/km):", np.round(rayleigh_vals, 4))
    print("All Module 02 verification checks completed successfully.")


if __name__ == "__main__":
    main()
