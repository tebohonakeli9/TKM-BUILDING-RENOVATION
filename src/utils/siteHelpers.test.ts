import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildLightboxSlides,
  buildWhatsAppQuoteUrl,
  computeSectionScrollProgress,
  easeVideoTime,
  formatSouthAfricaTelHref,
  getServiceGallerySlides,
  isConfigured,
  shouldCommitVideoTime,
  validateQuoteForm,
} from './siteHelpers';
import { CONFIG } from '../config/siteConfig';

test('computeSectionScrollProgress clamps between 0 and 1', () => {
  assert.equal(computeSectionScrollProgress(100, 3600, 900), 0);
  assert.equal(computeSectionScrollProgress(0, 3600, 900), 0);
  assert.equal(computeSectionScrollProgress(-1350, 3600, 900), 0.5);
  assert.equal(computeSectionScrollProgress(-2700, 3600, 900), 1);
  assert.equal(computeSectionScrollProgress(-4000, 3600, 900), 1);
});

test('easeVideoTime and shouldCommitVideoTime behave smoothly with 0.03s threshold', () => {
  const eased = easeVideoTime(0, 10, 0.15);
  assert.equal(eased, 1.5);
  assert.equal(shouldCommitVideoTime(1.0, 1.02, 0.03), false);
  assert.equal(shouldCommitVideoTime(1.0, 1.04, 0.03), true);
});

test('validateQuoteForm catches empty fields and accepts valid South African details', () => {
  const invalid = validateQuoteForm({
    name: ' ',
    phone: '123',
    service: '',
    area: '',
    message: '',
  });
  assert.ok(invalid.name);
  assert.ok(invalid.phone);
  assert.ok(invalid.service);
  assert.ok(invalid.area);

  const valid = validateQuoteForm({
    name: 'Thabo Mokoena',
    phone: '064 735 4923',
    service: 'Bricklaying',
    area: 'Phuthaditjhaba',
    message: 'Boundary wall and garage',
  });
  assert.deepEqual(valid, {});
});

test('buildWhatsAppQuoteUrl formats wa.me link with encoded details', () => {
  const url = buildWhatsAppQuoteUrl('27647354923', {
    name: 'Lerato',
    phone: '0787961963',
    service: 'Tiling',
    area: 'Mokodumela',
    message: '3 bedrooms',
  });
  assert.ok(url.startsWith('https://wa.me/27647354923?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.match(decoded, /Name: Lerato/);
  assert.match(decoded, /Service: Tiling/);
  assert.match(decoded, /Area: Mokodumela/);
  assert.match(decoded, /Details: 3 bedrooms/);
});

test('formatSouthAfricaTelHref and isConfigured handle numbers and blank config', () => {
  assert.equal(formatSouthAfricaTelHref('0647354923'), 'tel:+27647354923');
  assert.equal(formatSouthAfricaTelHref('078 796 1963'), 'tel:+27787961963');
  assert.equal(isConfigured(''), false);
  assert.equal(isConfigured('mncoshetm@gmail.com'), true);
});

test('buildLightboxSlides collects all uploaded service images with valid paths', () => {
  const slides = buildLightboxSlides(CONFIG.services);
  assert.equal(slides.length, 42);
  assert.ok(slides.every((slide) => slide.src.startsWith('/assets/aistudio/')));
});

test('getServiceGallerySlides returns all images belonging to the chosen service only', () => {
  const brickSlides = getServiceGallerySlides(CONFIG.services, 'bricklaying');
  assert.equal(brickSlides.length, 5);
  assert.ok(brickSlides.every((s) => s.serviceId === 'bricklaying'));

  const tilingSlides = getServiceGallerySlides(CONFIG.services, 'tiling');
  assert.equal(tilingSlides.length, 6);
  assert.ok(tilingSlides.every((s) => s.serviceId === 'tiling'));

  const weldingSlides = getServiceGallerySlides(CONFIG.services, 'welding');
  assert.equal(weldingSlides.length, 6);
  assert.ok(weldingSlides.every((s) => s.serviceId === 'welding'));

  const ceilingSlides = getServiceGallerySlides(CONFIG.services, 'ceiling-installation');
  assert.equal(ceilingSlides.length, 4);
  assert.ok(ceilingSlides.every((s) => s.serviceId === 'ceiling-installation'));
  assert.equal(
    ceilingSlides[0]?.src,
    '/assets/aistudio/file_000000004ddc8211b9128640a6145ac4_1b548694.png'
  );

  assert.deepEqual(getServiceGallerySlides(CONFIG.services, 'plumbing'), []);
  assert.deepEqual(getServiceGallerySlides(CONFIG.services, null), []);
});
