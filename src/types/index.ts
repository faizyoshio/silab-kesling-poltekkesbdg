export type EquipmentCategory =
  | 'Semua'
  | 'Lab Kimia'
  | 'Lab Fisika'
  | 'Lab Mikrobiologi'
  | 'Lab Vektor'
  | 'Lab Parasitologi'
  | 'Workshop';

export interface Equipment {
  id: string;
  name: string;
  slug: string;
  keywords?: string;
  inquiryOnly?: boolean;
  category: Exclude<EquipmentCategory, 'Semua'>;
  capacity_spec?: string;
  material?: string;
  brand_model?: string;         // Merk & Model Alat
  measurement_range?: string;   // Rentang Pengukuran / Kapasitas Kerja
  accuracy_resolution?: string; // Ketelitian / Resolusi / Batas Toleransi
  standard_method?: string;     // Standar Rujukan (SNI / Permenkes / APHA)
  power_calibration?: string;   // Catu Daya & Persyaratan Kalibrasi
  function_desc: string;
  sop_notes?: string;
  location?: string;
  total_stock?: number;
  available_stock?: number;
  status: 'Tersedia' | 'Terbatas' | 'Maintenance' | 'Perlu konfirmasi';
  image_url?: string;
  photo_source?: string;
  photo_verified?: boolean;
  created_at?: string;
}

export interface CartItem {
  equipment: Equipment;
  quantity: number;
}

export interface BorrowFormData {
  borrower_name: string;
  borrower_nim: string;
  borrower_major: string;
  supervisor_name: string;
  purpose: string;
  borrow_date: string;
  borrow_time: string;
  return_date: string;
  return_time: string;
  notes: string;
}

export interface BorrowRequestRecord extends BorrowFormData {
  id?: string;
  items: {
    equipment_id: string;
    name: string;
    capacity_spec?: string;
    quantity: number;
  }[];
  status: string;
  created_at?: string;
}

export interface LabSettings {
  id: number;
  lab_name: string;
  campus_name: string;
  department_name: string;
  whatsapp_number: string;
  admin_name: string;
  operating_hours: string;
  logo_url: string;
}
