"""Verification script for Module 07 calculations: Asynchronous Transfer Mode (ATM)."""

from dataclasses import dataclass
import math


@dataclass(frozen=True)
class AtmCellSpec:
    """ATM cell size specification.

    Attributes:
        header_bytes: Header size in bytes (5 B).
        payload_bytes: Payload size in bytes (48 B).
    """

    header_bytes: int = 5
    payload_bytes: int = 48

    @property
    def cellBytes(self) -> int:
        """Returns the total ATM cell length in bytes."""
        return self.header_bytes + self.payload_bytes


def computeCellEfficiency(spec: AtmCellSpec) -> tuple[float, float]:
    """Computes payload efficiency and header overhead percentage.

    Args:
        spec: ATM cell specification.

    Returns:
        Tuple (payload percentage %, header percentage %).
    """
    eta_payload = (spec.payload_bytes / spec.cellBytes) * 100.0
    eta_header = (spec.header_bytes / spec.cellBytes) * 100.0
    return eta_payload, eta_header


def computeUsefulRate(line_rate_mbps: float, spec: AtmCellSpec) -> float:
    """Computes the maximum useful data rate in Mbps.

    Args:
        line_rate_mbps: Nominal line rate in Mbps.
        spec: ATM cell specification.

    Returns:
        Useful rate in Mbps.
    """
    return line_rate_mbps * (spec.payload_bytes / spec.cellBytes)


def computeRequiredLineRate(target_payload_mbps: float, spec: AtmCellSpec) -> float:
    """Computes the required line rate for a given useful payload rate.

    Args:
        target_payload_mbps: Desired useful rate in Mbps.
        spec: ATM cell specification.

    Returns:
        Required line rate in Mbps.
    """
    return target_payload_mbps * (spec.cellBytes / spec.payload_bytes)


def computeSarSegmentation(
    data_bytes: int,
    payload_per_cell: int = 48,
    cell_bytes: int = 53,
) -> tuple[int, int, int, float]:
    """Computes SAR segmentation parameters.

    Args:
        data_bytes: Number of application data bytes (or CPCS PDU).
        payload_per_cell: Available payload bytes per cell.
        cell_bytes: Total cell length in bytes.

    Returns:
        Tuple (number of cells N, total line bytes, padding bytes, effective efficiency %).
    """
    num_cells = math.ceil(data_bytes / payload_per_cell)
    total_line_bytes = num_cells * cell_bytes
    padding_bytes = num_cells * payload_per_cell - data_bytes
    effective_efficiency = (data_bytes / total_line_bytes) * 100.0
    return num_cells, total_line_bytes, padding_bytes, effective_efficiency


