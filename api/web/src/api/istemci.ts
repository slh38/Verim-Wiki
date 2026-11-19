// API istemcisi: React'ten bağımsız (React Native'de de kullanılabilir).
// Her hata, API'nin verdiği kayıt numarasıyla birlikte ApiHatasi olarak fırlatılır.

export class ApiHatasi extends Error {
  readonly durum: number
  readonly kayitNo?: string
  constructor(durum: number, mesaj: string, kayitNo?: string) {
    super(mesaj)
    this.durum = durum
    this.kayitNo = kayitNo
  }
  override toString() {
    return this.message + (this.kayitNo ? ` (kayıt no: ${this.kayitNo})` : '')
  }
}

type Depo = { al(k: string): string | null; yaz(k: string, v: string | null): void }

/** Tarayıcıda sessionStorage (sekme kapanınca silinir); React Native'de farklı bir depo verilebilir. */
export const tarayiciDeposu: Depo = {
  al: k => { try { return sessionStorage.getItem(k) } catch { return null } },
  yaz: (k, v) => { try { if (v == null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v) } catch { /* yok say */ } },
}

let depo: Depo = tarayiciDeposu
let token: string | null = depo.al('token')
let oturumDustu: () => void = () => {}

export const istemci = {
  ayarla(d: Depo, dustu: () => void) { depo = d; token = d.al('token'); oturumDustu = dustu },
  get token() { return token },
  tokenYaz(t: string | null) { token = t; depo.yaz('token', t) },
}

export type Sorgu = Record<string, string | number | boolean | null | undefined>

export function sorguMetni(s?: Sorgu) {
  if (!s) return ''
  const p = new URLSearchParams()
  for (const [k, v] of Object.entries(s)) if (v !== '' && v != null) p.set(k, String(v))
  const m = p.toString()
  return m ? '?' + m : ''
}

export async function api<T>(yol: string, secenek: { sorgu?: Sorgu; method?: string; govde?: unknown; signal?: AbortSignal } = {}): Promise<T> {
  const basliklar: Record<string, string> = { Accept: 'application/json' }
  if (secenek.govde !== undefined) basliklar['Content-Type'] = 'application/json'
  if (token) basliklar.Authorization = 'Bearer ' + token
  let y: Response
  try {
    y = await fetch(yol + sorguMetni(secenek.sorgu), {
      method: secenek.method ?? 'GET',
      headers: basliklar,
      body: secenek.govde !== undefined ? JSON.stringify(secenek.govde) : undefined,
      signal: secenek.signal,
    })
  } catch (e) {
    if ((e as Error).name === 'AbortError') throw e
    throw new ApiHatasi(0, 'Sunucuya ulaşılamadı.')
  }
  const govde = y.headers.get('content-type')?.includes('json') ? await y.json() : null
  if (y.status === 401 && token && !yol.startsWith('/giris')) {
    istemci.tokenYaz(null)
    oturumDustu()
    throw new ApiHatasi(401, 'Oturum süresi doldu, tekrar giriş yapın.')
  }
  if (!y.ok) {
    const mesaj = govde?.detail || govde?.title || (y.status === 429 ? 'Çok fazla deneme, bir dakika bekleyin.' : `Hata ${y.status}`)
    throw new ApiHatasi(y.status, mesaj, govde?.kayitNo ?? y.headers.get('X-Kayit-No') ?? undefined)
  }
  return govde as T
}
