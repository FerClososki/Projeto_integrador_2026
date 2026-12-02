const assert = require('node:assert/strict');
const fs = require('node:fs');
const { test } = require('node:test');
const ts = require('typescript');
require.extensions['.ts'] = (module, filename) => {
  module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  }).outputText, filename);
};
const { getHelpAnswer } = require('../src/services/mascotHelpService.ts');
test('explica cupons com acentos e letras maiúsculas', () => {
  assert.match(getHelpAnswer('COMO USAR CUPONS?'), /BRINCAR5/);
  assert.match(getHelpAnswer('Qual é o código do cupom?'), /FRETEGRATIS/);
});
test('não inventa entrega, reembolso ou resposta fora do domínio', () => {
  assert.match(getHelpAnswer('Quando meu pedido chega?'), /não informa prazo/);
  assert.match(getHelpAnswer('Como cancelar meu pedido?'), /Não encontrei uma política/);
  assert.match(getHelpAnswer('Qual a capital da França?'), /Não consegui identificar/);
});
test('descreve pagamento como demonstração e frete configurado', () => {
  assert.match(getHelpAnswer('Como pagar com Pix?'), /não são cobranças reais/);
  assert.match(getHelpAnswer('Qual o frete?'), /15,00/);
  assert.match(getHelpAnswer('Qual o frete?'), /25,00/);
});
test('não confunde contagem da sacola com pedidos', () => {
  assert.match(getHelpAnswer('Como funciona a sacola?'), /soma as unidades/);
});
