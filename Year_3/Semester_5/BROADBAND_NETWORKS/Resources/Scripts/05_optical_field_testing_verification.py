"""Verification of numerical calculations for Module 05 (Broadband Networks).

Checks calculations for fiber geometry, connector return loss, splice loss,
OTDR distance and resolution, bidirectional gainer correction, and power
conversions (dBm / mW / uW / nW) for an optical power meter.
"""

import math


C_VACUUM: float = 299_792_458.0


def dbToLinear(db_value: float) -> float:
    """Converts a ratio from dB to a linear power ratio.

    Args:
        db_value: Value in dB.

    Returns:
        Linear ratio P_out / P_in.
    """
    return 10.0 ** (db_value / 10.0)


def dbmToMilliwatts(dbm_value: float) -> float:
    """Converts absolute power from dBm to mW.

    Args:
        dbm_value: Power in dBm.

    Returns:
        Power in mW.
    """
    return 10.0 ** (dbm_value / 10.0)


def milliwattsToDbm(mw_value: float) -> float:
    """Converts absolute power from mW to dBm.

    Args:
        mw_value: Power in mW (positive).

    Returns:
        Power in dBm.
    """
    return 10.0 * math.log10(mw_value)


def otdrDistanceMeters(time_sec: float, ior: float) -> float:
    """Computes distance from OTDR pulse round-trip time.

    Args:
        time_sec: Round-trip time in s.
        ior: Index of Refraction.

    Returns:
        Distance d in meters.
    """
    return (C_VACUUM * time_sec) / (2.0 * ior)


def bidirectionalSpliceLoss(loss_ab: float, loss_ba: float) -> float:
    """Computes true splice loss via bidirectional averaging.

    Args:
        loss_ab: Apparent loss from A to B in dB (negative for a gainer).
        loss_ba: Apparent loss from B to A in dB.

    Returns:
        True splice loss in dB.
    """
    return 0.5 * (loss_ab + loss_ba)


