# Imports
import numpy as np
import pandas as pd
import math



# Values

# ========== Area + Traffic Values ==========
area: float = 25.0 # A = 25km^2 (5km * 5km)
households: int = 3000 # N = 3000 potential subscribers (3K / 25 = 120 households per km^2)
target_rate: float = 100.0 # R_user = 100 Mbps, Minimum throughput required per active user
concurrency_baseline: float = 0.20 # C = 20% Fraction of active users pulling 100 Mbps simultaneously at peak
concurrency_sensitivity: list[float] = [round(i * 0.01, 2) for i in range(10, 40+1)]

# ========== FTTH Values ==========
split_ratios: list[int] = [32, 64] # 1:32 and 1:64, households (ONUs) sharing one OLT PON port via a passive splitter
olt_port_cost: float = 700.0 # €/port, active head-end OLT PON port cost
onu_cost: float = 70.0 # €/ONU, Optical Network Unit (customer fiber modem), 1 per household
fiber_deployment_cost_per_household: float = 800.0 # ASSUMPTION 800€/household, passive/fiber deployment

# ========== 5G FWA Values ==========
channel_bandwidth: float = 100.0 # B = 100 MHz, spectrum allocated per cell/sector (typical n78 mid-band 3.5 GHz carrier)
efficiency_factor: float = 0.75 # η = 0.75, implementation/overhead efficiency vs theoretical Shannon limit
sinr_scenarios: list[float] = [5.0, 10.0, 15.0] # SINR_dB scenarios: 5 dB poor (cell-edge), 10 dB medium (typical), 15 dB good (near-site/LoS)
cell_radius_scenarios: list[float] = [0.5, 1.0, 1.5] # R in km, coverage radius per cell/site (0.5, 1.0, 1.5 km)
site_cost: float = 85_000.0 # 85.000€/site, 5G gNodeB, antennas, mast/civil works and backhaul
cpe_cost: float = 180.0 # 180€/CPE, 5G FWA router/outdoor unit, 1 per household

# ========== FTTh PON/OLT Dimensioning Values ==========
gpon_downstream_mbps: float = 2_488.0 # GPON downstream | GPON (ITU-T G.984)
gpon_upstream_mbps: float = 1_244.0 # GPON upstream | GPON (ITU-T G.984)
xgs_downstream_mbps: float = 8_500.0 # XGS-PON downstream | XGS-PON (ITU-T G.9807.1) 10Gbps 8.5 suable


# Demand 1: Peak Traffic Demand & Sensitivity 10 <-> 40% Concurrency
def calcPeakDemand(households: int, target_rate: float, concurrency: float, area: float = 25.0) -> pd.DataFrame:
    """
    Calculate the peak demand in Mbps based on the number of households,
        target rate per user, and concurrency factor.

    Parameters:
        households (int): Number of potential subscribers (households).
        target_rate (float): Minimum throughput required per active user in Mbps.
        concurrency (float): Fraction of active users pulling the target rate simultaneously at peak.

    Returns: Dataframe with (active_users,
        peak_demand_mbps,
        peak_demand_gbps,
        traffic_density_gbps_per_km2)
    """
    c: np.array = np.atleast_1d(concurrency)  # Ensure concurrency is an array 
    peak_demand_mbps: pd.DataFrame = pd.DataFrame({
        "active_users": [households * c], # N_active = N * C
        "peak_demand_mbps": [households * c * target_rate], # D_peak = N_active * R_user = N * C * R_user
        "peak_demand_gbps": [households * c * target_rate / 1000], # D_peak (Gbps) = D_peak (Mbps) / 1000
        "traffic_density_gbps_per_km2": [households * c * target_rate / 1000 / area] # Traffic density (Gbps/km^2) = D_peak (Gbps) / A
    })
    return peak_demand_mbps

# Demand 2: FTTH PON/OLT Dimensioning & Optical Power Budget

# Demand 2.1: FTTH PON/OLT Dimensioning
def calcFtthDimensioning(households: int, split_ratios: list[int], target_rate: float, concurrency: float, gpon_downstream_mbps: float) -> pd.DataFrame:

    c: np.array = np.atleast_1d(concurrency)
    rows: list[Unknown] = [] 
    for s in split_ratios:
        ports = math.ceil(households / s)
        for cc in c:
            load = s * cc * target_rate
            rows.append({
                "split_ratio": f"1:{s}", "olts_ports": ports,
                "concurrency": cc, "peak_load_mbps": load,
                "utilization": load / gpon_downstream_mbps,
                "max_concurrency": gpon_downstream_mbps / (s * target_rate),
            })
    return pd.DataFrame(rows)


# Demand 2.2: Optical Power Budget
def calcOpticalBudget():
    pass