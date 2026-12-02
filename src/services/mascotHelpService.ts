import { coupons } from '../data/coupons';
import { calculateShipping, calculatePixDiscount } from '../utils/pricing';
import { formatCurrency } from '../utils/currency';

const normalize = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export function getHelpAnswer(question: string): string {
  const text = normalize(question).trim();
  if (/\b(troca|trocar|devolucao|devolver|reembolso|cancelar|cancelamento|garantia)\b/.test(text)) {
    return 'Não encontrei uma política de trocas, cancelamento ou reembolso cadastrada no aplicativo. Não consigo confirmar prazos nem realizar essas ações por aqui.';
  }
  if (/\b(prazo|dias|chega|chegar|rastreio|rastrear|atraso|atrasado|entrega)\b/.test(text)) {
    return 'O aplicativo não informa prazo de entrega nem rastreamento real. Você pode consultar os pedidos na aba Pedidos, mas eu não consigo confirmar quando uma compra chegará.';
  }
  if (/\b(cupom|cupons|codigo|fretegratis|brincar5)\b/.test(text)) {
    return 'Os cupons cadastrados são:\n' + coupons.map(coupon => coupon.code + ': ' + coupon.description).join('\n') + '\nCopie o código no Início e aplique na tela de pagamento. É permitido um cupom por pedido. Se não funcionar, confira o código e o valor mínimo indicado.';
  }
  if (/\b(frete|envio)\b/.test(text)) {
    return 'O frete configurado é ' + formatCurrency(calculateShipping('PR', 0, false)) + ' para o Paraná e ' + formatCurrency(calculateShipping('SP', 0, false)) + ' para os demais estados. O cupom FRETEGRATIS zera o frete a partir de R$ 100,00 em produtos. Confira o total no checkout com seu endereço preenchido.';
  }
  if (/\b(pix|pagamento|pagar|cartao|credito|debito|boleto|parcelas|parcelar)\b/.test(text)) {
    return 'O checkout oferece Pix e cartões de demonstração. No Pix, o desconto configurado é de ' + calculatePixDiscount(100) + '% sobre os produtos após o cupom. Os pagamentos são de demonstração; não são cobranças reais. Não há boleto nem regras de parcelamento cadastradas.';
  }
  if (/\b(pedido|pedidos)\b/.test(text)) {
    return 'Abra a aba Pedidos para ver os pedidos registrados e seus status. Depois de finalizar uma compra, você também pode tocar em Acompanhar Pedido. Eu explico o caminho, mas não consulto nem altero pedidos nesta conversa.';
  }
  if (/\b(sacola|carrinho|quantidade|remover|excluir)\b/.test(text)) {
    return 'Abra a sacola pelo ícone no topo ou pela aba Sacola. Use + e − para ajustar as quantidades e a lixeira para remover um produto. O limite é de 5 unidades por produto. O número no ícone soma as unidades da sacola, não os pedidos.';
  }
  if (/\b(comprar|compra|finalizar)\b/.test(text)) {
    return 'Escolha um brinquedo, abra os detalhes e toque em Adicionar à Sacola. Na Sacola, confira as quantidades e toque em Finalizar Compra. Preencha o endereço e escolha a forma de pagamento de demonstração para concluir.';
  }
  if (/\b(favorito|favoritos|coracao)\b/.test(text)) {
    return 'Toque no coração do brinquedo para adicionar ou remover dos favoritos. Para ver a lista, abra Perfil e depois Lista de Favoritos.';
  }
  if (/\b(endereco|enderecos|cep)\b/.test(text)) {
    return 'No Perfil, toque em Meus Endereços para gerenciar seus endereços. Confira também o endereço na finalização da compra. Não é necessário enviar seus dados pessoais nesta conversa.';
  }
  if (/\b(senha|login|cadastro|cadastrar|conta)\b/.test(text)) {
    return 'Na tela de login, escolha o cadastro para criar uma conta. O formulário pede nome, e-mail e senha de pelo menos 6 caracteres, com confirmação. Não há recuperação de senha implementada. Nunca envie sua senha no chat.';
  }
  if (/\b(buscar|busca|pesquisar|encontrar|categorias|categoria)\b/.test(text)) {
    return 'Digite o nome de um brinquedo na busca do Início e pressione pesquisar no teclado. Em Categorias, escolha um filtro, como Bonecas, ou Todas para ver o catálogo sem filtro de categoria.';
  }
  if (/\b(promocao|promocoes|oferta|ofertas)\b/.test(text)) {
    return 'No Início, toque em Aproveitar no banner de 40% OFF para abrir as ofertas especiais. Nessa seleção, o desconto já está aplicado ao preço exibido.';
  }
  if (/\b(idade|material|preco|custa|brinquedo|brinquedos|boneca|bonecas)\b/.test(text)) {
    return 'Para confirmar preço, material e idade recomendada de um brinquedo, abra os detalhes dele no catálogo. Minha ajuda automática ainda não compara produtos nem recomenda por idade; use as informações da ficha do produto.';
  }
  if (/^(oi|ola|bom dia|boa tarde|boa noite|obrigad[oa]|valeu)[!. ]*$/.test(text)) {
    return 'Olá! Posso ajudar com busca, sacola, cupons, frete, pagamentos de demonstração e pedidos. Sobre qual assunto você quer saber?';
  }
  return 'Não consegui identificar uma resposta segura para essa pergunta. Minha ajuda é automática e limitada às funções da loja. Você pode perguntar, por exemplo: “Como usar cupons?” ou “Como ver meus pedidos?”.';
}
