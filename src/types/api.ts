export interface OTPFieldDetail {
  text: string;
  confidence: number;
  bbox: number[];
}

export interface KTPData {
  province_city: string;
  nik: string;
  birth: string;
  name: string;
  religion: string;
  gender: string;
  marital_status: string;
  job: string;
  citizenship: string;
  blood_type: string;
  created_date: string;
  subdistrict: string;
  address: string;
  occur_until: string;
  created_at: string;
  district: string;
  processing_time: string;
}

export interface KTPDetails {
  province_city: OTPFieldDetail;
  nik: OTPFieldDetail;
  birth: OTPFieldDetail;
  name: OTPFieldDetail;
  religion: OTPFieldDetail;
  gender: OTPFieldDetail;
  marital_status: OTPFieldDetail;
  job: OTPFieldDetail;
  citizenship: OTPFieldDetail;
  blood_type: OTPFieldDetail;
  created_date: OTPFieldDetail;
  subdistrict: OTPFieldDetail;
  address: OTPFieldDetail;
  occur_until: OTPFieldDetail;
  created_at: OTPFieldDetail;
  district: OTPFieldDetail;
  processing_time: OTPFieldDetail;
}

export interface OCRResponse {
  status: string;
  filename: string;
  filepath: string;
  data: KTPData;
  details: KTPDetails;
}
