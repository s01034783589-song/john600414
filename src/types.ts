export interface MultilingualText {
  ko: string;
  en: string;
}

export interface Project {
  id: number;
  name: MultilingualText;
  client: MultilingualText;
  period: string;
  image: string;
}

export interface HistoryItem {
  year: string;
  monthDay: string;
  description: MultilingualText;
}

export interface CompanyInfo {
  name: MultilingualText;
  ceo: MultilingualText;
  headOffice: MultilingualText;
  contact: string;
  fax: string;
  establishmentDate: MultilingualText;
  businessRegistration: MultilingualText[];
  mission: MultilingualText;
}
