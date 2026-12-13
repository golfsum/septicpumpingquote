"use client";

import { useState } from "react";
import { trackClientEvent } from "@/lib/attribution/client";

export function MaintenanceReminder() {
  const [date, setDate] = useState("");
  const [error, setError] = useState(false);

  function download() {
    const now = new Date();
    const localToday = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < localToday) {
      setError(true);
      return;
    }
    const day = date.replace(/-/g, "");
    const calendar = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Septic Pumping Quote//Service Planner//EN",
      "BEGIN:VEVENT", "UID:service-" + day + "@septicpumpingquote.com",
      "DTSTAMP:" + now.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""),
      "DTSTART;VALUE=DATE:" + day, "SUMMARY:Review septic service records",
      "DESCRIPTION:Check service history and call to plan the next inspection.",
      "URL:https://www.septicpumpingquote.com/tools/septic-maintenance-schedule",
      "BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", "DESCRIPTION:Review septic service tomorrow",
      "END:VALARM", "END:VEVENT", "END:VCALENDAR", "",
    ].join("\r\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([calendar], { type: "text/calendar;charset=utf-8" }));
    link.download = "septic-service-" + day + ".ics";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    trackClientEvent("maintenance_calendar_download");
  }

  return (
    <section className="mt-8 rounded-xl border border-teal-100 bg-teal-50 p-5">
      <h2 className="text-xl font-bold">Set a maintenance reminder</h2>
      <p className="my-3 text-sm text-teal-950">Choose a date to review your service records, then open the downloaded file in your calendar. This adds a one-time reminder. It does not book a visit.</p>
      <form className="flex flex-wrap items-end gap-3" onSubmit={(e) => { e.preventDefault(); download(); }}>
        <label className="text-sm font-semibold">Review date
          <input required type="date" value={date} onChange={(e) => { setDate(e.target.value); setError(false); }} className="mt-1 block h-11 rounded-md border border-teal-300 bg-white px-3 text-base" />
        </label>
        <button type="submit" className="rounded-md bg-teal-700 px-4 py-3 text-sm font-semibold text-white hover:bg-teal-800">Download calendar file</button>
      </form>
      {error && <p role="alert" className="mt-2 text-red-800">Choose today or a future date.</p>}
    </section>
  );
}