def main() -> None:
    """Runs verification checks for all Module 05 exercises."""
    # --- 05.1 Geometry and Direct Burial Cable ---
    cladding_mmf = (125.0 - 50.0) / 2.0
    cladding_smf = (125.0 - 9.0) / 2.0
    core_area_ratio = (50.0 / 9.0) ** 2
    assert math.isclose(cladding_mmf, 37.5, rel_tol=1e-6)
    assert math.isclose(cladding_smf, 58.0, rel_tol=1e-6)
    assert math.isclose(core_area_ratio, 30.8641975, rel_tol=1e-5)

    p_in_mw_051 = 2.0
    p_in_dbm_051 = milliwattsToDbm(p_in_mw_051)
    loss_db_051 = 12.0 * 0.22
    p_out_dbm_051 = p_in_dbm_051 - loss_db_051
    p_out_mw_051 = dbmToMilliwatts(p_out_dbm_051)
    assert math.isclose(loss_db_051, 2.64, rel_tol=1e-6)
    assert math.isclose(p_out_mw_051, 1.0890, abs_tol=1e-3)

    # --- 05.2 Return Loss UPC vs APC ---
    p_in_mw_052 = 1.5
    p_refl_upc_nw = p_in_mw_052 * dbToLinear(-50.0) * 1e6
    p_refl_apc_nw = p_in_mw_052 * dbToLinear(-65.0) * 1e6
    ratio_apc_upc = dbToLinear(65.0 - 50.0)
    assert math.isclose(p_refl_upc_nw, 15.0, rel_tol=1e-6)
    assert math.isclose(p_refl_apc_nw, 0.47434, rel_tol=1e-4)
    assert math.isclose(ratio_apc_upc, 31.62277, rel_tol=1e-4)

    # --- 05.3 Splices ---
    diff_splice_db = 6 * (0.20 - 0.10)
    assert math.isclose(diff_splice_db, 0.60, rel_tol=1e-6)

    p_out_mw_0532 = dbmToMilliwatts(-0.12)
    p_refl_nw_0532 = dbmToMilliwatts(-50.0) * 1e6
    assert math.isclose(p_out_mw_0532, 0.972747, rel_tol=1e-4)
    assert math.isclose(p_refl_nw_0532, 10.0, rel_tol=1e-6)

    loss_tot_0533 = 2 * 0.08 + 2 * 0.45
    p_out_dbm_0533 = -4.0 - loss_tot_0533
    p_out_mw_0533 = dbmToMilliwatts(p_out_dbm_0533)
    assert math.isclose(loss_tot_0533, 1.06, rel_tol=1e-6)
    assert math.isclose(p_out_mw_0533, 0.311889, rel_tol=1e-4)

    max_fusion = math.floor(2.5 / 0.12)
    max_mech = math.floor(2.5 / 0.20)
    assert max_fusion == 20 and max_mech == 12

    loss_repair_0535 = 3 * 0.10 + 2 * 0.15 + 0.05 * 0.22
    p_out_dbm_0535 = 1.0 - loss_repair_0535
    p_out_mw_0535 = dbmToMilliwatts(p_out_dbm_0535)
    assert math.isclose(loss_repair_0535, 0.611, rel_tol=1e-6)
    assert math.isclose(p_out_mw_0535, 1.0937, rel_tol=1e-4)

    # --- 05.4 OTDR ---
    d_0541 = otdrDistanceMeters(124.5e-6, 1.468)
    assert math.isclose(d_0541, 12712.59, abs_tol=0.05)

    d_meas_0543 = 20_000.0 * (1.468 / 1.477)
    err_0543 = 20_000.0 - d_meas_0543
    assert math.isclose(d_meas_0543, 19878.13, abs_tol=0.05)
    assert math.isclose(err_0543, 121.87, abs_tol=0.05)

    alpha_0544 = 24.87 / 70.155
    p_rx_dbm_0544 = 3.0 - 24.87
    p_rx_uw_0544 = dbmToMilliwatts(p_rx_dbm_0544) * 1e3
    assert math.isclose(alpha_0544, 0.3545, abs_tol=1e-4)
    assert math.isclose(p_rx_uw_0544, 6.5013, rel_tol=1e-3)

    l_true_0545 = bidirectionalSpliceLoss(-0.28, 0.52)
    p_out_mw_0545 = dbmToMilliwatts(-l_true_0545)
    assert math.isclose(l_true_0545, 0.12, rel_tol=1e-6)
    assert math.isclose(p_out_mw_0545, 0.972747, rel_tol=1e-4)

    res_10ns = otdrDistanceMeters(10e-9, 1.468)
    res_100ns = otdrDistanceMeters(100e-9, 1.468)
    assert math.isclose(res_10ns, 1.0211, abs_tol=1e-3)
    assert math.isclose(res_100ns, 10.211, abs_tol=1e-2)

    l_gainer_0547 = bidirectionalSpliceLoss(-0.18, 0.42)
    l_tot_0547 = 32.2 * 0.22 + 0.45 + 0.65 + l_gainer_0547
    p_rx_dbm_0547 = 2.0 - l_tot_0547
    p_rx_uw_0547 = dbmToMilliwatts(p_rx_dbm_0547) * 1e3
    assert math.isclose(l_gainer_0547, 0.12, rel_tol=1e-6)
    assert math.isclose(l_tot_0547, 8.304, rel_tol=1e-6)
    assert math.isclose(p_rx_dbm_0547, -6.304, rel_tol=1e-6)
    assert math.isclose(p_rx_uw_0547, 234.207, rel_tol=1e-3)

    # --- 05.5 VFL & Power Meter ---
    assert math.isclose(dbmToMilliwatts(3.0), 1.99526, rel_tol=1e-4)
    assert math.isclose(dbmToMilliwatts(-13.5) * 1e3, 44.668, rel_tol=1e-3)
    assert math.isclose(dbmToMilliwatts(-50.0) * 1e6, 10.0, rel_tol=1e-6)

    il_0553 = -4.2 - (-11.9)
    p_ref_mw_0553 = dbmToMilliwatts(-4.2)
    p_meas_mw_0553 = dbmToMilliwatts(-11.9)
    ret_pct_0553 = dbToLinear(-il_0553) * 100.0
    assert math.isclose(il_0553, 7.7, rel_tol=1e-6)
    assert math.isclose(p_ref_mw_0553, 0.380189, rel_tol=1e-4)
    assert math.isclose(p_meas_mw_0553, 0.064565, rel_tol=1e-4)
    assert math.isclose(ret_pct_0553, 16.9824, rel_tol=1e-4)

    ret_pct_0554 = dbToLinear(-4.5) * 100.0
    assert math.isclose(ret_pct_0554, 35.4813, rel_tol=1e-4)

    p_corr_ref_dbm = -2.0 - 1.8
    p_corr_meas_dbm = -8.6 - 1.8
    p_corr_meas_mw = dbmToMilliwatts(p_corr_meas_dbm)
    assert math.isclose(p_corr_ref_dbm, -3.8, rel_tol=1e-6)
    assert math.isclose(p_corr_meas_dbm, -10.4, rel_tol=1e-6)
    assert math.isclose(p_corr_meas_mw, 0.091201, rel_tol=1e-4)

    print(
        f"Verification passed: OTDR d={d_0541:.2f} m, "
        f"Link0547 L_tot={l_tot_0547:.3f} dB, P_rx={p_rx_uw_0547:.2f} uW"
    )


if __name__ == "__main__":
    main()
