"use client";

import { differenceInCalendarDays, isAfter, isBefore, isWithinInterval } from "date-fns";
import { useMemo, useState } from "react";
import {
  leases as seedLeases,
  properties,
  parties,
  rentPayments as seedRentPayments,
  type Lease,
  type LeaseStatus,
  type RentPayment
} from "../data/sample-data";

const calculateStatus = (lease: Lease): LeaseStatus => {
  const now = new Date();
  const start = new Date(lease.startDate);
  const end = new Date(lease.endDate);
  const daysToEnd = differenceInCalendarDays(end, now);

  if (isAfter(start, now)) {
    const gapDays = differenceInCalendarDays(start, now);
    return gapDays > 0 && gapDays <= 30 ? "Gap" : "Upcoming";
  }

  if (isWithinInterval(now, { start, end })) {
    if (daysToEnd <= 30) {
      return "Expiring";
    }
    return "Active";
  }

  if (isBefore(end, now)) {
    return "Gap";
  }

  return "Active";
};

const detectConflicts = (leases: Lease[]) => {
  const sorted = [...leases].sort(
    (a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
  );

  return sorted.reduce<Record<string, LeaseStatus>>((acc, lease, idx) => {
    const computed = calculateStatus(lease);
    if (idx === 0) {
      acc[lease.id] = computed;
      return acc;
    }
    const previous = sorted[idx - 1];
    const currentStart = new Date(lease.startDate);
    const previousEnd = new Date(previous.endDate);

    if (currentStart <= previousEnd) {
      acc[lease.id] = "Overlap";
      acc[previous.id] = "Overlap";
      return acc;
    }

    const gapDays = differenceInCalendarDays(currentStart, previousEnd) - 1;
    if (gapDays >= 1) {
      acc[lease.id] = "Gap";
      return acc;
    }

    acc[lease.id] = computed;
    return acc;
  }, {});
};

export const useLeases = () => {
  const [leaseList, setLeaseList] = useState<Lease[]>(() =>
    seedLeases.map((lease) => ({ ...lease, status: calculateStatus(lease) }))
  );
  const [payments] = useState<RentPayment[]>(seedRentPayments);

  const statusMap = useMemo(() => detectConflicts(leaseList), [leaseList]);

  const leasesWithMeta = useMemo(
    () =>
      leaseList.map((lease, index) => {
        const landlord = parties.find((party) => party.id === lease.landlordId);
        const tenant = parties.find((party) => party.id === lease.tenantId);
        const property = properties.find((prop) => prop.code === lease.propertyCode);

        const paymentSummary = payments.filter((payment) => payment.leaseId === lease.id);

        return {
          ...lease,
          status: statusMap[lease.id] ?? lease.status,
          landlord,
          tenant,
          property,
          paymentSummary
        };
      }),
    [leaseList, payments, statusMap]
  );

  const createLease = (lease: Lease) => {
    setLeaseList((prev) => [...prev, { ...lease, status: calculateStatus(lease) }]);
  };

  const updateLease = (leaseId: string, updates: Partial<Lease>) => {
    setLeaseList((prev) =>
      prev.map((lease) => (lease.id === leaseId ? { ...lease, ...updates } : lease))
    );
  };

  const deleteLease = (leaseId: string) => {
    setLeaseList((prev) => prev.filter((lease) => lease.id !== leaseId));
  };

  const metrics = useMemo(() => {
    const expiring = leasesWithMeta.filter((lease) => lease.status === "Expiring").length;
    const gaps = leasesWithMeta.filter((lease) => lease.status === "Gap").length;
    const overlaps = leasesWithMeta.filter((lease) => lease.status === "Overlap").length;
    const arrears = payments.filter((payment) => payment.status === "Overdue").length;

    return {
      total: leasesWithMeta.length,
      expiring,
      gaps,
      overlaps,
      arrears
    };
  }, [leasesWithMeta, payments]);

  return {
    leases: leasesWithMeta,
    metrics,
    rentPayments: payments,
    createLease,
    updateLease,
    deleteLease
  };
};
