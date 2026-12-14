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
gpon_downstream_mbps: float = 2_488.0 # GPON downstream line rate per OLT PON port (2.488 Gbps, ITU-T G.984)
gpon_upstream_mbps: float = 1_244.0 # GPON upstream line rate per OLT PON port (1.244 Gbps)
max_pon_utilization: float = 0.80 # ASSUMPTION design ceiling on peak load / port capacity, 80% for QoS headroom
pon_ports_per_line_card: int = 16 # ASSUMPTION 16-port GPON OLT line card, used only for OLT card count

# ========== FTTH Optical Power Budget Values (Demand 2.2) ==========
fiber_distance_km: float = 20.0 # ASSUMPTION design reach per PON link, typical GPON max ~20 km
fiber_attenuation_db_per_km: float = 0.35 # 0.35 dB/km at 1310 nm (upstream, worst-case)
splitter_loss_db_by_split: dict[int, float] = {32: 17.0, 64: 20.5} # Insertion loss per passive splitter, 1:32 / 1:64
num_connectors: int = 2 # OLT and ONU connector pair per link
connector_loss_db: float = 0.5 # 0.5 dB per mated connector pair
num_splices: int = 4 # Splices along feeder + drop fiber
splice_loss_db: float = 0.1 # 0.1 dB per fusion splice
safety_margin_db: float = 3.0 # Design margin for aging, repairs, temperature
class_b_plus_budget_db: float = 28.0 # GPON Class B+ optical power budget
class_c_plus_budget_db: float = 32.0 # GPON Class C+ optical power budget

# Demands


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
    c: np.ndarray = np.atleast_1d(concurrency)  # Ensure concurrency is an array
    peak_demand_mbps: pd.DataFrame = pd.DataFrame({
        "concurrency": c,
        "active_users": households * c, # N_active = N * C
        "peak_demand_mbps": households * c * target_rate, # D_peak = N_active * R_user = N * C * R_user
        "peak_demand_gbps": households * c * target_rate / 1000, # D_peak (Gbps) = D_peak (Mbps) / 1000
        "traffic_density_gbps_per_km2": households * c * target_rate / 1000 / area # Traffic density (Gbps/km^2) = D_peak (Gbps) / A
    })
    return peak_demand_mbps

# Demand 2: FTTH PON/OLT Dimensioning & Optical Power Budget

# Demand 2.1: FTTH PON/OLT Dimensioning
def calcFtthDimensioning(households: int, target_rate: float, concurrency: float | list[float],
                         split_ratios: list[int] = split_ratios,
                         pon_capacity_mbps: float = gpon_downstream_mbps) -> pd.DataFrame:
    """
    Dimension FTTH OLT PON ports and check per-port capacity for each split ratio.

    Parameters:
        households (int): Number of potential subscribers (households).
        target_rate (float): Minimum throughput required per active user in Mbps.
        concurrency (float | list[float]): Fraction of active users at peak (scalar or array).
        split_ratios (list[int]): ONUs sharing one OLT PON port (1:S).
        pon_capacity_mbps (float): Downstream line rate per PON port in Mbps.

    Returns: Dataframe with (split_ratio, pon_ports, line_cards, concurrency,
        active_per_pon, peak_load_mbps, peak_load_gbps, utilization,
        within_design_limit, max_concurrency).
    """
    c = np.atleast_1d(concurrency)
    rows = []
    for split in split_ratios:
        
        pon_ports = math.ceil(households / split) # Number of OLT PON ports required to serve all households at the given split ratio
        line_cards = math.ceil(pon_ports / pon_ports_per_line_card) # Number of OLT line cards required to support the calculated PON ports
        for cc in c:
            
            peak_load_mbps = split * cc * target_rate # D_pon = S * c * R_user, peak load offered to one PON port
            rows.append({
                "split_ratio": f"1:{split}", # PON split ratio (ONUs per OLT PON port)
                "pon_ports": pon_ports, # P_ports = ceil(N / S)
                "line_cards": line_cards, # L_cards = ceil(P_ports / ports_per_card)
                "concurrency": cc, # c, fraction of active users at peak
                "active_per_pon": split * cc, # N_active,pon = S * c
                "peak_load_mbps": peak_load_mbps, # D_pon (Mbps) = S * c * R_user
                "peak_load_gbps": peak_load_mbps / 1000, # D_pon (Gbps) = D_pon (Mbps) / 1000
                "utilization": peak_load_mbps / pon_capacity_mbps, # U = D_pon / C_port
                "within_design_limit": (peak_load_mbps / pon_capacity_mbps) <= max_pon_utilization, # U <= U_max (80%)
                "max_concurrency": pon_capacity_mbps / (split * target_rate), # c_max = C_port / (S * R_user)
            })
    return pd.DataFrame(rows)


