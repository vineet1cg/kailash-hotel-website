"use client";

import { useSyncExternalStore } from "react";

type SittingStatus = {
  open: boolean;
  label: string;
};

function getSargasanSittingStatus(now: Date): SittingStatus {
  const istString = now.toLocaleString("en-US", {
    timeZone: "Asia/Kolkata",
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
  });
  const [hStr, mStr] = istString.split(":");
  const minutes = Number(hStr) * 60 + Number(mStr);

  const lunchStart = 11 * 60 + 30;
  const lunchEnd = 16 * 60;
  const dinnerStart = 18 * 60 + 30;
  const dinnerEnd = 23 * 60 + 30;

  if (minutes >= lunchStart && minutes < lunchEnd) {
    return { open: true, label: "Open now · Lunch sitting until 4:00 PM" };
  }
  if (minutes >= dinnerStart && minutes < dinnerEnd) {
    return { open: true, label: "Open now · Dinner sitting until 11:30 PM" };
  }
  if (minutes < lunchStart) {
    return { open: false, label: "Opens at 11:30 AM · Lunch & dinner daily" };
  }
  if (minutes >= lunchEnd && minutes < dinnerStart) {
    return { open: false, label: "Midday break · Reopens at 6:30 PM" };
  }
  return { open: false, label: "Closed for tonight · Opens at 11:30 AM" };
}

const emptySubscribe = () => () => {};

export function OpenStatusBadge() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const status = isClient ? getSargasanSittingStatus(new Date()) : null;

  return (
    <span className="status-pill">
      <span
        className={`status-dot ${
          status ? (status.open ? "status-dot--open" : "status-dot--closed") : ""
        }`}
        aria-hidden="true"
      />
      <span>{status ? status.label : "Open daily · 11:30 AM–4:00 PM & 6:30–11:30 PM"}</span>
    </span>
  );
}
