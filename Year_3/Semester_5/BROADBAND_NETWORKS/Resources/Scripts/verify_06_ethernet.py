"""Verification of numerical calculations for Module 06 (1GbE & 10GbE)."""

import math


def computeMinFrameSize(rate_bps: float, distance_km: float, speed_km_s: float) -> tuple[float, float, float]:
    """Computes the RTT and minimum CSMA/CD frame size.

    Args:
        rate_bps: Transmission rate in bit/s.
        distance_km: Cable length in km.
        speed_km_s: Signal propagation speed in km/s.

    Returns:
        Tuple (rtt_us, min_bits, min_bytes).
    """
    t_prop_s = distance_km / speed_km_s
    t_rtt_s = 2.0 * t_prop_s
    min_bits = rate_bps * t_rtt_s
    min_bytes = min_bits / 8.0
    return t_rtt_s * 1e6, min_bits, min_bytes


def computeMaxCollisionDomain(rate_bps: float, min_bytes: int, speed_km_s: float) -> float:
    """Computes the maximum collision domain diameter for a given minimum frame size.

    Args:
        rate_bps: Transmission rate in bit/s.
        min_bytes: Minimum frame size in bytes.
        speed_km_s: Signal propagation speed in km/s.

    Returns:
        Maximum distance d_max in meters.
    """
    t_tx_s = (min_bytes * 8.0) / rate_bps
    d_max_km = (t_tx_s * speed_km_s) / 2.0
    return d_max_km * 1000.0


def computeFrameRates(
    rate_bps: float,
    frame_bytes: int,
    ext_bytes: int = 512,
    burst_k: int = 10,
    overhead_bytes: int = 20,
) -> dict[str, float]:
    """Computes frame rates (frames/s) for half-duplex 1GbE.

    Args:
        rate_bps: Nominal line rate in bit/s.
        frame_bytes: Frame size M in bytes.
        ext_bytes: Carrier extension duration E in byte-times.
        burst_k: Number of frames k per burst.
        overhead_bytes: Additional overhead H (Preamble + IFG) in bytes.

    Returns:
        Dictionary with ideal and with-overhead frame rates.
    """
    f_ideal = rate_bps / (8.0 * frame_bytes)
    f_ext = rate_bps / (8.0 * ext_bytes)
    t_burst = 8.0 * (ext_bytes + (burst_k - 1) * frame_bytes) / rate_bps
    f_burst = burst_k / t_burst

    f_ideal_oh = rate_bps / (8.0 * (frame_bytes + overhead_bytes))
    f_ext_oh = rate_bps / (8.0 * (ext_bytes + overhead_bytes))
    f_burst_oh = (burst_k * rate_bps) / (
        8.0 * (ext_bytes + (burst_k - 1) * frame_bytes + burst_k * overhead_bytes)
    )

    return {
        "f_ideal": f_ideal,
        "f_ext": f_ext,
        "t_burst_us": t_burst * 1e6,
        "f_burst": f_burst,
        "f_ideal_oh": f_ideal_oh,
        "f_ext_oh": f_ext_oh,
        "f_burst_oh": f_burst_oh,
    }


def computePayloadThroughput(rate_bps: float, payload_bytes: int, overhead_bytes: int) -> tuple[float, float]:
    """Computes useful throughput (in Mbps) and efficiency (%).

    Args:
        rate_bps: Nominal line rate in bit/s.
        payload_bytes: Useful payload per frame in bytes.
        overhead_bytes: Total overhead per frame in bytes.

    Returns:
        Tuple (throughput_mbps, efficiency_pct).
    """
    eff = payload_bytes / (payload_bytes + overhead_bytes)
    throughput_mbps = (rate_bps * eff) / 1e6
    return throughput_mbps, eff * 100.0


