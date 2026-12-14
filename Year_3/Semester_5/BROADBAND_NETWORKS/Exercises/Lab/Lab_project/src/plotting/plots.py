"""Generate Telemetry Dark themed Greek analysis plots from exported demand CSV files."""

from io import BytesIO
from pathlib import Path
import sys

import matplotlib.figure
import matplotlib.pyplot as plt
import matplotlib.ticker as mticker
import pandas as pd
from PIL import Image

SRC_DIR: Path = Path(__file__).resolve().parent.parent
PROJECT_DIR: Path = SRC_DIR.parent
DATA_DIR: Path = SRC_DIR / "data"
ASSETS_DIR: Path = PROJECT_DIR / "assets"

# Ensures sibling package imports resolve when running plots.py directly.
if str(SRC_DIR) not in sys.path:
    sys.path.insert(0, str(SRC_DIR))

from calculations import calc

# Telemetry Dark 60-30-10 palette and accessible supporting series colors.
BG_CHARCOAL: str = "#16181D"
SURFACE_ELEVATED: str = "#1F232B"
INK_SAND: str = "#DFD7C8"
INK_MUTED: str = "#9E978B"
BORDER_SLATE: str = "#343A46"
ACCENT_BLUE: str = "#2E7BFF"
SERIES_AMBER: str = "#F59E0B"
SERIES_CORAL: str = "#F43F5E"
SERIES_EMERALD: str = "#10B981"
SERIES_VIOLET: str = "#A78BFA"
SERIES_CYAN: str = "#38BDF8"


def applyTelemetryDarkTheme() -> None:
    """Configure Matplotlib rcParams using the Telemetry Dark 60-30-10 color palette."""
    plt.rcParams.update({
        "figure.facecolor": BG_CHARCOAL,
        "axes.facecolor": BG_CHARCOAL,
        "axes.edgecolor": BORDER_SLATE,
        "axes.linewidth": 1.0,
        "axes.labelcolor": INK_SAND,
        "axes.titlecolor": INK_SAND,
        "axes.grid": True,
        "grid.color": BORDER_SLATE,
        "grid.linestyle": "--",
        "grid.linewidth": 0.7,
        "grid.alpha": 0.6,
        "xtick.color": INK_SAND,
        "ytick.color": INK_SAND,
        "text.color": INK_SAND,
        "legend.facecolor": SURFACE_ELEVATED,
        "legend.edgecolor": BORDER_SLATE,
        "legend.framealpha": 0.96,
        "legend.fontsize": 9.2,
        "font.family": "sans-serif",
        "font.sans-serif": ["DejaVu Sans", "Liberation Sans", "Arial"],
        "axes.spines.top": False,
        "axes.spines.right": False,
    })


def loadDemandCsv(filename: str, data_dir: Path = DATA_DIR) -> pd.DataFrame:
    """Load a precomputed demand CSV file from the data directory.

    Args:
        filename (str): CSV filename inside the data directory.
        data_dir (Path): Directory holding exported demand CSVs.

    Returns:
        pd.DataFrame: Loaded demand dataset.

    Raises:
        FileNotFoundError: If the requested CSV file does not exist.
    """
    csv_path: Path = data_dir / filename
    if not csv_path.exists():
        raise FileNotFoundError(
            f"Missing {csv_path}. Run 'python src/main.py -f' first to generate CSV outputs."
        )
    return pd.read_csv(csv_path)


def styleTitle(ax: plt.Axes, title: str, subtitle: str) -> None:
    """Apply a consistent two-line title hierarchy to an Axes instance.

    Args:
        ax (plt.Axes): Target plot axes.
        title (str): Primary chart headline.
        subtitle (str): Secondary context line with scenario parameters.
    """
    ax.set_title(title, loc="left", fontsize=13.5, fontweight="bold", pad=26, color=INK_SAND)
    ax.text(
        0.0,
        1.02,
        subtitle,
        transform=ax.transAxes,
        fontsize=9.3,
        color=INK_MUTED,
        va="bottom",
        ha="left",
    )


def addExplanationBox(
    ax: plt.Axes,
    text: str,
    x: float,
    y: float,
    ha: str = "left",
    va: str = "top",
) -> None:
    """Render a clean callout box in axes-fraction coordinates.

    Args:
        ax (plt.Axes): Target plot axes.
        text (str): Concise insight summary to display.
        x (float): Horizontal position in axes fraction [0, 1].
        y (float): Vertical position in axes fraction [0, 1].
        ha (str): Horizontal text alignment.
        va (str): Vertical text alignment.
    """
    ax.text(
        x,
        y,
        text,
        transform=ax.transAxes,
        fontsize=8.8,
        color=INK_SAND,
        ha=ha,
        va=va,
        linespacing=1.42,
        bbox={
            "boxstyle": "round,pad=0.58",
            "facecolor": SURFACE_ELEVATED,
            "edgecolor": ACCENT_BLUE,
            "linewidth": 1.1,
            "alpha": 1.0,
        },
        zorder=6,
    )