def main() -> None:
    """Runs calculations and verifies results for Module 07."""
    spec = AtmCellSpec()

    # 07.1: STM vs ATM comparison for 3 sources with 40% activity factor
    stm_slots_used = 0.40
    atm_mux_gain = 1.0 / stm_slots_used
    assert math.isclose(atm_mux_gain, 2.5, rel_tol=1e-9)

    # 07.1: Cell transmission time at 155.52 Mbps (serialization delay)
    cell_tx_time_us = (spec.cellBytes * 8) / 155.52
    assert math.isclose(cell_tx_time_us, 424 / 155.52, rel_tol=1e-9)

    # 07.2: ATM cell efficiency (Lab 3, Exercise 1)
    eta_p, eta_h = computeCellEfficiency(spec)
    assert math.isclose(eta_p, 90.5660377358, rel_tol=1e-6)
    assert math.isclose(eta_h, 9.43396226415, rel_tol=1e-6)

    # 07.2: Useful rate on OC-3/STM-1 (155.52 Mbps) and OC-12/STM-4 (622.08 Mbps)
    r_oc3 = computeUsefulRate(155.52, spec)
    r_oc12 = computeUsefulRate(622.08, spec)
    r_oc48 = computeUsefulRate(2488.32, spec)
    assert math.isclose(r_oc3, 140.8483018868, rel_tol=1e-6)
    assert math.isclose(r_oc12, 563.393207547, rel_tol=1e-6)
    assert math.isclose(r_oc48, 2253.5728301887, rel_tol=1e-6)

    # 07.2: Inverse calculation for 100 Mbps useful rate
    r_req = computeRequiredLineRate(100.0, spec)
    assert math.isclose(r_req, 110.4166666667, rel_tol=1e-6)

    # 07.2: Rate loss due to ATM overhead at 155.52 Mbps
    overhead_rate_oc3 = 155.52 - r_oc3
    assert math.isclose(overhead_rate_oc3, 14.6716981132, rel_tol=1e-6)

    # 07.3: UNI and NNI interfaces (Lab 3, Exercise 3)
    vpi_uni = 2 ** 8
    vpi_nni = 2 ** 12
    vci_max = 2 ** 16
    ratio_vpi = vpi_nni // vpi_uni
    total_uni = vpi_uni * vci_max
    total_nni = vpi_nni * vci_max
    assert vpi_uni == 256
    assert vpi_nni == 4096
    assert ratio_vpi == 16
    assert vci_max == 65536
    assert total_uni == 16_777_216
    assert total_nni == 268_435_456

    # 07.4: SAR segmentation for 1000 B (Lab 3, Exercise 2)
    n_1000, b_tot_1000, b_pad_1000, eff_1000 = computeSarSegmentation(1000)
    assert (n_1000, b_tot_1000, b_pad_1000) == (21, 1113, 8)
    assert math.isclose(eff_1000, (1000 / 1113) * 100.0, rel_tol=1e-9)

    # 07.4: 48 B vs 49 B boundary
    n_48, b_tot_48, b_pad_48, eff_48 = computeSarSegmentation(48)
    n_49, b_tot_49, b_pad_49, eff_49 = computeSarSegmentation(49)
    assert (n_48, b_tot_48, b_pad_48) == (1, 53, 0)
    assert (n_49, b_tot_49, b_pad_49) == (2, 106, 47)
    assert math.isclose(eff_49, (49 / 106) * 100.0, rel_tol=1e-9)

    # 07.4: 1500 B Ethernet packet with 8 B AAL5 trailer (total 1508 B to SAR)
    n_1500, b_tot_1500, b_pad_1500, _ = computeSarSegmentation(1500)
    n_1508, b_tot_1508, b_pad_1508, _ = computeSarSegmentation(1508)
    eff_1500_aal5 = (1500 / b_tot_1508) * 100.0
    assert (n_1500, b_tot_1500, b_pad_1500) == (32, 1696, 36)
    assert (n_1508, b_tot_1508, b_pad_1508) == (32, 1696, 28)
    assert math.isclose(eff_1500_aal5, (1500 / 1696) * 100.0, rel_tol=1e-9)

    # 07.6: Capacity allocation on an STM-1 link (155.52 Mbps) with CBR + VBR + ABR/UBR
    cbr_channels = 20
    cbr_rate_per_ch = 2.048  # E1 circuit emulation (Mbps)
    total_cbr = cbr_channels * cbr_rate_per_ch
    remaining_for_vbr_abr = r_oc3 - total_cbr
    assert math.isclose(total_cbr, 40.96, rel_tol=1e-9)
    assert math.isclose(remaining_for_vbr_abr, 99.8883018868, rel_tol=1e-6)

    print("Successfully verified all Module 07 (ATM) calculations:")
    print(f"  eta_payload = {eta_p:.4f}%, eta_header = {eta_h:.4f}%")
    print(f"  OC-3/STM-1 useful rate = {r_oc3:.4f} Mbps (overhead = {overhead_rate_oc3:.4f} Mbps)")
    print(f"  OC-12/STM-4 useful rate = {r_oc12:.4f} Mbps")
    print(f"  Required line rate for 100 Mbps payload = {r_req:.4f} Mbps")
    print(f"  UNI VPI={vpi_uni}, NNI VPI={vpi_nni}, ratio={ratio_vpi}x, VCI={vci_max}")
    print(f"  SAR(1000 B): N={n_1000}, B_total={b_tot_1000} B, B_pad={b_pad_1000} B, eff={eff_1000:.2f}%")
    print(f"  SAR(49 B): N={n_49}, B_total={b_tot_49} B, B_pad={b_pad_49} B, eff={eff_49:.2f}%")
    print(f"  SAR(1500 B + 8 B AAL5): N={n_1508}, B_total={b_tot_1508} B, B_pad={b_pad_1508} B, eff={eff_1500_aal5:.2f}%")
    print(f"  Cell tx time @ 155.52 Mbps = {cell_tx_time_us:.4f} us")
    print(f"  Remaining useful rate after 20xE1 CBR = {remaining_for_vbr_abr:.4f} Mbps")


if __name__ == "__main__":
    main()
