import { describe, expect, it } from 'vitest';
import {
  type Consultation,
  isEmail,
  normalizeSaudiMobile,
  parseArea,
  toAsciiDigits,
  validateConsultationStep,
  validateInquiry,
  validateQuickRequest,
} from '@/lib/validation';

describe('Saudi mobile numbers', () => {
  it.each([
    ['0501234567'],
    ['501234567'],
    ['+966501234567'],
    ['00966501234567'],
    ['966501234567'],
    ['+966 050 123 4567'],
    ['050-123-4567'],
    ['٠٥٠١٢٣٤٥٦٧'],
    ['۰۵۰۱۲۳۴۵۶۷'],
  ])('accepts %s', (input) => {
    expect(normalizeSaudiMobile(input)).toBe('+966501234567');
  });

  it.each([[''], ['050123456'], ['05012345678'], ['0112345678'], ['+971501234567'], ['05o1234567'], ['<script>']])('rejects %j', (input) => {
    expect(normalizeSaudiMobile(input)).toBeNull();
  });
});

describe('other fields', () => {
  it('reads Arabic digits', () => expect(toAsciiDigits('١٢٣ و ۴۵')).toBe('123 و 45'));

  it('checks email shape', () => {
    expect(isEmail('name@example.com')).toBe(true);
    expect(isEmail(' name@example.com ')).toBe(true);
    expect(isEmail('name@example')).toBe(false);
    expect(isEmail('name example.com')).toBe(false);
  });

  it('parses areas', () => {
    expect(parseArea('450')).toBe(450);
    expect(parseArea('1,850')).toBe(1850);
    expect(parseArea('٤٥٠')).toBe(450);
    expect(parseArea('١٬٨٥٠٫٥')).toBe(1850.5);
    expect(parseArea('0')).toBeNull();
    expect(parseArea('-5')).toBeNull();
    expect(parseArea('450 متر')).toBeNull();
    expect(parseArea('99999999')).toBeNull();
  });
});

describe('forms', () => {
  it('requires name, mobile and city on the quick request', () => {
    expect(validateQuickRequest({ name: ' ', mobile: '', type: 'villa', city: '', message: '' })).toEqual({
      name: 'required',
      mobile: 'required',
      city: 'required',
    });
    expect(validateQuickRequest({ name: 'x', mobile: '0501234567', type: 'villa', city: 'x', message: '' })).toEqual({});
  });

  it('checks the inquiry form', () => {
    expect(validateInquiry({ name: 'x', email: 'bad', mobile: '123', topic: 'general', message: 'short' })).toEqual({
      email: 'email',
      mobile: 'mobile',
      message: 'tooShort',
    });
    expect(validateInquiry({ name: 'x', email: 'a@b.sa', mobile: '', topic: 'general', message: 'a long enough message' })).toEqual({});
  });

  it('checks each consultation step', () => {
    const empty: Consultation = {
      type: '',
      state: '',
      city: '',
      district: '',
      area: 'abc',
      services: [],
      timing: '',
      name: '',
      mobile: '',
      email: 'x',
      notes: '',
      consent: false,
    };
    expect(validateConsultationStep('project', empty)).toEqual({ type: 'pick', state: 'pick' });
    expect(validateConsultationStep('site', empty)).toEqual({ city: 'pick', area: 'area' });
    expect(validateConsultationStep('services', empty)).toEqual({ services: 'pick', timing: 'pick' });
    expect(validateConsultationStep('contact', empty)).toEqual({ name: 'required', mobile: 'required', email: 'email', consent: 'consent' });
    expect(validateConsultationStep('review', empty)).toEqual({});
  });
});
