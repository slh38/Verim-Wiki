// "Son çalıştırılan raporlar": tarayıcıda tutulur (kişisel kolaylık).
export type SonRapor = { ad: string; yol: string; zaman: string }

export function sonRaporlar(): SonRapor[] {
  try { return JSON.parse(localStorage.getItem('sonRaporlar') ?? '[]') } catch { return [] }
}

export function sonRaporEkle(ad: string, yol: string) {
  try {
    const l = sonRaporlar().filter(r => r.yol !== yol)
    l.unshift({ ad, yol, zaman: new Date().toISOString() })
    localStorage.setItem('sonRaporlar', JSON.stringify(l.slice(0, 6)))
  } catch { /* yok say */ }
}
