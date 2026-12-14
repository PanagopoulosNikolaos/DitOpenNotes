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
sectors_per_site: int = 3 # 3 sectors per site

# ========== FTTh PON/OLT Dimensioning Values ==========
gpon_downstream_mbps: float = 2_488.0 # GPON downstream line rate per OLT PON port (2.488 Gbps, ITU-T G.984)
gpon_upstream_mbps: float = 1_244.0 # GPON upstream line rate per OLT PON port (1.244 Gbps)
max_pon_utilization: float = 0.80 # ASSUMPTION design ceiling on peak load / port capacity, 80% for QoS headroom
pon_ports_per_line_card: int = 16 # ASSUMPTION 16-port GPON OLT line card, used only for OLT card count

# ========== FTTH Optical Power Budget Values (Demand 2.2) ==========
fiber_distance_km: float = 8.0 # ASSUMPTION design reach per PON link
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
def calcFtthDimensioning(households: int, target_rate: float, concurrency: float | list[float],split_ratios: list[int] = split_ratios,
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


# Demand 3: 5G Capacity per Cell & Capacity-Driven Cell Count

# Demand 3.1: Capacity per Cell
def calcCellCapacity(sinr_db: float | list[float] = sinr_scenarios,bandwidth_mhz: float = channel_bandwidth,
                     efficiency: float = efficiency_factor) -> pd.DataFrame:
    """
    Calculate the Shannon-based capacity of one 5G cell (one sector, one carrier).

    Parameters:
        sinr_db (float | list[float]): SINR scenarios in dB.
        bandwidth_mhz (float): Spectrum per cell in MHz.
        efficiency (float): Implementation/overhead factor (eta).

    Returns: Dataframe with (sinr_db, sinr_linear, spectral_efficiency_bps_hz,
        cell_capacity_mbps, cell_capacity_gbps).
    """
    s: np.ndarray = np.atleast_1d(sinr_db).astype(float)
    sinr_linear = 10 ** (s / 10)  # gamma = 10^(SINR_dB / 10), never feed dB into log2
    spectral_eff = np.log2(1 + sinr_linear)  # log2(1 + gamma), bps/Hz
    cell_capacity_mbps = efficiency * bandwidth_mhz * spectral_eff  # C_cell = eta * B * log2(1 + gamma)
    return pd.DataFrame({
        "sinr_db": s,
        "sinr_linear": sinr_linear,
        "spectral_efficiency_bps_hz": spectral_eff, 
        "cell_capacity_mbps": cell_capacity_mbps, 
        "cell_capacity_gbps": cell_capacity_mbps / 1000,
    })


# Demand 3.2: Capacity-Driven Cell Count
def calcCellsFromCapacity(households: int, target_rate: float,concurrency: float | list[float],sinr_db: float | list[float] = sinr_scenarios,
                          bandwidth_mhz: float = channel_bandwidth,efficiency: float = efficiency_factor,
                          sectors_per_site: int = sectors_per_site) -> pd.DataFrame:
    """
    Calculate the number of cells (and sites) needed to carry the peak demand.

    Parameters:
        households (int): Number of potential subscribers (households).
        target_rate (float): Throughput per active user in Mbps.
        concurrency (float | list[float]): Fraction of active users at peak.
        sinr_db (float | list[float]): SINR scenarios in dB.
        bandwidth_mhz (float): Spectrum per cell in MHz.
        efficiency (float): Implementation/overhead factor (eta).
        sectors_per_site (int): Cells (sectors) hosted by one physical site.

    Returns: Dataframe with (sinr_db, concurrency, peak_demand_mbps,
        cell_capacity_mbps, cells_required, sites_required, cells_exact,
        active_per_cell, cell_load_ratio).
    """
    _capacity = calcCellCapacity(sinr_db, bandwidth_mhz, efficiency)
    demand = calcPeakDemand(households, target_rate, concurrency)
    rows = []
    for _, cr in _capacity.iterrows():
        for _, dr in demand.iterrows():
            cells_exact = dr["peak_demand_mbps"] / cr["cell_capacity_mbps"]  # D_peak / C_cell
            cells_required = math.ceil(cells_exact)  # N_cap = ceil(D_peak / C_cell)
            rows.append({
                "sinr_db": cr["sinr_db"],
                "concurrency": dr["concurrency"],
                "peak_demand_mbps": dr["peak_demand_mbps"],
                "cell_capacity_mbps": cr["cell_capacity_mbps"],
                "cells_exact": cells_exact,
                "cells_required": cells_required,
                "sites_required": math.ceil(cells_required / sectors_per_site),  # N_sites = ceil(N_cap / sectors_per_site)
                "active_per_cell": dr["active_users"] / cells_required,  # households sharing each cell at peak
                "cell_load_ratio": dr["peak_demand_mbps"] / (cells_required * cr["cell_capacity_mbps"]),  # <= 1
            })
    return pd.DataFrame(rows)


# Demand 4: 5G Coverage estimate για cell radius (0.5, 1.0, 1.5)km και σύγκριση με capacity-driven cell count.

def calcCoverageCells(area: float = area, radii_km: list[float] = cell_radius_scenarios, shape: str = "hex") -> pd.DataFrame:
    """
    Calculate the geometric lower bound of cells needed to cover the area.

    Parameters:
        area (float): Area to cover in km^2.
        radii_km (list[float]): Cell radius scenarios in km.
        shape (str): Shape of the cells ("hex" or "circle").

    Returns: Dataframe with (radius_km, cell_area_km2, cells_exact, cells_coverage).
    """
    r = np.atleast_1d(radii_km).astype(float)
    if shape == "hex":
        cell_area = (3 * np.sqrt(3) / 2) * r ** 2  # A_hex = (3*sqrt(3)/2) * r^2
    else:
        cell_area = np.pi * r ** 2  # A_circle = pi * r^2, geometric lower bound
    cells_exact = area / cell_area
    return pd.DataFrame({
        "radius_km": r,
        "cell_area_km2": cell_area,
        "cells_exact": cells_exact,
        "cells_coverage": np.ceil(cells_exact).astype(int),
    })
    
def calcCoverageVsCapacity(households: int, target_rate: float, concurrency: float,area: float = area,shape: str = "hex",
                           sinr_db: list[float] = sinr_scenarios,radii_km: list[float] = cell_radius_scenarios,
                           sectors_per_site: int = sectors_per_site) -> pd.DataFrame:
    """
    Compare coverage-driven and capacity-driven cell counts.

    Parameters:
        households (int): Number of potential subscribers (households).
        target_rate (float): Throughput per active user in Mbps.
        concurrency (float): Fraction of active users at peak.
        area (float): Area to cover in km^2.
        sinr_db (list[float]): SINR scenarios in dB.
        radii_km (list[float]): Cell radius scenarios in km.
        sectors_per_site (int): Cells (sectors) hosted by one physical site.

    Returns: Dataframe with (sinr_db, radius_km, cells_capacity, cells_coverage,
        cells_design, sites_design, binding_constraint, capacity_to_coverage_ratio,
        capacity_equiv_radius_km).
    """
    cap = calcCellsFromCapacity(households, target_rate, concurrency, sinr_db)
    cov = calcCoverageCells(area, radii_km, shape)
    rows = []
    for _, cr in cap.iterrows():
        n_cap = int(cr["cells_required"])
        for _, vr in cov.iterrows():
            n_cov = int(vr["cells_coverage"])
            n_design = max(n_cap, n_cov)  # N_design >= max(N_cap, N_cov)
            rows.append({
                "sinr_db": cr["sinr_db"],
                "radius_km": vr["radius_km"],
                "cells_capacity": n_cap,
                "cells_coverage": n_cov,
                "cells_design": n_design,
                "sites_design": math.ceil(n_design / sectors_per_site),  # N_sites = ceil(N_design / sectors)
                "binding_constraint": "capacity" if n_cap >= n_cov else "coverage",
                "capacity_to_coverage_ratio": n_cap / n_cov,
                "capacity_equiv_radius_km": math.sqrt(area / (math.pi * n_cap)),  # r_cap = sqrt(A / (pi * N_cap))
            })
    return pd.DataFrame(rows)



# Demand 5: Simplified Cost Indicator (Semi-LeetCode Style)

def calcFtthCost(households: int = households,split_ratios: list[int] = split_ratios,olt_port_cost: float = olt_port_cost,
                 onu_cost: float = onu_cost,passive_cost_per_hh: float = fiber_deployment_cost_per_household) -> pd.DataFrame:
    """
    Calculate the simplified FTTH cost indicator for each split ratio.

    Parameters:
        households (int): Number of households (one ONU each).
        split_ratios (list[int]): ONUs sharing one OLT PON port (1:S).
        olt_port_cost (float): Cost per OLT PON port in EUR.
        onu_cost (float): Cost per ONU in EUR.
        passive_cost_per_hh (float): Assumed passive/fiber deployment cost per household in EUR.

    Returns: Dataframe with (split_ratio, pon_ports, olt_cost_eur, onu_cost_eur,
        passive_cost_eur, total_cost_eur, cost_per_household_eur).
    """
    rows = []
    for split in split_ratios:
        pon_ports = math.ceil(households / split)  # P_ports = ceil(N / S)
        olt_total = pon_ports * olt_port_cost  # C_OLT = P_ports * c_port
        onu_total = households * onu_cost  # C_ONU = N * c_ONU
        passive_total = households * passive_cost_per_hh  # C_passive = N * c_passive (assumption)
        total = olt_total + onu_total + passive_total  # C_FTTH = C_OLT + C_ONU + C_passive
        rows.append({
            "split_ratio": f"1:{split}",
            "pon_ports": pon_ports,
            "olt_cost_eur": olt_total,
            "onu_cost_eur": onu_total,
            "passive_cost_eur": passive_total,
            "total_cost_eur": total,
            "cost_per_household_eur": total / households,  # C_FTTH / N
        })
    return pd.DataFrame(rows)


def calc5gCost(households: int = households,target_rate: float = target_rate,concurrency: float | list[float] = concurrency_baseline,
               site_cost: float = site_cost,cpe_cost: float = cpe_cost,area: float = area,shape: str = "hex",
               sinr_db: list[float] = sinr_scenarios,radii_km: list[float] = cell_radius_scenarios,
               sectors_per_site: int = sectors_per_site) -> pd.DataFrame:
    """
    Calculate the simplified 5G FWA cost indicator per SINR, radius and concurrency.

    Parameters:
        households (int): Number of households (one CPE each).
        target_rate (float): Throughput per active user in Mbps.
        concurrency (float | list[float]): Fraction of active users at peak.
        site_cost (float): Cost per site in EUR.
        cpe_cost (float): Cost per CPE in EUR.
        area (float): Area to cover in km^2.
        shape (str): Cell shape for coverage ("hex" or "circle").
        sinr_db (list[float]): SINR scenarios in dB.
        radii_km (list[float]): Cell radius scenarios in km.
        sectors_per_site (int): Cells (sectors) hosted by one site.

    Returns: Dataframe with (concurrency, sinr_db, radius_km, cells_capacity,
        cells_coverage, cells_design, sites_design, binding_constraint,
        site_cost_eur, cpe_cost_eur, total_cost_eur, cost_per_household_eur).
    """
    frames = []
    for cc in np.atleast_1d(concurrency):
        df = calcCoverageVsCapacity(households, target_rate, float(cc), area, shape,
                                    sinr_db, radii_km, sectors_per_site)
        df.insert(0, "concurrency", float(cc))
        frames.append(df)
    out = pd.concat(frames, ignore_index=True)
    out = out[["concurrency", "sinr_db", "radius_km", "cells_capacity", "cells_coverage",
               "cells_design", "sites_design", "binding_constraint"]].copy()
    out["site_cost_eur"] = out["sites_design"] * site_cost  # C_sites = N_sites * c_site
    out["cpe_cost_eur"] = households * cpe_cost  # C_CPE = N * c_CPE
    out["total_cost_eur"] = out["site_cost_eur"] + out["cpe_cost_eur"]  # C_5G = C_sites + C_CPE
    out["cost_per_household_eur"] = out["total_cost_eur"] / households
    return out