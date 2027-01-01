
import type { Request, Response } from 'express';
import { createEnquiry } from '../services/enquiry.service.js';
import type { CreateEnquiryDTO } from '../types/enquiry.types.js';

export function submitEnquiry(
  req: Request,
  res: Response
) {
  const {
    parentName,
    email,
    phone,
    studentName,
    grade,
    programme,
    message
  } = req.body as CreateEnquiryDTO;

  // Basic validation
  if (
    !parentName ||
    !email ||
    !phone ||
    !studentName ||
    !grade ||
    !programme
  ) {
    return res.status(400).json({
      status: 'error',
      message: 'Please provide all required enquiry details.'
    });
  }

  const enquiry = createEnquiry({
    parentName,
    email,
    phone,
    studentName,
    grade,
    programme,
    message
  });

  return res.status(201).json({
    status: 'success',
    message: 'Your enquiry has been submitted successfully.',
    data: enquiry
  });
}
