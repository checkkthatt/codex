"use client";

import { useMemo, useState } from "react";
import { properties as seedProperties, type Property } from "../data/sample-data";

export const useProperties = () => {
  const [propertyList, setPropertyList] = useState<Property[]>(seedProperties);

  const createProperty = (property: Property) => {
    setPropertyList((prev) => [...prev, property]);
  };

  const updateProperty = (propertyId: string, updates: Partial<Property>) => {
    setPropertyList((prev) =>
      prev.map((property) => (property.id === propertyId ? { ...property, ...updates } : property))
    );
  };

  const deleteProperty = (propertyId: string) => {
    setPropertyList((prev) => prev.filter((property) => property.id !== propertyId));
  };

  const propertyCodes = useMemo(() => propertyList.map((property) => property.code), [propertyList]);

  return {
    properties: propertyList,
    propertyCodes,
    createProperty,
    updateProperty,
    deleteProperty
  };
};
