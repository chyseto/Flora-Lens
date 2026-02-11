
export interface AnimalInfo {
  name: string;
  scientificName: string;
  type: string;
  habitat: string;
  facts: string[];
  conservationStatus: string;
  isAnimal: boolean;
}

export interface AnalysisState {
  loading: boolean;
  error: string | null;
  result: AnimalInfo | null;
  imagePreview: string | null;
}