def saveWebpFigure(fig: matplotlib.figure.Figure, output_path: Path, dpi: int = 350) -> Path:
    """Render a Matplotlib figure to a high-DPI lossless WebP image and close it.

    Args:
        fig (matplotlib.figure.Figure): Matplotlib figure to export.
        output_path (Path): Destination WebP file path.
        dpi (int): Rasterization resolution before lossless WebP encoding.

    Returns:
        Path: Path to the saved WebP image.
    """
    output_path.parent.mkdir(parents=True, exist_ok=True)
    buffer: BytesIO = BytesIO()
    # Renders through an in-memory PNG buffer at high DPI for crisp Greek glyphs.
    fig.savefig(
        buffer,
        format="png",
        dpi=dpi,
        facecolor=fig.get_facecolor(),
        bbox_inches="tight",
        pad_inches=0.28,
    )
    buffer.seek(0)
    with Image.open(buffer) as image:
        image.save(output_path, format="WEBP", lossless=True, method=6)
    plt.close(fig)
    return output_path


def plotPeakTrafficSensitivity(
    data_dir: Path = DATA_DIR,
    assets_dir: Path = ASSETS_DIR,
) -> Path:
    """Plot aggregate peak traffic demand across 10%-40% concurrency in Greek.

    Args:
        data_dir (Path): Directory holding exported demand CSVs.
        assets_dir (Path): Destination directory for WebP figures.

    Returns:
        Path: Saved WebP image path.
    """
    df: pd.DataFrame = loadDemandCsv("demand_1_peak_demand.csv", data_dir)
    c_pct: pd.Series = df["concurrency"] * 100.0
    demand_gbps: pd.Series = df["peak_demand_gbps"]
    baseline_row: pd.Series = df.loc[df["concurrency"] == calc.concurrency_baseline].iloc[0]

    fig, ax = plt.subplots(figsize=(10.6, 5.9))
    ax.plot(
        c_pct,
        demand_gbps,
        color=ACCENT_BLUE,
        linewidth=2.8,
        label="Συνολική ζήτηση αιχμής (Gbps)",
        zorder=3,
    )
    ax.fill_between(c_pct, demand_gbps, 20, color=ACCENT_BLUE, alpha=0.12, zorder=2)

    base_c: float = float(baseline_row["concurrency"] * 100.0)
    base_g: float = float(baseline_row["peak_demand_gbps"])
    ax.axvline(base_c, color=INK_SAND, linestyle="--", linewidth=1.1, alpha=0.55, zorder=2)
    ax.axhline(base_g, color=INK_SAND, linestyle="--", linewidth=1.1, alpha=0.55, zorder=2)
    ax.scatter(
        [base_c],
        [base_g],
        color=ACCENT_BLUE,
        edgecolor=INK_SAND,
        linewidth=1.8,
        s=95,
        zorder=4,
        label=f"Βασικό σενάριο 20% ({base_g:.0f} Gbps)",
    )

    ax.annotate(
        f"Βασικό σενάριο (20%)\n{base_g:.0f} Gbps | {baseline_row['active_users']:.0f} ενεργά νοικοκυριά\n"
        f"{baseline_row['traffic_density_gbps_per_km2']:.1f} Gbps/km²",
        xy=(base_c, base_g),
        xytext=(23.8, 50.0),
        fontsize=8.8,
        color=INK_SAND,
        arrowprops={"arrowstyle": "->", "color": INK_SAND, "lw": 1.1},
        bbox={
            "boxstyle": "round,pad=0.45",
            "facecolor": SURFACE_ELEVATED,
            "edgecolor": BORDER_SLATE,
        },
    )
    ax.annotate("30 Gbps", xy=(10, 30), xytext=(10.4, 24.5), fontsize=9.0, color=INK_MUTED)
    ax.annotate("120 Gbps", xy=(40, 120), xytext=(36.0, 123.5), fontsize=9.0, color=INK_SAND)

    styleTitle(
        ax,
        "1. Ευαισθησία Μέγιστης Ζήτησης Κίνησης (10% - 40% Concurrency)",
        "N = 3.000 νοικοκυριά | Στόχος = 100 Mbps/ενεργό χρήστη | Έκταση = 25 km²",
    )
    ax.set_xlabel("Ποσοστό Ταυτόχρονης Χρήσης / Concurrency (%)", fontsize=10.2, labelpad=8)
    ax.set_ylabel("Συνολική Ζήτηση Αιχμής (Gbps)", fontsize=10.2, labelpad=8)
    ax.set_xlim(9, 41)
    ax.set_ylim(20, 132)
    ax.xaxis.set_major_formatter(mticker.PercentFormatter(decimals=0))
    ax.legend(loc="lower right", frameon=True)

    addExplanationBox(
        ax,
        "Βασικό Συμπέρασμα\n"
        "- Η ζήτηση αυξάνεται γραμμικά κατά +3,0 Gbps (+0,12 Gbps/km²) ανά +1%.\n"
        "- Στο 20% (βάση): 600 ενεργοί χρήστες απαιτούν 60 Gbps (2,4 Gbps/km²).\n"
        "- Το εύρος ανάλυσης εκτείνεται από 30 Gbps (10%) έως 120 Gbps (40%).",
        x=0.03,
        y=0.94,
    )

    return saveWebpFigure(fig, assets_dir / "01_peak_traffic_sensitivity.webp")


