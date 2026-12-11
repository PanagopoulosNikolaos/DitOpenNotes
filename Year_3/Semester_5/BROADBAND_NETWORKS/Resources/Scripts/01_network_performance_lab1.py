"""Verification of Module 01 calculations and transfer time curve plotting (Lab 1).

This script implements vectorized calculations using NumPy, generates the
transfer time vs. transmission rate plot with Matplotlib, and verifies all
numerical results from the notes using assertions.
"""

from pathlib import Path
import numpy as np
import matplotlib.pyplot as plt


def computeTransferTime(
    data_bytes: float | np.ndarray,
    rate_bps: float | np.ndarray,
    efficiency: float = 1.0,
) -> float | np.ndarray:
    """Computes data transfer time in seconds.

    Args:
        data_bytes: File size in bytes (decimal SI units).
        rate_bps: Nominal link rate in bit/s.
        efficiency: Link efficiency factor eta in the interval (0, 1].

    Returns:
        Transfer time in seconds.
    """
    if np.any(np.asarray(rate_bps) <= 0):
        raise ValueError("Transmission rate must be strictly positive.")
    if not (0.0 < efficiency <= 1.0):
        raise ValueError("Efficiency eta must be in (0, 1].")

    data_bits = np.asarray(data_bytes, dtype=float) * 8.0
    effective_rate = np.asarray(rate_bps, dtype=float) * efficiency
    return data_bits / effective_rate


def computeBdp(
    rate_bps: float | np.ndarray,
    rtt_sec: float | np.ndarray,
) -> tuple[float | np.ndarray, float | np.ndarray, float | np.ndarray]:
    """Computes the Bandwidth-Delay Product (BDP).

    Args:
        rate_bps: Nominal link rate in bit/s.
        rtt_sec: Round-Trip Time (RTT) in seconds.

    Returns:
        Tuple (bdp_bits, bdp_bytes, bdp_mb) where 1 MB = 10^6 bytes.
    """
    bdp_bits = np.asarray(rate_bps, dtype=float) * np.asarray(rtt_sec, dtype=float)
    bdp_bytes = bdp_bits / 8.0
    bdp_mb = bdp_bytes / 1e6
    return bdp_bits, bdp_bytes, bdp_mb


def computeTcpMaxThroughput(
    rwnd_bytes: float,
    rtt_sec: float | np.ndarray,
    link_rate_bps: float,
) -> float | np.ndarray:
    """Computes maximum TCP throughput considering the RWND window.

    Args:
        rwnd_bytes: TCP Receive Window (RWND) size in bytes.
        rtt_sec: Round-Trip Time (RTT) in seconds.
        link_rate_bps: Nominal link rate in bit/s.

    Returns:
        Maximum achievable throughput in bit/s.
    """
    rwnd_limit_bps = (rwnd_bytes * 8.0) / np.asarray(rtt_sec, dtype=float)
    return np.minimum(link_rate_bps, rwnd_limit_bps)


