'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const invoice = require('../lib/invoice');
const pricing = require('../lib/pricing');

function item(id, name, price, qty, hsn) {
  return { id, name, sku: 'SKU-' + id, price, qty, hsn, gstRate: null };
}

const cases = [
  {
    name: 'invoice matches checkout for order #1001 mixed 5% and 12% HSN lines',
    order: {
      id: 1001,
      coupon: '',
      items: [
        item(2, 'Unpolished Toor Dal', 640, 1, '0713'),
        item(6, 'A2 Gir Cow Ghee', 450, 1, '0405')
      ]
    },
    expected: { subtotal: 1090, discount: 0, tax: 86, cgst: 43, sgst: 43, total: 1176 },
    expectedRates: [5, 12]
  },
  {
    name: 'invoice matches checkout for order #1002 SAVE10',
    order: {
      id: 1002,
      coupon: 'SAVE10',
      items: [
        item(1, 'Indrayani Basmati Rice', 640, 1, '1006'),
        item(4, 'Sunflower Oil', 190, 2, '1512')
      ]
    },
    expected: { subtotal: 1020, discount: 102, tax: 45.9, cgst: 22.95, sgst: 22.95, total: 963.9 },
    expectedRates: [5, 5]
  },
  {
    name: 'invoice matches checkout for order #1004 SAVE10 at the ₹150 cap',
    order: {
      id: 1004,
      coupon: 'SAVE10',
      items: [item(5, 'Groundnut Oil', 1120, 2, '1508')]
    },
    expected: { subtotal: 2240, discount: 150, tax: 104.5, cgst: 52.25, sgst: 52.25, total: 2194.5 },
    expectedRates: [5]
  },
  {
    name: 'invoice matches checkout for order #1008 all 18% lines without a coupon',
    order: {
      id: 1008,
      coupon: '',
      items: [
        item(8, 'Assam CTC Masala Chai', 140, 1, '0902'),
        item(12, 'Kokum Sherbet Concentrate', 180, 2, '2106')
      ]
    },
    expected: { subtotal: 500, discount: 0, tax: 90, cgst: 45, sgst: 45, total: 590 },
    expectedRates: [18, 18]
  }
];

for (const scenario of cases) {
  test(scenario.name, () => {
    const invoiceFigures = invoice.computeInvoiceFigures(scenario.order);
    const checkoutFigures = pricing.computeTotals(scenario.order.items, scenario.order.coupon);

    const invoiceTotals = {
      subtotal: invoiceFigures.subtotal,
      discount: invoiceFigures.discount,
      tax: invoiceFigures.tax,
      cgst: invoiceFigures.cgst,
      sgst: invoiceFigures.sgst,
      total: invoiceFigures.total
    };
    const checkoutTotals = {
      subtotal: checkoutFigures.subtotal,
      discount: checkoutFigures.discount,
      tax: checkoutFigures.tax,
      cgst: checkoutFigures.cgst,
      sgst: checkoutFigures.sgst,
      total: checkoutFigures.total
    };

    assert.deepEqual(invoiceTotals, scenario.expected);
    assert.deepEqual(checkoutTotals, scenario.expected);
    assert.deepEqual(
      invoiceFigures.rows.map(function (row) { return row.gstPercent; }),
      scenario.expectedRates
    );
  });
}
