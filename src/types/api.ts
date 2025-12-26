export interface FieldDetail {
  value: string;
  confidence: number;
  bbox?: number[];
}

export interface FieldsData {
  nik: FieldDetail;
  name: FieldDetail;
  gender: FieldDetail;
  address: FieldDetail;
  rt_rw: FieldDetail;
  village: FieldDetail;
  district: FieldDetail;
  religion: FieldDetail;
  marital_status: FieldDetail;
  occupation: FieldDetail;
  citizenship: FieldDetail;
  province: FieldDetail;
  city: FieldDetail;
  place_of_birth: FieldDetail;
  date_of_birth: FieldDetail;
  blood_type?: FieldDetail;
  expiry_date?: FieldDetail;
}

export interface ValidationError {
  valid: boolean;
  error?: string;
}

export interface ValidationData {
  [key: string]: ValidationError;
}

export interface PerformanceMetrics {
  total_time: number;
  preprocessing_time: number;
  ocr_inference_time: number;
  extraction_time: number;
}

export interface OCRResponse {
  fields: FieldsData;
  validation: ValidationData;
  confidence_score: number;
  performance: PerformanceMetrics;
}
