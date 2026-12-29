// ALFA AI: telefonda doğrudan yapılan komutlar (model gerektirmez)
const APPS: Record<string, string> = {
  youtube: 'https://www.youtube.com',
  whatsapp: 'whatsapp://send',
  instagram: 'https://www.instagram.com',
  google: 'https://www.google.com',
  haritalar: 'https://maps.google.com',
  harita: 'https://maps.google.com',
  gmail: 'https://mail.google.com',
  spotify: 'https://open.spotify.com',
  tiktok: 'https://www.tiktok.com',
};

export function alfaCommand(input: string): string | null {
  const text = input
    .replace(/İ/g, 'i')
    .toLowerCase()
    .trim()
    .replace(/[.!?]+$/, '')
    .replace(/^(hey )?alfa[,:]? +/, '')
    .replace(/[’`]/g, "'");
  const q = encodeURIComponent;
  let m = text.match(/^youtube'?(?: ?d[ae]) (.+?) (?:aç|ara|bul)$/);
  if (m) {
    return 'https://www.youtube.com/results?search_query=' + q(m[1]);
  }
  m = text.match(/^(?:google'?(?: ?d[ae])|internette) (.+?) (?:ara|bul)$/);
  if (m) {
    return 'https://www.google.com/search?q=' + q(m[1]);
  }
  m = text.match(/^(.+?)(?:'?y?[ae])? yol tarifi(?: ver| al| aç)?$/);
  if (m) {
    return 'https://www.google.com/maps/dir/?api=1&destination=' + q(m[1]);
  }
  m = text.match(/^([^ ]+) aç$/);
  if (m) {
    const word = m[1].replace(/'.*$/, '');
    return APPS[word] ?? APPS[word.replace(/y?[ıiuü]$/, '')] ?? null;
  }
  return null;
}
