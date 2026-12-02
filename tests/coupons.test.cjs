const assert = require('node:assert/strict');
const fs = require('node:fs');
const { test } = require('node:test');
const ts = require('typescript');

require.extensions['.ts'] = (module, filename) => {
  const source = fs.readFileSync(filename, 'utf8');
  module._compile(ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText, filename);
};

const { findCoupon, getCouponError, calculateCouponDiscount } = require('../src/utils/coupons.ts');
const { calculateShipping, calculatePixDiscount } = require('../src/utils/pricing.ts');
const freeShipping = findCoupon('FRETEGRATIS');
const discountCoupon = findCoupon('BRINCAR5');

test('frete acompanha o CEP mesmo sem consulta de endereço ou com UF antiga', () => {
  for (const cep of ['80000-000', '80010000', '87999999']) {
    assert.equal(calculateShipping('', 150, false, cep), 15);
    assert.equal(calculateShipping('SP', 150, false, cep), 15);
  }
  for (const cep of ['01001000', '79999999', '88000000', '90010000']) {
    assert.equal(calculateShipping('PR', 150, false, cep), 25);
  }
  assert.equal(calculateShipping(' pr ', 150, false), 15);
  assert.equal(calculateShipping('', 150, true, '80010000'), 0);
  assert.equal(calculateShipping('', 150, true, '01001000'), 0);
  assert.equal(calculateShipping('', 99, true, '80010000'), 15);
});

test('frete grátis rejeita valores inferiores a R$ 100, inclusive com frete', () => {
  for (const subtotal of [0, 75, 99.99]) {
    assert.match(getCouponError(freeShipping, subtotal), /100/);
    assert.equal(calculateShipping('SP', subtotal, true), 25);
    assert.equal(calculateShipping('PR', subtotal, true), 15);
  }
});

test('frete grátis aceita exatamente R$ 100 e valores superiores', () => {
  for (const subtotal of [100, 100.01, 200]) {
    assert.equal(getCouponError(freeShipping, subtotal), null);
    assert.equal(calculateShipping('SP', subtotal, true), 0);
    assert.equal(calculateShipping('PR', subtotal, true), 0);
  }
  assert.equal(calculateShipping('SP', 200, false), 25);
});

test('reduzir a sacola abaixo do mínimo invalida o benefício', () => {
  assert.equal(getCouponError(freeShipping, 120), null);
  assert.notEqual(getCouponError(freeShipping, 90), null);
  assert.equal(calculateShipping('SP', 90, true), 25);
});

test('códigos aceitam espaços e minúsculas e o cupom anterior é removido', () => {
  assert.equal(findCoupon('  brincar5 '), discountCoupon);
  assert.equal(findCoupon(' fretegratis '), freeShipping);
  assert.equal(findCoupon('TOYMANIA10'), undefined);
  assert.equal(findCoupon('INVALIDO'), undefined);
});

test('BRINCAR5 desconta 5% somente dos produtos com arredondamento em centavos', () => {
  assert.equal(getCouponError(discountCoupon, 0), 'Adicione produtos à sacola antes de aplicar um cupom.');
  assert.equal(calculateCouponDiscount(discountCoupon, 0), 0);
  assert.equal(calculateCouponDiscount(discountCoupon, 100), 5);
  assert.equal(calculateCouponDiscount(discountCoupon, 59.90), 3);
  assert.equal(calculateCouponDiscount(freeShipping, 100), 0);
  assert.equal(calculateCouponDiscount(null, 100), 0);
});

test('Pix incide sobre os produtos após o cupom, sem descontar o frete', () => {
  const subtotal = 100;
  const couponDiscount = calculateCouponDiscount(discountCoupon, subtotal);
  const shipping = calculateShipping('SP', subtotal, false);
  const pixDiscount = calculatePixDiscount(subtotal - couponDiscount);
  assert.equal(pixDiscount, 9.50);
  assert.equal(subtotal - couponDiscount + shipping, 120);
  assert.equal(subtotal - couponDiscount + shipping - pixDiscount, 110.50);
});
