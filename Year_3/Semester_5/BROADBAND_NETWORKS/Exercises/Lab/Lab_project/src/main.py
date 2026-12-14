"""Entry point for running broadband network calculations and exporting CSV data."""

import argparse
from pathlib import Path
import sys

import pandas as pd

SRC_DIR: Path = Path(__file__).resolve().parent
DATA_DIR: Path = SRC_DIR / "data"

# Ensures sibling package imports resolve regardless of the working directory.
if str(SRC_DIR) not in sys.path:
    sys.path.insert(0, str(SRC_DIR))

from calculations import calc


DEMAND_TITLES: dict[str, str] = {
    "demand_1_peak_demand": "Demand 1: Peak Traffic Demand and Concurrency Sensitivity (10%-40%)",
    "demand_2_1_ftth_dimensioning": "Demand 2.1: FTTH PON/OLT Dimensioning",
    "demand_2_2_optical_budget": "Demand 2.2: FTTH Optical Power Budget",
    "demand_3_1_cell_capacity": "Demand 3.1: 5G Cell Capacity per SINR Scenario",
    "demand_3_2_cells_from_capacity": "Demand 3.2: 5G Capacity-Driven Cell and Site Count",
    "demand_4_1_coverage_cells": "Demand 4.1: 5G Coverage-Driven Cell Count (Hexagonal Grid)",
    "demand_4_2_coverage_vs_capacity": "Demand 4.2: Coverage vs Capacity Comparison (Baseline 20%)",
    "demand_5_1_ftth_cost": "Demand 5.1: Simplified FTTH Cost Indicator",
    "demand_5_2_5g_cost": "Demand 5.2: Simplified 5G FWA Cost Indicator",
}


def computeDemands() -> dict[str, pd.DataFrame]:
    """Execute all demand calculation functions from the calc module.

    Returns:
        dict[str, pd.DataFrame]: Mapping from demand identifier to its computed DataFrame.
    """
    return {
        "demand_1_peak_demand": calc.calcPeakDemand(
            calc.households,
            calc.target_rate,
            calc.concurrency_sensitivity,
            calc.area,
        ),
        "demand_2_1_ftth_dimensioning": calc.calcFtthDimensioning(
            calc.households,
            calc.target_rate,
            calc.concurrency_sensitivity,
        ),
        "demand_2_2_optical_budget": calc.calcOpticalBudget(),
        "demand_3_1_cell_capacity": calc.calcCellCapacity(),
        "demand_3_2_cells_from_capacity": calc.calcCellsFromCapacity(
            calc.households,
            calc.target_rate,
            calc.concurrency_sensitivity,
        ),
        "demand_4_1_coverage_cells": calc.calcCoverageCells(),
        "demand_4_2_coverage_vs_capacity": calc.calcCoverageVsCapacity(
            calc.households,
            calc.target_rate,
            calc.concurrency_baseline,
        ),
        "demand_5_1_ftth_cost": calc.calcFtthCost(),
        "demand_5_2_5g_cost": calc.calc5gCost(
            concurrency=calc.concurrency_sensitivity,
        ),
    }


def runAndPrintDemands() -> dict[str, pd.DataFrame]:
    """Run all calc demands and print formatted output tables to stdout.

    Returns:
        dict[str, pd.DataFrame]: Mapping from demand identifier to its computed DataFrame.
    """
    demand_results: dict[str, pd.DataFrame] = computeDemands()

    # Uses a temporary display context to prevent mutating global pandas settings.
    with pd.option_context("display.max_columns", None, "display.width", 200):
        for demand_key, df in demand_results.items():
            title: str = DEMAND_TITLES.get(demand_key, demand_key)
            print(f"\n=== {title} ===")

            if "concurrency" in df.columns and len(df["concurrency"].unique()) > 1:
                baseline_df: pd.DataFrame = df[df["concurrency"] == calc.concurrency_baseline]
                print(f"[Baseline concurrency = {calc.concurrency_baseline:.2f}]")
                print(baseline_df.to_string(index=False))
                print(f"\n[Full sensitivity sweep: {len(df)} rows]")

            print(df)

    return demand_results


def saveDemandsToCsv(output_dir: Path = DATA_DIR) -> dict[str, Path]:
    """Run all calc demands and export each DataFrame as a CSV file for plotting.

    Args:
        output_dir (Path): Target directory where CSV files are written.

    Returns:
        dict[str, Path]: Mapping from demand identifier to the saved CSV file path.
    """
    demand_results: dict[str, pd.DataFrame] = computeDemands()
    output_dir.mkdir(parents=True, exist_ok=True)
    saved_paths: dict[str, Path] = {}

    for demand_key, df in demand_results.items():
        csv_path: Path = output_dir / f"{demand_key}.csv"
        df.to_csv(csv_path, index=False)
        saved_paths[demand_key] = csv_path

    return saved_paths


def parseArgs(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse command-line arguments for selecting print or CSV export mode.

    Args:
        argv (list[str] | None): Optional argument list for programmatic testing.

    Returns:
        argparse.Namespace: Parsed command-line options.
    """
    parser: argparse.ArgumentParser = argparse.ArgumentParser(
        description="Run FTTH vs 5G FWA demand calculations."
    )
    parser.add_argument(
        "-f",
        "--files",
        action="store_true",
        help="Save each demand output as a CSV file in src/data instead of printing tables.",
    )
    return parser.parse_args(argv)


def main() -> None:
    """Dispatch to either stdout reporting or CSV file export based on CLI flags."""
    args: argparse.Namespace = parseArgs()

    if args.files:
        saved_paths: dict[str, Path] = saveDemandsToCsv()
        print("\n=== Exported CSV Files ===")
        for demand_key, csv_path in saved_paths.items():
            print(f"{demand_key}: {csv_path}")
        return

    runAndPrintDemands()


if __name__ == "__main__":
    main()