def plotFtthPortLoad(
    data_dir: Path = DATA_DIR,
    assets_dir: Path = ASSETS_DIR,
) -> Path:
    """Plot FTTH PON port load vs. concurrency for 1:32 and 1:64 split ratios in Greek.

    Args:
        data_dir (Path): Directory holding exported demand CSVs.
        assets_dir (Path): Destination directory for WebP figures.

    Returns:
        Path: Saved WebP image path.
    """
    df: pd.DataFrame = loadDemandCsv("demand_2_1_ftth_dimensioning.csv", data_dir)
    df_32: pd.DataFrame = df[df["split_ratio"] == "1:32"]
    df_64: pd.DataFrame = df[df["split_ratio"] == "1:64"]

    gpon_cap_gbps: float = calc.gpon_downstream_mbps / 1000.0
    design_ceiling_gbps: float = gpon_cap_gbps * calc.max_pon_utilization

    fig, ax = plt.subplots(figsize=(10.6, 6.1))
    ax.axhspan(design_ceiling_gbps, gpon_cap_gbps, color=SERIES_AMBER, alpha=0.08, zorder=1)
    ax.axhspan(gpon_cap_gbps, 2.90, color=SERIES_CORAL, alpha=0.11, zorder=1)

    ax.plot(
        df_32["concurrency"] * 100.0,
        df_32["peak_load_gbps"],
        color=ACCENT_BLUE,
        linewidth=2.8,
        marker="o",
        markevery=5,
        markersize=6,
        label="FTTH 1:32 (94 θύρες PON, 6 κάρτες γραμμής)",
        zorder=4,
    )
    ax.plot(
        df_64["concurrency"] * 100.0,
        df_64["peak_load_gbps"],
        color=SERIES_AMBER,
        linewidth=2.8,
        marker="D",
        markevery=5,
        markersize=5.5,
        label="FTTH 1:64 (47 θύρες PON, 3 κάρτες γραμμής)",
        zorder=4,
    )

    ax.axhline(
        design_ceiling_gbps,
        color=SERIES_AMBER,
        linestyle="--",
        linewidth=1.5,
        label=f"Όριο σχεδίασης 80% ({design_ceiling_gbps:.2f} Gbps)",
        zorder=3,
    )
    ax.axhline(
        gpon_cap_gbps,
        color=SERIES_CORAL,
        linestyle="-.",
        linewidth=1.7,
        label=f"Όριο θύρας GPON ({gpon_cap_gbps:.3f} Gbps)",
        zorder=3,
    )

    ax.annotate(
        "Το 1:64 ξεπερνά το όριο 80%\nπάνω από 31,1% concurrency",
        xy=(31.1, design_ceiling_gbps),
        xytext=(18.5, 2.13),
        fontsize=8.6,
        color=INK_SAND,
        arrowprops={"arrowstyle": "->", "color": SERIES_AMBER, "lw": 1.2},
        bbox={"boxstyle": "round,pad=0.35", "facecolor": SURFACE_ELEVATED, "edgecolor": SERIES_AMBER},
    )
    ax.annotate(
        "Κορεσμός 1:64 στο 38,9%\n(102,9% φόρτος στο 40%)",
        xy=(38.88, gpon_cap_gbps),
        xytext=(24.2, 2.57),
        fontsize=8.6,
        color=INK_SAND,
        arrowprops={"arrowstyle": "->", "color": SERIES_CORAL, "lw": 1.2},
        bbox={"boxstyle": "round,pad=0.35", "facecolor": SURFACE_ELEVATED, "edgecolor": SERIES_CORAL},
    )
    ax.annotate(
        "1:32 στο 40%: 1,28 Gbps\n(51,4% αξιοποίηση θύρας)",
        xy=(40.0, 1.28),
        xytext=(30.0, 1.46),
        fontsize=8.6,
        color=INK_SAND,
        arrowprops={"arrowstyle": "->", "color": ACCENT_BLUE, "lw": 1.2},
        bbox={"boxstyle": "round,pad=0.35", "facecolor": SURFACE_ELEVATED, "edgecolor": ACCENT_BLUE},
    )

    styleTitle(
        ax,
        "2. Φόρτος Θύρας FTTH GPON ως προς το Concurrency (1:32 έναντι 1:64)",
        "Ρυθμός downstream GPON = 2,488 Gbps/θύρα | Όριο σχεδίασης QoS = 80% (1,99 Gbps)",
    )
    ax.set_xlabel("Ποσοστό Ταυτόχρονης Χρήσης / Concurrency (%)", fontsize=10.2, labelpad=8)
    ax.set_ylabel("Προσφερόμενος Φόρτος ανά Θύρα PON (Gbps)", fontsize=10.2, labelpad=8)
    ax.set_xlim(9.5, 41.0)
    ax.set_ylim(0.0, 2.90)
    ax.xaxis.set_major_formatter(mticker.PercentFormatter(decimals=0))
    ax.legend(loc="upper left", fontsize=8.6, frameon=True)

    addExplanationBox(
        ax,
        "Βασικό Συμπέρασμα\n"
        "- Το 1:32 μένει ασφαλές κάτω από το 80% σε όλο το εύρος (έως 51,4%).\n"
        "- Το 1:64 καλύπτει το 20% (51,4%) αλλά παραβιάζει το όριο 80% άνω\n"
        "  του 31,1% και φτάνει σε κορεσμό (>100%) πάνω από 38,9%.",
        x=0.98,
        y=0.03,
        ha="right",
        va="bottom",
    )

    return saveWebpFigure(fig, assets_dir / "02_ftth_port_load_vs_concurrency.webp")


