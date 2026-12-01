import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  calculateSmartFitMetrics,
  getSmartDisplayModeData,
  getSmartQuizRecommendation,
} from './coterLogic';

test('buildWhatsAppUrl encodes official number and selected series + color', () => {
  const url = buildWhatsAppUrl('COTER Premium Series', 'Biru Navy');
  assert.ok(url.startsWith('https://wa.me/6289525919988?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('COTER Premium Series'));
  assert.ok(decoded.includes('Biru Navy'));
});

test('getSmartQuizRecommendation recommends COTER Exclusive when rideable mobility is selected', () => {
  const rec = getSmartQuizRecommendation({
    travelStyle: 'executive',
    mobilityNeed: 'rideable',
    colorMood: 'bold_luxury',
  });
  assert.equal(rec.series.id, 'exclusive');
  assert.equal(rec.recommendedColorId, 'grey');
  assert.ok(rec.whatsappUrl.includes('6289525919988'));
});

test('getSmartQuizRecommendation recommends COTER Premium when pull/maps priority is selected', () => {
  const rec = getSmartQuizRecommendation({
    travelStyle: 'efficient',
    mobilityNeed: 'maps_pull',
    colorMood: 'expressive_bright',
  });
  assert.equal(rec.series.id, 'premium');
  assert.equal(rec.recommendedColorId, 'silver');
});

test('getSmartDisplayModeData returns IATA battery specs in battery mode', () => {
  const data = getSmartDisplayModeData('battery');
  assert.equal(data.mode, 'battery');
  assert.ok(data.badgeText.includes('100 Wh'));
  assert.ok(data.primaryMetricValue.includes('92.4 Wh'));
});

test('calculateSmartFitMetrics clamps rider height between 155 and 185 cm', () => {
  const low = calculateSmartFitMetrics('rider', 140);
  const high = calculateSmartFitMetrics('rider', 200);
  assert.equal(low.riderHeightCm, 155);
  assert.equal(high.riderHeightCm, 185);
  assert.ok(high.premiumClearanceStatus.includes('IATA'));
  assert.ok(high.exclusiveClearanceStatus.includes('100 Wh'));
});
