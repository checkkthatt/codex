export type MergeFields = {
  property_code: string;
  property_address: string;
  landlord_name: string;
  landlord_address: string;
  tenant_name: string;
  tenant_address: string;
  rent: string;
  start_date: string;
  end_date: string;
};

export type TemplateDocument = {
  id: string;
  name: string;
  uploadedAt: string;
  fields: Array<keyof MergeFields>;
};

export const mergeDocument = async (template: TemplateDocument, fields: MergeFields) => {
  console.info("Merging document", template, fields);
  return new Blob();
};

export const detectFields = async (file: File): Promise<Array<keyof MergeFields>> => {
  console.info("Detecting fields for", file.name);
  return [
    "property_code",
    "property_address",
    "landlord_name",
    "tenant_name",
    "rent",
    "start_date",
    "end_date"
  ];
};