def plotOpticalPowerBudget(
    data_dir: Path = DATA_DIR,
    assets_dir: Path = ASSETS_DIR,
) -> Path:
    """Plot stacked FTTH optical link loss breakdown vs. Class B+ and C+ limits in Greek.

    Args:
        data_dir (Path): Directory holding exported demand CSVs.
        assets_dir (Path): Destination directory for WebP figures.

    Returns:
        Path: Saved WebP image path.
    """
    df: pd.DataFrame = loadDemandCsv("demand_2_2_optical_budget.csv", data_dir)
    labels: list[str] = [f"Split {ratio}" for ratio in df["split_ratio"]]
    x_pos: list[float] = [0.0, 0.9]
    bar_width: float = 0.42

    components: list[tuple[str, str, str]] = [
        ("splitter_loss_db", "Απώλεια Splitter (παθητικός διαχωριστής)", ACCENT_BLUE),
        ("fiber_loss_db", "Εξασθένηση Ίνας (8 km @ 0,35 dB/km)", SERIES_EMERALD),
        ("connector_loss_db", "Connectors (2 x 0,5 dB)", SERIES_VIOLET),
        ("splice_loss_db", "Κολλήσεις / Splices (4 x 0,1 dB)", SERIES_CYAN),
        ("safety_margin_db", "Περιθώριο Ασφαλείας (3,0 dB)", SERIES_AMBER),
    ]

    fig, ax = plt.subplots(figsize=(11.0, 6.1))
    bottoms: pd.Series = pd.Series([0.0] * len(df))

    for col, label, color in components:
        values: pd.Series = df[col]
        bars = ax.bar(
            x_pos,
            values,
            width=bar_width,
            bottom=bottoms,
            color=color,
            edgecolor=BG_CHARCOAL,
            linewidth=1.0,
            label=label,
            zorder=3,
        )
        # Labels larger loss blocks inside their segments to highlight splitter dominance.
        for idx, bar in enumerate(bars):
            val: float = float(values.iloc[idx])
            if val >= 2.5:
                ax.text(
                    bar.get_x() + bar.get_width() / 2.0,
                    float(bottoms.iloc[idx]) + val / 2.0,
                    f"{val:.1f} dB",
                    ha="center",
                    va="center",
                    fontsize=9.2,
                    fontweight="bold",
                    color=BG_CHARCOAL if color == SERIES_AMBER else INK_SAND,
                    zorder=4,
                )
        bottoms = bottoms + values

    ax.axhline(
        calc.class_b_plus_budget_db,
        color=SERIES_CORAL,
        linestyle="--",
        linewidth=1.8,
        label=f"Όριο GPON Class B+ ({calc.class_b_plus_budget_db:.0f} dB)",
        zorder=4,
    )
    ax.axhline(
        calc.class_c_plus_budget_db,
        color=SERIES_EMERALD,
        linestyle="-.",
        linewidth=1.8,
        label=f"Όριο GPON Class C+ ({calc.class_c_plus_budget_db:.0f} dB)",
        zorder=4,
    )

    row_32: pd.Series = df.iloc[0]
    row_64: pd.Series = df.iloc[1]
    ax.annotate(
        f"Σύνολο: {row_32['total_loss_db']:.1f} dB\nΠεριθώριο B+: +{row_32['margin_class_b_plus_db']:.1f} dB",
        xy=(x_pos[0], float(row_32["total_loss_db"])),
        xytext=(x_pos[0], 24.8),
        ha="center",
        va="bottom",
        fontsize=8.5,
        color=INK_SAND,
        bbox={"boxstyle": "round,pad=0.28", "facecolor": SURFACE_ELEVATED, "edgecolor": SERIES_EMERALD},
    )
    ax.annotate(
        f"Σύνολο: {row_64['total_loss_db']:.1f} dB\nΠεριθώριο B+: +{row_64['margin_class_b_plus_db']:.1f} dB (οριακό)",
        xy=(x_pos[1], float(row_64["total_loss_db"])),
        xytext=(x_pos[1], 29.2),
        ha="center",
        va="bottom",
        fontsize=8.5,
        color=INK_SAND,
        arrowprops={"arrowstyle": "->", "color": SERIES_CORAL, "lw": 1.2},
        bbox={"boxstyle": "round,pad=0.28", "facecolor": SURFACE_ELEVATED, "edgecolor": SERIES_CORAL},
    )

    styleTitle(
        ax,
        "3. Οπτικός Προϋπολογισμός FTTH έναντι Κλάσεων GPON Class B+ / C+",
        "Απόσταση 8,0 km (1310 nm χειρότερη περίπτωση) | 2 connectors, 4 splices, 3,0 dB margin",
    )
    ax.set_xticks(x_pos, labels, fontsize=10.5)
    ax.set_ylabel("Οπτικές Απώλειες / Προϋπολογισμός (dB)", fontsize=10.2, labelpad=8)
    ax.set_xlim(-0.5, 2.45)
    ax.set_ylim(0, 36.5)
    ax.legend(loc="upper right", fontsize=8.6, frameon=True)

    addExplanationBox(
        ax,
        "Βασικό Συμπέρασμα\n"
        "- Ο splitter κυριαρχεί στις απώλειες\n"
        "  (17,0 dB για 1:32, 20,5 dB για 1:64).\n"
        "- Το 1:32 έχει άνετο περιθώριο +3,8 dB σε B+.\n"
        "- Το 1:64 είναι οριακό (+0,3 dB σε B+):\n"
        "  επιπλέον splices ή km απαιτούν Class C+.",
        x=0.98,
        y=0.45,
        ha="right",
        va="top",
    )

    return saveWebpFigure(fig, assets_dir / "03_ftth_optical_power_budget.webp")


