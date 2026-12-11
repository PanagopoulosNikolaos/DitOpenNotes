"""Verification of internetworking algorithms for Module 08.

Implements and verifies with assertions:
1. Self-learning, forwarding, filtering, and flooding of a transparent bridge (IEEE 802.1D).
2. Minimum cost to root and next-hop bridge computation (Spanning Tree).
3. Layer 3 shortest-path routing (Dijkstra) and next-hop selection.
"""

from __future__ import annotations
import heapq
from typing import Dict, List, Optional, Tuple


class TransparentBridge:
    """Transparent bridge model (IEEE 802.1D) with a MAC address table."""

    def __init__(self, ports: List[str]) -> None:
        """Initializes the bridge with a list of ports and an empty MAC table.

        Args:
            ports: List of port names (e.g., ['P1', 'P2', 'P3']).
        """
        self.ports: List[str] = list(ports)
        self.mac_table: Dict[str, str] = {}

    def processFrame(
        self, src_mac: str, dst_mac: str, ingress_port: str
    ) -> Tuple[str, List[str]]:
        """Processes an incoming frame and returns the forwarding decision.

        Args:
            src_mac: Source MAC address.
            dst_mac: Destination MAC address.
            ingress_port: Ingress port of the frame.

        Returns:
            Tuple (action, output_port_list), where action is
            'forward', 'filter', or 'flood'.
        """
        # Step 1: Self-learning of source address
        self.mac_table[src_mac] = ingress_port

        # Step 2: Destination check (broadcast or unknown -> flood)
        if dst_mac == "FF:FF:FF:FF:FF:FF" or dst_mac not in self.mac_table:
            out_ports = [p for p in self.ports if p != ingress_port]
            return ("flood", out_ports)

        out_port = self.mac_table[dst_mac]
        if out_port == ingress_port:
            # Filter on the same port
            return ("filter", [])
        return ("forward", [out_port])


def computeSpanningTree(
    graph: Dict[str, Dict[str, int]], root_bridge: str
) -> Tuple[Dict[str, int], Dict[str, Optional[str]]]:
    """Computes the minimum cost to the root and the next-hop bridge (Root Port).

    Args:
        graph: Adjacency dictionary {bridge: {neighbor: link_cost}}.
        root_bridge: Identifier of the Root Bridge.

    Returns:
        Tuple (costs, next_hop_to_root).
    """
    costs: Dict[str, int] = {node: float("inf") for node in graph}
    next_hop: Dict[str, Optional[str]] = {node: None for node in graph}
    costs[root_bridge] = 0

    pq: List[Tuple[int, str]] = [(0, root_bridge)]
    while pq:
        curr_cost, u = heapq.heappop(pq)
        if curr_cost > costs[u]:
            continue
        for v, weight in sorted(graph[u].items()):
            new_cost = curr_cost + weight
            # Cost ties are broken by the smaller neighbor ID (u)
            if new_cost < costs[v] or (
                new_cost == costs[v] and next_hop[v] is not None and u < next_hop[v]
            ):
                costs[v] = new_cost
                next_hop[v] = u
                heapq.heappush(pq, (new_cost, v))

    return costs, next_hop


def computeShortestPathL3(
    graph: Dict[str, Dict[str, int]], source: str, destination: str
) -> Tuple[int, List[str], Optional[str]]:
    """Computes the L3 shortest path and next hop from source.

    Args:
        graph: Adjacency dictionary {node: {neighbor: cost}}.
        source: Source node.
        destination: Destination node.

    Returns:
        Tuple (min_cost, path, next_hop).
    """
    dist: Dict[str, int] = {node: float("inf") for node in graph}
    prev: Dict[str, Optional[str]] = {node: None for node in graph}
    dist[source] = 0

    pq: List[Tuple[int, str]] = [(0, source)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue
        if u == destination:
            break
        for v, w in sorted(graph[u].items()):
            if d + w < dist[v]:
                dist[v] = d + w
                prev[v] = u
                heapq.heappush(pq, (dist[v], v))

    path: List[str] = []
    curr: Optional[str] = destination
    while curr is not None:
        path.append(curr)
        curr = prev[curr]
    path.reverse()

    next_hop = path[1] if len(path) >= 2 else None
    return dist[destination], path, next_hop


def runVerifications() -> None:
    """Runs verification checks for all Module 08 exercises."""
    # 1. Verification of Lab 3 Ex 4 (Transparent Bridge)
    bridge = TransparentBridge(["P1", "P2", "P3"])
    r1 = bridge.processFrame("A", "B", "P1")
    assert r1 == ("flood", ["P2", "P3"]), f"Error at step 1: {r1}"
    r2 = bridge.processFrame("C", "A", "P2")
    assert r2 == ("forward", ["P1"]), f"Error at step 2: {r2}"
    r3 = bridge.processFrame("B", "C", "P3")
    assert r3 == ("forward", ["P2"]), f"Error at step 3: {r3}"
    r4 = bridge.processFrame("A", "C", "P1")
    assert r4 == ("forward", ["P2"]), f"Error at step 4: {r4}"
    assert bridge.mac_table == {"A": "P1", "C": "P2", "B": "P3"}
    print("[OK] Lab 3 Ex 4 (Transparent Bridge):", bridge.mac_table)

    # 2. Verification of Lab 3 Ex 5 (Spanning Tree)
    stp_graph = {
        "B1": {"B2": 4, "B3": 10},
        "B2": {"B1": 4, "B3": 3, "B4": 8},
        "B3": {"B1": 10, "B2": 3, "B4": 2},
        "B4": {"B2": 8, "B3": 2},
    }
    stp_costs, stp_next = computeSpanningTree(stp_graph, "B1")
    assert stp_costs == {"B1": 0, "B2": 4, "B3": 7, "B4": 9}
    assert stp_next == {"B1": None, "B2": "B1", "B3": "B2", "B4": "B3"}
    print("[OK] Lab 3 Ex 5 (STA):", stp_costs, stp_next)

    # 3. Verification of Lab 3 Ex 6 (L3 Routing & Next Hop)
    l3_graph = {
        "R1": {"R2": 3, "R3": 6},
        "R2": {"R1": 3, "R3": 2, "D": 7},
        "R3": {"R1": 6, "R2": 2, "D": 2},
        "D": {"R2": 7, "R3": 2},
    }
    min_cost, best_path, nh = computeShortestPathL3(l3_graph, "R1", "D")
    assert min_cost == 7
    assert best_path == ["R1", "R2", "R3", "D"]
    assert nh == "R2"
    print(f"[OK] Lab 3 Ex 6 (L3 Routing): cost={min_cost}, path={best_path}, next_hop={nh}")

    # 4. Verification of additional STA graph (Exercise 08.3.6 - 5 bridges with tie-break)
    stp_graph_2 = {
        "B1": {"B2": 4, "B3": 4},
        "B2": {"B1": 4, "B4": 5, "B5": 12},
        "B3": {"B1": 4, "B4": 5, "B5": 2},
        "B4": {"B2": 5, "B3": 5, "B5": 4},
        "B5": {"B2": 12, "B3": 2, "B4": 4},
    }
    c2, n2 = computeSpanningTree(stp_graph_2, "B1")
    assert c2 == {"B1": 0, "B2": 4, "B3": 4, "B4": 9, "B5": 6}
    assert n2 == {"B1": None, "B2": "B1", "B3": "B1", "B4": "B2", "B5": "B3"}
    print("[OK] Extra STA tie-break:", c2, n2)


if __name__ == "__main__":
    runVerifications()
