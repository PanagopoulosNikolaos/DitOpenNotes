"""
Verification of Module 10 calculations: 5G FWA & Techno-Economic Comparison (Project 2).
Run: conda run -n py14 python Year_3/Semester_5/BROADBAND_NETWORKS/Resources/Scripts/verify_10_5g_fwa.py
"""

import math
from pathlib import Path
import numpy as np
import matplotlib.pyplot as plt


def sinrDbToLinear(sinr_db: float) -> float:
    """Converts SINR from dB to a linear scale."""
    return 10.0 ** (sinr_db / 10.0)


def shannonCellCapacityMbps(
    bandwidth_mhz: float, eta: float, sinr_db: float
) -> float:
    """Computes cell capacity (Mbps) based on the approximate Shannon model."""
    gamma_lin = sinrDbToLinear(sinr_db)
    return eta * bandwidth_mhz * math.log2(1.0 + gamma_lin)


def capacityDrivenCells(demand_mbps: float, cell_capacity_mbps: float) -> int:
    """Minimum number of cells based on peak demand (capacity-driven)."""
    return math.ceil(demand_mbps / cell_capacity_mbps)


def coverageDrivenCells(area_km2: float, radius_km: float) -> int:
    """Geometric lower bound on cells based on coverage (coverage-driven)."""
    return math.ceil(area_km2 / (math.pi * (radius_km ** 2)))


def requiredSites(num_cells: int, sectors_per_site: int) -> int:
    """Converts the number of cells/sectors to the number of physical base stations (sites)."""
    return math.ceil(num_cells / sectors_per_site)


def ftthCostIndicator(
    num_ports: int,
    num_onu: int,
    passive_civil_cost: float = 0.0,
    port_cost: float = 700.0,
    onu_cost: float = 70.0,
) -> float:
    """Computes the CAPEX indicator for FTTH."""
    return port_cost * num_ports + onu_cost * num_onu + passive_civil_cost


def fwaCostIndicator(
    num_sites: int,
    num_cpe: int,
    site_cost: float = 85000.0,
    cpe_cost: float = 180.0,
) -> float:
    """Computes the CAPEX indicator for 5G FWA."""
    return site_cost * num_sites + cpe_cost * num_cpe


