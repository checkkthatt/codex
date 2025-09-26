"use client";

import { addDays, differenceInCalendarDays, parseISO } from "date-fns";
import { useMemo } from "react";
import { leases } from "../data/sample-data";

export type Reminder = {
  id: string;
  leaseId: string;
  type: "Lease Start" | "Lease Expiry" | "Rent Review" | "Break Clause";
  dueDate: string;
  description: string;
  status: "Scheduled" | "Sent" | "Dismissed";
};

export const useReminders = () => {
  const reminderList = useMemo<Reminder[]>(() => {
    return leases.flatMap((lease) => {
      const start = parseISO(lease.startDate);
      const end = parseISO(lease.endDate);
      const review = addDays(start, 180);

      return [
        {
          id: `${lease.id}-start`,
          leaseId: lease.id,
          type: "Lease Start",
          dueDate: lease.startDate,
          description: `Lease for ${lease.propertyCode} commences`,
          status: differenceInCalendarDays(start, new Date()) <= 0 ? "Sent" : "Scheduled"
        },
        {
          id: `${lease.id}-expiry`,
          leaseId: lease.id,
          type: "Lease Expiry",
          dueDate: lease.endDate,
          description: `Lease for ${lease.propertyCode} expires`,
          status: "Scheduled"
        },
        {
          id: `${lease.id}-review`,
          leaseId: lease.id,
          type: "Rent Review",
          dueDate: review.toISOString(),
          description: `Rent review scheduled`,
          status: "Scheduled"
        }
      ];
    });
  }, []);

  const scheduleReminder = (reminder: Reminder) => {
    console.info("Scheduling reminder", reminder);
  };

  const dismissReminder = (reminderId: string) => {
    console.info("Dismissing reminder", reminderId);
  };

  return {
    reminders: reminderList,
    scheduleReminder,
    dismissReminder
  };
};
