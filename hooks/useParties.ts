"use client";

import { useMemo, useState } from "react";
import { parties as seedParties, type Party } from "../data/sample-data";

export const useParties = () => {
  const [partyList, setPartyList] = useState<Party[]>(seedParties);

  const createParty = (party: Party) => {
    setPartyList((prev) => [...prev, party]);
  };

  const updateParty = (partyId: string, updates: Partial<Party>) => {
    setPartyList((prev) => prev.map((party) => (party.id === partyId ? { ...party, ...updates } : party)));
  };

  const deleteParty = (partyId: string) => {
    setPartyList((prev) => prev.filter((party) => party.id !== partyId));
  };

  const grouped = useMemo(
    () => ({
      landlords: partyList.filter((party) => party.type === "Landlord"),
      tenants: partyList.filter((party) => party.type === "Tenant"),
    }),
    [partyList]
  );

  return {
    parties: partyList,
    grouped,
    createParty,
    updateParty,
    deleteParty
  };
};
