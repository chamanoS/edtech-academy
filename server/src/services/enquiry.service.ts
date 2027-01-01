
import { randomUUID } from 'node:crypto';
import type { CreateEnquiryDTO, Enquiry } from '../types/enquiry.types.js';

// Temporary in-memory storage
const enquiries: Enquiry[] = [];

export function createEnquiry(
  data: CreateEnquiryDTO
): Enquiry {
  const enquiry: Enquiry = {
    id: randomUUID(),
    ...data,
    status: 'pending',
    createdAt: new Date().toISOString()
  };

  enquiries.push(enquiry);

  return enquiry;
}