# Demand 2.2: Optical Power Budget
def calcOpticalBudget(split_ratios: list[int] = split_ratios, fiber_distance_km: float = fiber_distance_km, fiber_attenuation_db_per_km: float = fiber_attenuation_db_per_km,
    num_connectors: int = num_connectors, connector_loss_db: float = connector_loss_db, num_splices: int = num_splices, splice_loss_db: float = splice_loss_db,
    safety_margin_db: float = safety_margin_db) -> pd.DataFrame:
    """
    Calculate the FTTH optical power budget for each PON split ratio.

    Parameters:
        split_ratios (list[int]): ONUs sharing one OLT PON port (1:S).
        fiber_distance_km (float): Fiber length per PON link in km.
        fiber_attenuation_db_per_km (float): Fiber attenuation in dB/km.
        num_connectors (int): Number of mated connectors per link.
        connector_loss_db (float): Loss per connector in dB.
        num_splices (int): Number of fusion splices per link.
        splice_loss_db (float): Loss per splice in dB.
        safety_margin_db (float): Design margin in dB.

    Returns: Dataframe with (split_ratio, fiber_loss_db, splitter_loss_db,
        connector_loss_db, splice_loss_db, safety_margin_db, total_loss_db,
        margin_class_b_plus_db, margin_class_c_plus_db,
        passes_class_b_plus, passes_class_c_plus).
    """
    rows = []
    for split in split_ratios:
        
        fiber_loss_db = fiber_attenuation_db_per_km * fiber_distance_km # L_fiber = alpha * d
        splitter_loss_db = splitter_loss_db_by_split[split] # L_splitter, passive splitter insertion loss
        connector_loss_db_total = num_connectors * connector_loss_db # L_conn = n_c * L_c
        splice_loss_db_total = num_splices * splice_loss_db # L_splice = n_s * L_s
        total_loss_db = (fiber_loss_db + splitter_loss_db + connector_loss_db_total
                         + splice_loss_db_total + safety_margin_db) # L_total = L_fiber + L_splitter + L_conn + L_splice + M
        margin_class_b_plus_db = class_b_plus_budget_db - total_loss_db # Margin (B+) = 28 dB - L_total
        margin_class_c_plus_db = class_c_plus_budget_db - total_loss_db # Margin (C+) = 32 dB - L_total
        rows.append({
            "split_ratio": f"1:{split}", # PON split ratio (ONUs per OLT PON port)
            "fiber_loss_db": fiber_loss_db, # Fiber attenuation loss (dB)
            "splitter_loss_db": splitter_loss_db, # Splitter insertion loss (dB)
            "connector_loss_db": connector_loss_db_total, # Total connector loss (dB)
            "splice_loss_db": splice_loss_db_total, # Total splice loss (dB)
            "safety_margin_db": safety_margin_db, # Design safety margin (dB)
            "total_loss_db": total_loss_db, # Sum of all link losses (dB)
            "margin_class_b_plus_db": margin_class_b_plus_db, # Link margin against Class B+ (dB)
            "margin_class_c_plus_db": margin_class_c_plus_db, # Link margin against Class C+ (dB)
            "passes_class_b_plus": margin_class_b_plus_db >= 0, # Pass if margin >= 0 dB
            "passes_class_c_plus": margin_class_c_plus_db >= 0, # Pass if margin >= 0 dB
        })
    return pd.DataFrame(rows)