def verifyModule01Calculations() -> None:
    """Verifies the numerical examples and exercises of Module 01."""
    # --- 01.1 Core Performance Metrics ---
    # Exercise 01.1.1: Goodput from a TCP segment
    payload_bytes = 1460
    headers_bytes = 20 + 20 + 14 + 4  # IP + TCP + Ethernet header + FCS
    total_frame_bytes = payload_bytes + headers_bytes
    assert total_frame_bytes == 1518
    # At 100 Mbps throughput (at Ethernet frame level excluding IFG/Preamble)
    goodput_ratio = payload_bytes / total_frame_bytes
    goodput_mbps = 100.0 * goodput_ratio
    assert np.isclose(goodput_mbps, 96.179183, atol=1e-4)

    # Exercise 01.1.2: 4 components of Latency
    d_m = 400e3  # 400 km
    v_mps = 2e8  # 2 * 10^8 m/s in optical fiber
    t_prop = d_m / v_mps  # 2 ms
    packet_bits = 1500 * 8  # 12000 bits
    r_bps = 100e6  # 100 Mbps
    t_trans = packet_bits / r_bps  # 0.12 ms
    t_queue = 0.5e-3  # 0.5 ms
    t_proc = 0.08e-3  # 0.08 ms
    t_total = t_prop + t_trans + t_queue + t_proc
    assert np.isclose(t_total * 1e3, 2.70, atol=1e-6)
    rtt_ms = 2.0 * t_total * 1e3
    assert np.isclose(rtt_ms, 5.40, atol=1e-6)

    # Exercise 01.1.3: Impact of retransmissions on Goodput
    # Nominal bandwidth 50 Mbps, throughput 42 Mbps, 5% loss, 1460B/1500B
    useful_frac = (1460 / 1500) * (1.0 - 0.05)
    goodput_ex3 = 42.0 * useful_frac
    assert np.isclose(goodput_ex3, 38.836, atol=1e-3)

    # --- 01.2 Data & Rate Unit Conversions ---
    # Exercise 01.2.1: 1 Gbps -> MB/s (decimal)
    assert 1e9 / 8.0 / 1e6 == 125.0
    # Exercise 01.2.2: 2.5 GiB in bits and comparison with 2.5 GB
    gib_bits = 2.5 * (1024**3) * 8
    gb_bits = 2.5 * (1000**3) * 8
    assert gib_bits == 21_474_836_480
    assert gb_bits == 20_000_000_000
    assert np.isclose((gib_bits - gb_bits) / gb_bits * 100.0, 7.3741824, atol=1e-5)

    # Exercise 01.2.3: MB/s vs Mbps pitfall
    # Rate 80 MB/s (decimal) in Mbps and Gbps
    rate_mbps = 80.0 * 8.0
    assert rate_mbps == 640.0
    assert rate_mbps / 1000.0 == 0.64

    # Exercise 01.2.4: Binary KB/s (KiB/s) vs decimal Mbps
    # Application reports 12500 KB/s (with 1 KB = 1024 B)
    rate_bps_bin = 12500 * 1024 * 8
    assert rate_bps_bin == 102_400_000  # 102.4 Mbps

    # Exercise 01.2.5: Composite conversion with decimal/binary units
    # 512 GiB disk over a 10 Gbps link (with eta=0.85)
    size_bytes_512gib = 512 * (1024**3)
    t_512gib = computeTransferTime(size_bytes_512gib, 10e9, 0.85)
    assert np.isclose(t_512gib, 517.4209, atol=1e-3)

    # --- 01.3 Transfer Time & Link Efficiency (Lab 1 Part A) ---
    rates_mbps = np.array([24, 100, 500, 1000], dtype=float)
    sizes_mb = np.array([100, 1000, 10_000], dtype=float)  # 100 MB, 1 GB, 10 GB
    # Grid (3, 4) via broadcasting
    t_ideal = computeTransferTime(sizes_mb[:, None] * 1e6, rates_mbps[None, :] * 1e6, 1.0)
    t_real = computeTransferTime(sizes_mb[:, None] * 1e6, rates_mbps[None, :] * 1e6, 0.90)
    slowdown_pct = (t_real - t_ideal) / t_ideal * 100.0
    assert np.allclose(slowdown_pct, (1.0 / 0.90 - 1.0) * 100.0)
    assert np.isclose(t_ideal[1, 3], 8.0)       # 1 GB @ 1000 Mbps = 8 s
    assert np.isclose(t_real[1, 3], 8.888889, atol=1e-5)
    assert np.isclose(t_ideal[0, 0], 33.333333, atol=1e-5)  # 100 MB @ 24 Mbps
    assert np.isclose(t_real[0, 0], 37.037037, atol=1e-5)
    assert np.isclose(t_ideal[2, 2], 160.0)     # 10 GB @ 500 Mbps = 160 s
    assert np.isclose(t_real[2, 2], 177.777778, atol=1e-5)

    # Exercise 01.3.4: Inverse efficiency calculation
    # Transferring 4.5 GB in 50 s over a 1 Gbps link
    r_eff_measured = (4.5e9 * 8.0) / 50.0
    eta_measured = r_eff_measured / 1e9
    assert np.isclose(eta_measured, 0.72)

    # --- 01.4 BDP & TCP Windowing (Lab 1 Part B) ---
    rtts_ms = np.array([5, 20, 50, 100], dtype=float)
    bdp_bits, bdp_bytes, bdp_mb = computeBdp(500e6, rtts_ms * 1e-3)
    assert np.allclose(bdp_mb, [0.3125, 1.25, 3.125, 6.25])
    assert np.allclose(bdp_bits, [2.5e6, 10e6, 25e6, 50e6])
    assert np.allclose(bdp_bytes, [312_500, 1_250_000, 3_125_000, 6_250_000])

    # RWND limit = 1 MB = 10^6 bytes at 500 Mbps
    max_rates = computeTcpMaxThroughput(1e6, rtts_ms * 1e-3, 500e6)
    assert np.allclose(max_rates / 1e6, [500.0, 400.0, 160.0, 80.0])
    # Critical RTT: RWND / R = 8e6 bits / 500e6 bps = 16 ms
    rtt_crit_ms = (1e6 * 8.0) / 500e6 * 1e3
    assert np.isclose(rtt_crit_ms, 16.0)

    print("All Module 01 assertions passed successfully.")


def generateLab1Plot(output_path: Path) -> None:
    """Generates and saves the Lab 1 plot (Part C).

    Args:
        output_path: Output file path for the PNG image.
    """
    rates_mbps = np.linspace(10.0, 1000.0, 500)
    rates_bps = rates_mbps * 1e6
    file_size_bytes = 1e9  # 1 GB (decimal, Lab 1)

    t_ideal = computeTransferTime(file_size_bytes, rates_bps, efficiency=1.0)
    t_real = computeTransferTime(file_size_bytes, rates_bps, efficiency=0.90)

    plt.figure(figsize=(8.5, 5.0), dpi=150)
    plt.plot(rates_mbps, t_ideal, label=r"Ideal time ($\eta = 1.00$)", linewidth=2.0)
    plt.plot(
        rates_mbps,
        t_real,
        label=r"Actual time ($\eta = 0.90$)",
        linewidth=2.0,
        linestyle="--",
    )
    plt.xlabel("Nominal Transmission Rate (Mbps)")
    plt.ylabel("Transfer Time (s)")
    plt.title("Transfer Time of a 1 GB File vs. Link Rate")
    plt.grid(True, linestyle=":", alpha=0.7)
    plt.legend()
    plt.tight_layout()
    plt.savefig(output_path)
    plt.close()
    print(f"Plot saved to: {output_path}")


if __name__ == "__main__":
    verifyModule01Calculations()
    script_dir = Path(__file__).resolve().parent
    generateLab1Plot(script_dir / "01_transfer_time_vs_rate.png")
