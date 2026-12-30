import type { EnquiryPayload, FeeBasis } from '../types/academy';

export const ALLOWED_FEE_BASES: readonly FeeBasis[] = [
  'unspecified',
  'per month',
  'one-time',
  'per course',
] as const;

export function formatCourseFee(feeAmount: string, feeBasis: FeeBasis): string {
  const cleanAmount = feeAmount.trim();
  if (!cleanAmount) return 'Fee available on enquiry';
  if (feeBasis === 'unspecified') return cleanAmount;
  return `${cleanAmount} ${feeBasis}`;
}

export function isSafeAssetUrl(url: string): boolean {
  const trimmed = url.trim();
  if (trimmed === '') return true;
  if (trimmed.length > 500) return false;
  if (/^https:\/\//i.test(trimmed)) return true;
  if (/^http:\/\/localhost(?::\d+)?\//i.test(trimmed)) return true;
  if (/^\/[a-zA-Z0-9_\-./]+$/.test(trimmed)) return true;
  return false;
}

export function formatWhatsAppUrl(rawNumber: string, prefillText?: string): string {
  const digits = rawNumber.replace(/\D/g, '');
  const base = `https://wa.me/${digits}`;
  if (!prefillText || !prefillText.trim()) return base;
  return `${base}?text=${encodeURIComponent(prefillText.trim())}`;
}

export interface ValidationErrors {
  name?: string;
  contact?: string;
  course?: string;
  message?: string;
}

export function validateEnquiryForm(input: EnquiryPayload): ValidationErrors {
  const errors: ValidationErrors = {};
  const name = input.name.trim();
  const contact = input.contact.trim();
  const message = input.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  } else if (name.length > 120) {
    errors.name = 'Name must be 120 characters or fewer.';
  }

  if (contact.length < 5) {
    errors.contact = 'Please provide a valid phone number, WhatsApp number, or email.';
  } else if (contact.length > 140) {
    errors.contact = 'Contact information must be 140 characters or fewer.';
  }

  if (message.length < 10) {
    errors.message = 'Please share a brief message (at least 10 characters).';
  } else if (message.length > 2000) {
    errors.message = 'Message must be 2,000 characters or fewer.';
  }

  return errors;
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'RK';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function sanitizeSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}