def plotFiveGSitesVsConcurrency(
    data_dir: Path = DATA_DIR,
    assets_dir: Path = ASSETS_DIR,
) -> Path:
    """Plot required 5G sites against concurrency across SINR scenarios in Greek.

    Args:
        data_dir (Path): Directory holding exported demand CSVs.
        assets_dir (Path): Destination directory for WebP figures.

    Returns:
        Path: Saved WebP image path.
    """
    df: pd.DataFrame = loadDemandCsv("demand_3_2_cells_from_capacity.csv", data_dir)
    sinr_styles: list[tuple[float, str, str, str]] = [
        (5.0, "SINR 5 dB (Όριο κυψέλης: 154,3 Mbps/cell)", SERIES_CORAL, "^"),
        (10.0, "SINR 10 dB (Τυπικό: 259,5 Mbps/cell)", SERIES_AMBER, "s"),
        (15.0, "SINR 15 dB (Κοντά στο site: 377,1 Mbps/cell)", ACCENT_BLUE, "o"),
    ]

    fig, ax = plt.subplots(figsize=(10.6, 6.1))
    for sinr_val, label, color, marker in sinr_styles:
        sub: pd.DataFrame = df[df["sinr_db"] == sinr_val]
        c_pct: pd.Series = sub["concurrency"] * 100.0
        sites: pd.Series = sub["sites_required"]
        ax.plot(
            c_pct,
            sites,
            color=color,
            linewidth=2.6,
            marker=marker,
            markevery=5,
            markersize=6,
            label=label,
            zorder=3,
        )

        # Annotates 20% baseline and 40% endpoint counts directly on each curve.
        base_sites: int = int(sub.loc[sub["concurrency"] == calc.concurrency_baseline, "sites_required"].iloc[0])
        end_sites: int = int(sub.loc[sub["concurrency"] == 0.40, "sites_required"].iloc[0])
        ax.scatter([20.0], [base_sites], color=color, edgecolor=INK_SAND, linewidth=1.3, s=65, zorder=4)
        ax.annotate(
            f"{base_sites}",
            xy=(20.0, base_sites),
            xytext=(18.4, base_sites + 7),
            fontsize=8.8,
            fontweight="bold",
            color=color,
        )
        ax.annotate(
            f"{end_sites} sites",
            xy=(40.0, end_sites),
            xytext=(40.4, end_sites),
            va="center",
            fontsize=8.8,
            fontweight="bold",
            color=color,
        )

    ax.axvline(20.0, color=INK_SAND, linestyle="--", linewidth=1.2, alpha=0.55, zorder=2)
    ax.text(20.4, 195, "Βάση 20%", fontsize=8.8, color=INK_SAND, rotation=90, va="top")

    styleTitle(
        ax,
        "4. Απαιτούμενα 5G Sites ως προς το Concurrency (Βάσει Χωρητικότητας)",
        "B = 100 MHz | η = 0,75 | 3 τομείς/site | N = 3.000 νοικοκυριά @ 100 Mbps",
    )
    ax.set_xlabel("Ποσοστό Ταυτόχρονης Χρήσης / Concurrency (%)", fontsize=10.2, labelpad=8)
    ax.set_ylabel("Απαιτούμενα 5G Sites (3 τομέων)", fontsize=10.2, labelpad=8)
    ax.set_xlim(9.5, 44.5)
    ax.set_ylim(10, 280)
    ax.xaxis.set_major_formatter(mticker.PercentFormatter(decimals=0))
    ax.legend(loc="lower right", fontsize=8.6, frameon=True)

    addExplanationBox(
        ax,
        "Βασικό Συμπέρασμα\n"
        "- Το όριο φάσματος επιβάλλει πυκνό δίκτυο:\n"
        "  στο 20% απαιτούνται 54 (15 dB) έως 130 (5 dB) sites.\n"
        "- Διπλασιασμός του concurrency στο 40% διπλασιάζει\n"
        "  τα sites σε 107 - 260 στα 25 km².",
        x=0.03,
        y=0.95,
    )

    return saveWebpFigure(fig, assets_dir / "04_5g_sites_vs_concurrency.webp")