def main() -> None:
    """Runs all verification checks and generates the comparison plot."""
    # 10.1 Radio Channel, SINR & Shannon Capacity
    B_mhz = 100.0
    eta = 0.75
    sinr_list = [5.0, 10.0, 15.0]

    print("=== 10.1 Shannon Cell Capacity (B=100 MHz, eta=0.75) ===")
    caps = {}
    for s in sinr_list:
        g = sinrDbToLinear(s)
        c = shannonCellCapacityMbps(B_mhz, eta, s)
        caps[s] = c
        print(f"SINR = {s:4.1f} dB -> gamma = {g:7.4f} -> C_cell = {c:7.3f} Mbps")

    assert math.isclose(caps[5.0], 154.304, abs_tol=0.1)
    assert math.isclose(caps[10.0], 259.457, abs_tol=0.1)
    assert math.isclose(caps[15.0], 377.081, abs_tol=0.1)

    # Physical channel check (Lecture 09): p=0.1 W, g=1e-8, I=8e-11 W, N=2e-11 W
    p_tx = 0.1
    g_ch = 1e-8
    I_w = 8e-11
    N_w = 2e-11
    sinr_l9 = (p_tx * g_ch) / (I_w + N_w)
    assert math.isclose(sinr_l9, 10.0, rel_tol=1e-9)
    rate_l9 = 1e6 * math.log2(1.0 + sinr_l9)
    print(f"Lecture 09 check: SINR = {sinr_l9:.2f} (10 dB), R = {rate_l9/1e6:.4f} Mbps")
    assert math.isclose(rate_l9 / 1e6, 3.4594, abs_tol=1e-3)

    # 10.2 Capacity-Driven vs Coverage-Driven Dimensioning
    n_sub = 3000
    r_target_mbps = 100.0
    area_km2 = 25.0
    concurrencies = [0.10, 0.20, 0.30, 0.40]
    radii = [0.5, 1.0, 1.5]

    print("\n=== 10.2 Coverage-Driven Cells (A=25 km^2) ===")
    for r in radii:
        n_cov = coverageDrivenCells(area_km2, r)
        print(f"r = {r:.1f} km -> pi*r^2 = {math.pi*r**2:.4f} km^2 -> N_cov = {n_cov}")

    assert coverageDrivenCells(25.0, 0.5) == 32
    assert coverageDrivenCells(25.0, 1.0) == 8
    assert coverageDrivenCells(25.0, 1.5) == 4

    print("\n=== 10.2 Capacity-Driven Cells & Sites (3 sectors/site) ===")
    for p_conc in concurrencies:
        d_peak_mbps = n_sub * p_conc * r_target_mbps
        row = []
        for s in sinr_list:
            n_cap = capacityDrivenCells(d_peak_mbps, caps[s])
            n_sites = requiredSites(n_cap, 3)
            row.append(f"{s:.0f}dB: {n_cap} cells ({n_sites} sites)")
        print(f"p = {int(p_conc*100):2d}% (D_peak = {d_peak_mbps/1000:5.1f} Gbps): " + " | ".join(row))

    # Baseline check p=20% (D_peak = 60 Gbps)
    d_base = 60000.0
    assert capacityDrivenCells(d_base, caps[5.0]) == 389
    assert capacityDrivenCells(d_base, caps[10.0]) == 232
    assert capacityDrivenCells(d_base, caps[15.0]) == 160
    assert requiredSites(389, 3) == 130
    assert requiredSites(232, 3) == 78
    assert requiredSites(160, 3) == 54

    # 10.3 Techno-Economic Cost Indicator
    print("\n=== 10.3 Techno-Economic Cost Indicators ===")
    n_ports_32 = math.ceil(n_sub / 32)
    n_ports_64 = math.ceil(n_sub / 64)
    c_ftth_32_active = ftthCostIndicator(n_ports_32, n_sub, 0.0)
    c_ftth_64_active = ftthCostIndicator(n_ports_64, n_sub, 0.0)
    print(f"FTTH 1:32 active only ({n_ports_32} ports): {c_ftth_32_active:,.0f} EUR")
    print(f"FTTH 1:64 active only ({n_ports_64} ports): {c_ftth_64_active:,.0f} EUR")
    assert c_ftth_32_active == 275800.0
    assert c_ftth_64_active == 242900.0

    for s in sinr_list:
        n_cap = capacityDrivenCells(d_base, caps[s])
        n_sites = requiredSites(n_cap, 3)
        c_fwa = fwaCostIndicator(n_sites, n_sub)
        print(f"5G FWA (SINR={s:.0f} dB, {n_sites} sites, 3000 CPE): {c_fwa:,.0f} EUR")

    assert fwaCostIndicator(78, 3000) == 7170000.0
    assert fwaCostIndicator(54, 3000) == 5130000.0
    assert fwaCostIndicator(130, 3000) == 11590000.0

    # Generate plot with NumPy & Matplotlib
    p_grid = np.linspace(0.05, 0.45, 50)
    d_grid_mbps = n_sub * p_grid * r_target_mbps

    fig, ax = plt.subplots(figsize=(8.5, 5.0))
    for s in sinr_list:
        c_val = shannonCellCapacityMbps(B_mhz, eta, s)
        n_cells_grid = np.ceil(d_grid_mbps / c_val)
        ax.plot(p_grid * 100.0, n_cells_grid, linewidth=2.0, label=f"Capacity-driven (SINR = {s:.0f} dB)")

    ax.axhline(32, color="gray", linestyle="--", linewidth=1.5, label="Coverage-driven (r = 0.5 km, 32 cells)")
    ax.axhline(8, color="black", linestyle=":", linewidth=1.5, label="Coverage-driven (r = 1.0 km, 8 cells)")

    ax.set_xlabel("User Concurrency p (%)")
    ax.set_ylabel("Required Number of Cells (N_cells)")
    ax.set_title("5G FWA: Capacity-Driven vs. Coverage-Driven Cells (3000 Households, 25 km^2)")
    ax.grid(True, linestyle="--", alpha=0.5)
    ax.legend(loc="upper left")
    fig.tight_layout()

    out_png = Path(__file__).resolve().parent / "10_5g_fwa_cells_vs_concurrency.png"
    fig.savefig(out_png, dpi=150)
    plt.close(fig)
    print(f"\nSaved plot to: {out_png}")
    print("All assertions passed!")


if __name__ == "__main__":
    main()
