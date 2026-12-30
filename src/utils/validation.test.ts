import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatCourseFee,
  formatWhatsAppUrl,
  getInitials,
  isSafeAssetUrl,
  sanitizeSlug,
  validateEnquiryForm,
} from './validation';

test('formatCourseFee keeps unspecified basis without inventing monthly or one-time', () => {
  assert.equal(formatCourseFee('2,500 BDT', 'unspecified'), '2,500 BDT');
  assert.equal(formatCourseFee('3,000 BDT', 'per month'), '3,000 BDT per month');
  assert.equal(formatCourseFee('2,000 BDT', 'one-time'), '2,000 BDT one-time');
  assert.equal(formatCourseFee('  ', 'unspecified'), 'Fee available on enquiry');
});

test('isSafeAssetUrl allows safe paths and https URLs while rejecting dangerous protocols', () => {
  assert.equal(isSafeAssetUrl(''), true);
  assert.equal(isSafeAssetUrl('/src/assets/images/course.jpg'), true);
  assert.equal(isSafeAssetUrl('https://docs.google.com/forms/d/e/123/viewform'), true);
  assert.equal(isSafeAssetUrl('javascript:alert(1)'), false);
  assert.equal(isSafeAssetUrl('data:text/html,<script>alert(1)</script>'), false);
  assert.equal(isSafeAssetUrl('https://example.com/' + 'a'.repeat(500)), false);
});

test('formatWhatsAppUrl normalizes digits and encodes prefill text', () => {
  assert.equal(formatWhatsAppUrl('+880 1345-717462'), 'https://wa.me/8801345717462');
  assert.equal(
    formatWhatsAppUrl('+880 1345-717462', 'Hello Robo Kids'),
    'https://wa.me/8801345717462?text=Hello%20Robo%20Kids'
  );
});

test('validateEnquiryForm rejects empty/short values and accepts valid enquiries', () => {
  const emptyErrors = validateEnquiryForm({
    enquiryType: 'course',
    name: ' ',
    contact: '12',
    course: 'Robotics',
    message: 'Hi',
  });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.contact);
  assert.ok(emptyErrors.message);

  const validErrors = validateEnquiryForm({
    enquiryType: 'course',
    name: 'Rafiq Hasan',
    contact: '+8801712345678',
    course: 'C++ Programming',
    message: 'I would like to ask about upcoming class timings.',
  });
  assert.deepEqual(validErrors, {});
});

test('getInitials and sanitizeSlug handle real names and titles', () => {
  assert.equal(getInitials('Mohammad Isaba Islam'), 'MI');
  assert.equal(getInitials('Washiq Jahed Yafi'), 'WY');
  assert.equal(getInitials('Fahim Foysal'), 'FF');
  assert.equal(sanitizeSlug('C++ Programming & Robotics!'), 'c-programming-robotics');
});