def plotCoverageVsCapacity(
    data_dir: Path = DATA_DIR,
    assets_dir: Path = ASSETS_DIR,
) -> Path:
    """Plot coverage-driven cells (by radius) vs. capacity-driven cells (by SINR) in Greek.

    Args:
        data_dir (Path): Directory holding exported demand CSVs.
        assets_dir (Path): Destination directory for WebP figures.

    Returns:
        Path: Saved WebP image path.
    """
    df: pd.DataFrame = loadDemandCsv("demand_4_2_coverage_vs_capacity.csv", data_dir)
    cov_df: pd.DataFrame = (
        df[["radius_km", "cells_coverage"]].drop_duplicates().sort_values("radius_km")
    )
    cap_df: pd.DataFrame = (
        df[["sinr_db", "cells_capacity"]].drop_duplicates().sort_values("sinr_db")
    )

    cov_labels: list[str] = [f"R = {r:.1f} km" for r in cov_df["radius_km"]]
    cap_labels: list[str] = [f"SINR {s:.0f} dB" for s in cap_df["sinr_db"]]
    cov_vals: list[int] = [int(v) for v in cov_df["cells_coverage"]]
    cap_vals: list[int] = [int(v) for v in cap_df["cells_capacity"]]

    # Places coverage bars and capacity bars in two visually separated groups on one axis.
    cov_x: list[float] = [0.0, 0.7, 1.4]
    cap_x: list[float] = [2.6, 3.3, 4.0]
    bar_width: float = 0.52

    fig, ax = plt.subplots(figsize=(10.8, 6.1))
    cov_bars = ax.bar(
        cov_x,
        cov_vals,
        width=bar_width,
        color=SERIES_EMERALD,
        edgecolor=BG_CHARCOAL,
        label="Κυψέλες κάλυψης (εξαγωνικό πλέγμα, 25 km²)",
        zorder=3,
    )
    cap_bars = ax.bar(
        cap_x,
        cap_vals,
        width=bar_width,
        color=ACCENT_BLUE,
        edgecolor=BG_CHARCOAL,
        label="Κυψέλες χωρητικότητας (20% concurrency, 60 Gbps)",
        zorder=3,
    )

    for bar, val in zip(list(cov_bars) + list(cap_bars), cov_vals + cap_vals):
        ax.text(
            bar.get_x() + bar.get_width() / 2.0,
            val + 7,
            f"{val}",
            ha="center",
            va="bottom",
            fontsize=9.8,
            fontweight="bold",
            color=INK_SAND,
        )

    ax.axvline(2.0, color=BORDER_SLATE, linestyle="--", linewidth=1.4, zorder=2)
    ax.text(0.7, 425, "ΑΝΑΓΚΗ ΚΑΛΥΨΗΣ", ha="center", fontsize=9.2, fontweight="bold", color=SERIES_EMERALD)
    ax.text(3.3, 425, "ΑΝΑΓΚΗ ΧΩΡΗΤΙΚΟΤΗΤΑΣ", ha="center", fontsize=9.2, fontweight="bold", color=ACCENT_BLUE)

    styleTitle(
        ax,
        "5. Σύγκριση Κυψελών Κάλυψης έναντι Χωρητικότητας 5G FWA (Βάση 20%)",
        "Εξαγωνική κάλυψη (R = 0,5 / 1,0 / 1,5 km) έναντι ζήτησης χωρητικότητας (SINR = 5 / 10 / 15 dB)",
    )
    ax.set_xticks(cov_x + cap_x, cov_labels + cap_labels, fontsize=9.8)
    ax.set_ylabel("Απαιτούμενος Αριθμός Κυψελών (Sectors)", fontsize=10.2, labelpad=8)
    ax.set_xlim(-0.55, 4.55)
    ax.set_ylim(0, 455)
    ax.legend(loc="upper left", bbox_to_anchor=(0.01, 0.87), fontsize=8.6, frameon=True)

    min_ratio: float = float(df["capacity_to_coverage_ratio"].min())
    max_ratio: float = float(df["capacity_to_coverage_ratio"].max())
    addExplanationBox(
        ax,
        "Βασικό Συμπέρασμα\n"
        "- Το 5G FWA περιορίζεται από τη χωρητικότητα:\n"
        f"  απαιτεί {min_ratio:.1f}x έως {max_ratio:.1f}x περισσότερες κυψέλες.\n"
        "- Κάλυψη: 5 - 39 κυψέλες· κίνηση αιχμής:\n"
        "  160 - 389 κυψέλες (ισοδ. ακτίνα 0,14 - 0,22 km).",
        x=0.015,
        y=0.68,
    )

    return saveWebpFigure(fig, assets_dir / "05_coverage_vs_capacity_cells.webp")


