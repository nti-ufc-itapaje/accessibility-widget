export type WidgetLang = 'pt' | 'en';

/** Avisos falados pelo widget (o código os dispara em inglês). */
export const ptBRAnnouncements: Record<string, string> = {
  'Text Size Increased': 'Texto aumentado',
  'Text Size Decreased': 'Texto diminuído',
  'Line Height Increased': 'Altura de linha aumentada',
  'Line Height Decreased': 'Altura de linha diminuída',
  'Text Spacing Increased': 'Espaçamento aumentado',
  'Text Spacing Decreased': 'Espaçamento diminuído',
  'Colors Inverted': 'Cores invertidas',
  'Colors Set To Normal': 'Cores normais',
  'Gray Hues Enabled.': 'Tons de cinza ativados',
  'Gray Hues Disabled.': 'Tons de cinza desativados',
  'Links UnderLined': 'Links sublinhados',
  'Links UnderLine Removed': 'Sublinhado dos links removido',
  'Big Cursor Enabled': 'Cursor grande ativado',
  'Big Cursor Disabled': 'Cursor grande desativado',
  'Reading Guide Disabled': 'Guia de leitura desativado',
  'Screen Reader enabled. Reading Pace - Normal': 'Leitor ativado. Velocidade normal',
  'Reading Pace - Fast': 'Velocidade rápida',
  'Reading Pace - Slow': 'Velocidade lenta',
  'Screen Reader - Disabled': 'Leitor desativado',
};

// ponytail: a Web Speech API não informa o gênero da voz, então escolhemos pelo nome,
// em ordem de preferência. Sistema sem nenhum desses nomes usa a voz padrão do idioma.
export const preferredVoices: Record<WidgetLang, RegExp[]> = {
  pt: [/francisca/i, /thalita/i, /maria/i, /luciana/i, /google português/i],
  en: [/\bguy\b/i, /andrew/i, /christopher/i, /\bdavid\b/i, /\bmark\b/i, /google uk english male/i, /\balex\b/i, /daniel/i],
};
