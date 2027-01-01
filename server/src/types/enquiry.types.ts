
export interface CreateEnquiryDTO {
  parentName: string;
  email: string;
  phone: string;
  studentName: string;
  grade: string;
  programme: string;
  message?: string;
}

export interface Enquiry extends CreateEnquiryDTO {
  id: string;
  status: 'pending' | 'contacted' | 'enrolled';
  createdAt: string;
}
