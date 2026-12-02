export const colors = {
  primary: '#4A90E2',       // Azul principal da logo e botões
  primaryLight: '#E3F2FD',  // Azul bem claro para fundos de cartões
  secondary: '#F5D76E',     // Amarelo suave dos detalhes
  background: '#F8F9FA',    // Fundo das telas
  surface: '#FFFFFF',       // Fundo de cartões e inputs
  text: '#333333',          // Texto principal
  textLight: '#777777',     // Texto secundário
  error: '#E74C3C',         // Vermelho para erros
  success: '#2ECC71',       // Verde para sucesso
  border: '#E0E0E0',        // Bordas sutis
  successSurface: '#EAF8F0',
  errorSurface: '#FFF0F0',
  onSecondary: '#333333',
  brown: '#D4A373',         // Marrom do ursinho
};
export type ThemeColors = typeof colors;
export const darkColors: ThemeColors = {
  ...colors,
  primary: '#559CEB',
  primaryLight: '#20354D',
  background: '#101216',
  surface: '#1C2027',
  text: '#F2F4F8',
  textLight: '#B3BCC9',
  border: '#39424E',
  error: '#FF8075',
  successSurface: '#173629',
  errorSurface: '#3B2024',
};
