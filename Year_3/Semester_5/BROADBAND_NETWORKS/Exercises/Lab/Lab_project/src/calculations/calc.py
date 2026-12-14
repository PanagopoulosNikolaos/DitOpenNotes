# Imports


# Values

# ========== Area + Traffic Values ==========
area: float = 25.0 # A = 25km^2 (25km * 25km)
households: int = 3000 # N = 3000 potential subscribers (3K / 25 = 120 households per km^2)
target_rate: float = 100.0 # R_user = 100 Mbps, Minimum throughput required per active user
concurrency_baseline: float = 0.20 # C = 20% Fraction of active users pulling 100 Mbps simultaneously at peak
concurrency_sensitivity: list[float] = [i * 0.01 for i in range(10, 40+1)]

# ========== FTTH Values ==========