def main() -> None:
    """Runs all verification checks."""
    # --- 06.1: 1000Base-T PAM-5 & Byte-rate ---
    byte_rate_1g_mbs = 1e9 / 8.0 / 1e6
    assert math.isclose(byte_rate_1g_mbs, 125.0)
    print(f"06.1 1GbE byte rate: {byte_rate_1g_mbs:.2f} MB/s")

    # 4 pairs, dual duplex (250 Mbps per pair), 125 Mbaud * 2 bits/symbol (PAM-5 + Trellis) = 250 Mbps/pair
    pam5_total_mbps = 4 * 250.0
    assert math.isclose(pam5_total_mbps, 1000.0)
    print(f"06.1 1000Base-T total rate: {pam5_total_mbps:.1f} Mbps")

    # --- 06.2: CSMA/CD Minimum Frame Size ---
    # Classic exam example (v = 220,000 km/s, d = 1 km)
    rtt_220, bits_220, bytes_220 = computeMinFrameSize(1e9, 1.0, 220_000.0)
    print(f"06.2 Exam (220,000 km/s, 1 km): RTT = {rtt_220:.4f} us, N_min = {bits_220:.2f} bits = {bytes_220:.2f} B (ceil={math.ceil(bytes_220)} B)")

    # Lab 2 example (v = 200,000 km/s, d = 1 km)
    rtt_200, bits_200, bytes_200 = computeMinFrameSize(1e9, 1.0, 200_000.0)
    assert math.isclose(rtt_200, 10.0)
    assert math.isclose(bits_200, 10000.0)
    assert math.isclose(bytes_200, 1250.0)
    print(f"06.2 Lab 2 (200,000 km/s, 1 km): RTT = {rtt_200:.2f} us, N_min = {bits_200:.0f} bits = {bytes_200:.0f} B")

    # Collision domain diameter with 64 B at 1 Gbps (v = 200,000 km/s)
    d_max_64 = computeMaxCollisionDomain(1e9, 64, 200_000.0)
    print(f"06.2 Max collision domain (1Gbps, 64B, 200,000 km/s): {d_max_64:.1f} m")

    # Collision domain diameter with 512 B at 1 Gbps (v = 200,000 km/s)
    d_max_512 = computeMaxCollisionDomain(1e9, 512, 200_000.0)
    print(f"06.2 Max collision domain (1Gbps, 512B, 200,000 km/s): {d_max_512:.1f} m")

    # --- 06.3: Layer 2 Changes (Carrier Extension & Frame Bursting) ---
    # 64B with carrier extension (512B slot time) -> 64/512 = 12.5% (or with H=20B: 64/(512+20)=12.03%)
    tp_ce_64, eff_ce_64 = computePayloadThroughput(1e9, 64, 512 - 64)
    tp_ce_64_oh, eff_ce_64_oh = computePayloadThroughput(1e9, 64, 512 - 64 + 20)
    print(f"06.3 Carrier Ext 64B: ideal={tp_ce_64:.2f} Mbps ({eff_ce_64:.2f}%), with 20B OH={tp_ce_64_oh:.2f} Mbps ({eff_ce_64_oh:.2f}%)")

    # --- 06.5: Ethernet Framing, Overhead & Throughput ---
    # 1) Exam 2025_02_05 Q4: 512 B Ethernet packet (includes 14B hdr + 4B FCS), plus 8B preamble + 12B IFG
    # Interpretation A (512B includes 14+4 = 18B, so payload = 494 B, wire = 512 + 20 = 532 B):
    tp_ex_a, eff_ex_a = computePayloadThroughput(1e9, 512 - 18, 18 + 20)
    # Interpretation B (512B is pure payload, so wire = 512 + 38 = 550 B):
    tp_ex_b, eff_ex_b = computePayloadThroughput(1e9, 512, 38)
    print(f"06.5 Exam 2025 Q4 (A: 512B includes Hdr+FCS): {tp_ex_a:.2f} Mbps ({eff_ex_a:.2f}%)")
    print(f"06.5 Exam 2025 Q4 (B: 512B pure payload):     {tp_ex_b:.2f} Mbps ({eff_ex_b:.2f}%)")

    # 2) Exam 2025_02_05 Q2.2: half-duplex 1GbE, 1024 B packets -> frame rate (pkts/s)
    # Without overhead: 10^9 / (8 * 1024) = 122,070.31 pkts/s
    # With Preamble+IFG (20B): 10^9 / (8 * 1044) = 119,731.80 pkts/s
    fr_1024 = computeFrameRates(1e9, 1024)
    print(f"06.5 Exam 2025 Q2.2 (1024B): ideal={fr_1024['f_ideal']:.2f} pps, with 20B OH={fr_1024['f_ideal_oh']:.2f} pps")

    # 3) Lab 2 Ex 5: 64B frames, k=10, E=512, H=20
    fr_64 = computeFrameRates(1e9, 64, ext_bytes=512, burst_k=10, overhead_bytes=20)
    print(
        f"06.5 Lab 2 Ex 5 (64B): F_ideal={fr_64['f_ideal']:.2f}, F_ext={fr_64['f_ext']:.2f}, "
        f"T_burst={fr_64['t_burst_us']:.4f} us, F_burst={fr_64['f_burst']:.2f}"
    )
    print(
        f"06.5 Lab 2 Ex 5 (64B + 20B OH): F_ideal_OH={fr_64['f_ideal_oh']:.2f}, "
        f"F_ext_OH={fr_64['f_ext_oh']:.2f}, F_burst_OH={fr_64['f_burst_oh']:.2f}"
    )

    # 4) ex06 Ex 1: 1518B max Ethernet frame (1500B L3 packet / 1518B L2 frame + 20B Preamble/IFG)
    # L2 throughput: 1518 / (1518 + 20) * 1000 Mbps
    # L3 throughput: 1500 / (1518 + 20) * 1000 Mbps
    tp_l2_1518, eff_l2_1518 = computePayloadThroughput(1e9, 1518, 20)
    tp_l3_1500, eff_l3_1500 = computePayloadThroughput(1e9, 1500, 38)
    print(f"06.5 ex06 Ex1 (1518B): L2={tp_l2_1518:.2f} Mbps ({eff_l2_1518:.2f}%), L3={tp_l3_1500:.2f} Mbps ({eff_l3_1500:.2f}%)")

    # 5) ex07: Jumbo frame 9000B (includes 14B Eth Hdr, 4B FCS, 20B IP, 20B TCP, 12B TCP Opt) + 8B Preamble + 12B IFG
    # Payload = 9000 - (14 + 4 + 20 + 20 + 12) = 8930 B; Total wire = 9000 + 8 + 12 = 9020 B
    jumbo_payload = 9000 - (14 + 4 + 20 + 20 + 12)
    tp_jumbo_mbps, eff_jumbo = computePayloadThroughput(1e9, jumbo_payload, 9020 - jumbo_payload)
    tp_jumbo_mbs = tp_jumbo_mbps / 8.0
    print(f"06.5 ex07 Jumbo (9000B): payload={jumbo_payload} B, TP={tp_jumbo_mbps:.2f} Mbps = {tp_jumbo_mbs:.2f} MB/s ({eff_jumbo:.2f}%)")

    # 6) Switch saturation: 64B and 1518B (+20B OH)
    pps_64 = 1e9 / (8.0 * (64 + 20))
    pps_1518 = 1e9 / (8.0 * (1518 + 20))
    print(f"06.5 Switch pps: 64B={pps_64:.0f} pps, 1518B={pps_1518:.0f} pps")

    # --- 06.6: 10GbE LAN PHY vs WAN PHY ---
    # LAN PHY: 10 Gbps MAC * (66/64) = 10.3125 Gbps line rate
    lan_phy_line = 10.0 * (66.0 / 64.0)
    assert math.isclose(lan_phy_line, 10.3125)
    print(f"06.6 10GbE LAN PHY line rate: {lan_phy_line:.4f} Gbps")


if __name__ == "__main__":
    main()
