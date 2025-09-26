"use client";

import { useMemo, useState } from "react";
import { leases, parties, properties } from "../data/sample-data";

export type SearchResultType = "Property" | "Lease" | "Party";

export type SearchResult = {
  id: string;
  type: SearchResultType;
  title: string;
  subtitle?: string;
};

export const useGlobalSearch = () => {
  const [query, setQuery] = useState("");

  const results = useMemo<SearchResult[]>(() => {
    if (!query.trim()) {
      return [];
    }
    const lower = query.toLowerCase();

    const propertyMatches: SearchResult[] = properties
      .filter(
        (property) =>
          property.code.toLowerCase().includes(lower) || property.address.toLowerCase().includes(lower)
      )
      .map((property) => ({
        id: property.id,
        type: "Property",
        title: `${property.code} – ${property.address}`,
        subtitle: property.type
      }));

    const leaseMatches: SearchResult[] = leases
      .filter((lease) =>
        [lease.id, lease.propertyCode].some((field) => field.toLowerCase().includes(lower))
      )
      .map((lease) => ({
        id: lease.id,
        type: "Lease",
        title: `Lease ${lease.id}`,
        subtitle: lease.propertyCode
      }));

    const partyMatches: SearchResult[] = parties
      .filter((party) => party.name.toLowerCase().includes(lower))
      .map((party) => ({
        id: party.id,
        type: "Party",
        title: party.name,
        subtitle: party.type
      }));

    return [...propertyMatches, ...leaseMatches, ...partyMatches];
  }, [query]);

  return {
    query,
    setQuery,
    results
  };
};
