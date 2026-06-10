#!/usr/bin/env python3

import logging
import os
import time
from dataclasses import dataclass

import requests


@dataclass(frozen=True)
class Config:
    api_url: str
    api_token: str | None
    cpu_threshold: float
    request_timeout: int


def load_config() -> Config:
    return Config(
        api_url=os.environ["HOMELAB_ALERT_API_URL"],
        api_token=os.getenv("HOMELAB_ALERT_API_TOKEN"),
        cpu_threshold=float(os.getenv("CPU_THRESHOLD", "95")),
        request_timeout=int(os.getenv("REQUEST_TIMEOUT", "10")),
    )


def read_cpu_snapshot() -> tuple[int, int]:
    with open("/proc/stat", "r", encoding="utf-8") as stat_file:
        values = stat_file.readline().split()

    if not values or values[0] != "cpu":
        raise RuntimeError("Could not read CPU statistics")

    cpu_values = [int(value) for value in values[1:]]

    idle_time = cpu_values[3] + cpu_values[4]
    total_time = sum(cpu_values)

    return idle_time, total_time


def get_cpu_usage() -> float:
    idle_before, total_before = read_cpu_snapshot()
    time.sleep(1)
    idle_after, total_after = read_cpu_snapshot()

    idle_delta = idle_after - idle_before
    total_delta = total_after - total_before

    if total_delta <= 0:
        raise RuntimeError("Invalid CPU measurement")

    usage = 100 * (total_delta - idle_delta) / total_delta
    return round(usage, 1)


def send_alert(config: Config) -> None:
    headers = {
        "Content-Type": "application/json",
    }

    if config.api_token:
        headers["Authorization"] = f"Bearer {config.api_token}"

    payload = {
        "text": f"Homelab: CPU Exceeded threshold - +{config.cpu_threshold:.0f}%",
        "type": "WARNING",
    }

    response = requests.post(
        config.api_url,
        json=payload,
        headers=headers,
        timeout=config.request_timeout,
    )

    response.raise_for_status()


def main() -> None:
    logging.basicConfig(
        level=logging.INFO,
        format="%(asctime)s %(levelname)s %(message)s",
    )

    config = load_config()
    cpu_usage = get_cpu_usage()

    logging.info("CPU usage measured at %.1f%%", cpu_usage)

    if cpu_usage < config.cpu_threshold:
        logging.info("CPU usage is below threshold %.1f%%", config.cpu_threshold)
        return

    logging.warning(
        "CPU threshold exceeded: %.1f%% >= %.1f%%",
        cpu_usage,
        config.cpu_threshold,
    )

    send_alert(config)
    logging.info("Alert sent to homelab API")


if __name__ == "__main__":
    main()