def plotCapexComparison(
    data_dir: Path = DATA_DIR,
    assets_dir: Path = ASSETS_DIR,
) -> Path:
    """Plot FTTH vs. 5G FWA total CAPEX across 10%-40% concurrency in Greek.

    Args:
        data_dir (Path): Directory holding exported demand CSVs.
        assets_dir (Path): Destination directory for WebP figures.

    Returns:
        Path: Saved WebP image path.
    """
    ftth_df: pd.DataFrame = loadDemandCsv("demand_5_1_ftth_cost.csv", data_dir)
    fwa_df: pd.DataFrame = loadDemandCsv("demand_5_2_5g_cost.csv", data_dir)

    # Deduplicates radii because capacity binds in all scenarios, making site cost identical.
    fwa_unique: pd.DataFrame = (
        fwa_df[["concurrency", "sinr_db", "total_cost_eur"]]
        .drop_duplicates()
        .sort_values(["sinr_db", "concurrency"])
    )

    ftth_32_m: float = float(ftth_df.loc[ftth_df["split_ratio"] == "1:32", "total_cost_eur"].iloc[0]) / 1e6
    ftth_64_m: float = float(ftth_df.loc[ftth_df["split_ratio"] == "1:64", "total_cost_eur"].iloc[0]) / 1e6

    fig, ax = plt.subplots(figsize=(10.6, 6.2))
    sinr_styles: list[tuple[float, str, str, str]] = [
        (5.0, "5G FWA (SINR 5 dB)", SERIES_CORAL, "^"),
        (10.0, "5G FWA (SINR 10 dB)", SERIES_AMBER, "s"),
        (15.0, "5G FWA (SINR 15 dB)", ACCENT_BLUE, "o"),
    ]

    for sinr_val, label, color, marker in sinr_styles:
        sub: pd.DataFrame = fwa_unique[fwa_unique["sinr_db"] == sinr_val]
        c_pct: pd.Series = sub["concurrency"] * 100.0
        cost_m: pd.Series = sub["total_cost_eur"] / 1e6
        ax.plot(
            c_pct,
            cost_m,
            color=color,
            linewidth=2.6,
            marker=marker,
            markevery=5,
            markersize=6,
            label=label,
            zorder=4,
        )
        base_m: float = float(sub.loc[sub["concurrency"] == calc.concurrency_baseline, "total_cost_eur"].iloc[0]) / 1e6
        ax.scatter([20.0], [base_m], color=color, edgecolor=INK_SAND, linewidth=1.3, s=65, zorder=5)
        # Places the 15 dB label below the curve to clear the 10 dB line above it.
        if sinr_val == 15.0:
            label_xy = (20.7, base_m - 1.05)
            label_ha = "left"
        else:
            label_xy = (19.2, base_m + 0.75)
            label_ha = "right"
        ax.annotate(
            f"{base_m:.2f} M€",
            xy=(20.0, base_m),
            xytext=label_xy,
            ha=label_ha,
            fontsize=8.6,
            fontweight="bold",
            color=color,
        )

    ax.axhline(
        ftth_32_m,
        color=SERIES_EMERALD,
        linewidth=2.5,
        linestyle="-",
        label=f"FTTH 1:32 ({ftth_32_m:.2f} M€, σταθερό)",
        zorder=3,
    )
    ax.axhline(
        ftth_64_m,
        color=INK_MUTED,
        linewidth=1.8,
        linestyle="--",
        label=f"FTTH 1:64 ({ftth_64_m:.2f} M€, σταθερό)",
        zorder=3,
    )

    ax.axvline(20.0, color=INK_SAND, linestyle="--", linewidth=1.1, alpha=0.5, zorder=2)

    low_15_m: float = float(
        fwa_unique.loc[(fwa_unique["sinr_db"] == 15.0) & (fwa_unique["concurrency"] == 0.10), "total_cost_eur"].iloc[0]
    ) / 1e6
    ax.annotate(
        f"Πλησιέστερο σημείο στο 10% (15 dB):\n{low_15_m:.2f} έναντι {ftth_32_m:.2f} M€",
        xy=(10.0, low_15_m),
        xytext=(12.2, 0.70),
        fontsize=8.4,
        color=INK_SAND,
        arrowprops={"arrowstyle": "->", "color": ACCENT_BLUE, "lw": 1.2},
        bbox={"boxstyle": "round,pad=0.35", "facecolor": SURFACE_ELEVATED, "edgecolor": ACCENT_BLUE},
    )

    styleTitle(
        ax,
        "6. Απλοποιημένη Σύγκριση CAPEX: FTTH έναντι 5G FWA (M€)",
        "FTTH: 700 €/θύρα, 70 €/ONU, 800 €/νοικ. παθητικό | 5G: 85.000 €/site, 180 €/CPE",
    )
    ax.set_xlabel("Ποσοστό Ταυτόχρονης Χρήσης / Concurrency (%)", fontsize=10.2, labelpad=8)
    ax.set_ylabel("Συνολικό CAPEX (Εκατομμύρια €)", fontsize=10.2, labelpad=8)
    ax.set_xlim(9.5, 41.0)
    ax.set_ylim(0.0, 24.5)
    ax.xaxis.set_major_formatter(mticker.PercentFormatter(decimals=0))
    ax.legend(loc="lower right", fontsize=8.5, frameon=True)

    addExplanationBox(
        ax,
        "Βασικό Συμπέρασμα\n"
        "- Το CAPEX του FTTH (2,68 M€ για 1:32) δεν εξαρτάται από το concurrency.\n"
        "- Στο 20% το FTTH 1:32 είναι 1,9x - 4,3x φθηνότερο από το 5G FWA\n"
        "  (5,13 - 11,59 M€· break-even ~25 sites έναντι 54 - 130 απαιτούμενων).\n"
        "- Το 5G πλησιάζει το FTTH μόνο σε <=10% concurrency με SINR 15 dB.",
        x=0.03,
        y=0.95,
    )

    return saveWebpFigure(fig, assets_dir / "06_capex_comparison_ftth_vs_5g.webp")


def generateAllPlots(
    data_dir: Path = DATA_DIR,
    assets_dir: Path = ASSETS_DIR,
) -> list[Path]:
    """Generate and export all 6 Telemetry Dark analysis plots as high-DPI WebP files.

    Args:
        data_dir (Path): Directory holding exported demand CSVs.
        assets_dir (Path): Destination directory for WebP figures.

    Returns:
        list[Path]: Paths to the generated WebP images.
    """
    applyTelemetryDarkTheme()
    plot_functions = [
        plotPeakTrafficSensitivity,
        plotFtthPortLoad,
        plotOpticalPowerBudget,
        plotFiveGSitesVsConcurrency,
        plotCoverageVsCapacity,
        plotCapexComparison,
    ]
    return [fn(data_dir=data_dir, assets_dir=assets_dir) for fn in plot_functions]


def main() -> None:
    """Generate all 6 WebP plots and print their saved file paths."""
    saved_paths: list[Path] = generateAllPlots()
    print("\n=== Exported WebP Plots ===")
    for path in saved_paths:
        print(path)


if __name__ == "__main__":
    main()
