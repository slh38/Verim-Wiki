// AG Grid sarmalayıcı: tema (açık/koyu), Türkçe metinler ve Excel'e aktarma tek yerde.
import { AllCommunityModule, colorSchemeDarkBlue, colorSchemeLight, ModuleRegistry, themeQuartz, type ColDef, type GridApi, type ProcessCellForExportParams, type RowClickedEvent } from 'ag-grid-community'
import { AgGridReact } from 'ag-grid-react'
import { Download } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { sayi } from '../bicim'
import { useTema } from '../uygulama/tema'

ModuleRegistry.registerModules([AllCommunityModule])

const ortak = { fontFamily: 'inherit', fontSize: 13, headerFontWeight: 600, wrapperBorderRadius: 12, rowVerticalPaddingScale: 0.9 }
const acik = themeQuartz.withPart(colorSchemeLight).withParams({
  ...ortak, accentColor: '#2563eb', backgroundColor: '#ffffff', headerBackgroundColor: '#f8fafc', borderColor: '#e6e9f0', foregroundColor: '#1b2333',
})
const koyu = themeQuartz.withPart(colorSchemeDarkBlue).withParams({
  ...ortak, accentColor: '#4f8bff', backgroundColor: '#121a2b', headerBackgroundColor: '#0f1626', borderColor: '#24304a', foregroundColor: '#e6eaf2',
})

const turkce: Record<string, string> = {
  noRowsToShow: 'Kayıt yok', loadingOoo: 'Yükleniyor…', page: 'Sayfa', of: '/', to: '-', more: 'daha fazla',
  next: 'Sonraki', last: 'Son', first: 'İlk', previous: 'Önceki', pageSizeSelectorLabel: 'Sayfa boyutu:',
  filterOoo: 'Süz…', equals: 'Eşit', notEqual: 'Eşit değil', contains: 'İçerir', notContains: 'İçermez', startsWith: 'İle başlar',
  endsWith: 'İle biter', lessThan: 'Küçük', greaterThan: 'Büyük', inRange: 'Arasında', andCondition: 'VE', orCondition: 'VEYA',
  blank: 'Boş', notBlank: 'Boş değil', applyFilter: 'Uygula', resetFilter: 'Sıfırla', clearFilter: 'Temizle',
  pinColumn: 'Sabitle', autosizeThisColumn: 'Bu sütunu sığdır', autosizeAllColumns: 'Tüm sütunları sığdır', resetColumns: 'Sütunları sıfırla',
  sortAscending: 'Artan sırala', sortDescending: 'Azalan sırala', sortUnSort: 'Sıralamayı kaldır',
}

type Props<T> = {
  satirlar: T[] | undefined
  sutunlar: ColDef<T>[]
  yukleniyor?: boolean
  yukseklik?: number | string
  onSatir?: (s: T) => void
  sayfali?: boolean
  /** Dışa aktarılan dosyanın adı; verilmezse sayfa başlığı. false: düğme yok. */
  dosya?: string | false
}

/** Excel (Türkçe) için hücre: sayı ondalık virgüllü ve binlik ayırıcısız (Excel sayı olarak tanısın), diğerleri ekrandaki gibi. */
function hucre(p: ProcessCellForExportParams): string {
  if (typeof p.value === 'number') return String(p.value).replace('.', ',')
  const v = p.formatValue(p.value)
  return v == null ? '' : String(v)
}

/** Dosya adı: verilen ad ya da sayfa başlığı + tarih; Windows'ta geçersiz karakterler atılır. */
function dosyaAdi(ad?: string) {
  const baslik = ad ?? document.querySelector('.sayfa h1')?.textContent ?? 'rapor'
  const gun = new Date().toLocaleDateString('tr-TR').replace(/\./g, '-')
  return `${baslik.replace(/[\\/:*?"<>|]+/g, ' ').trim().slice(0, 80)} ${gun}.csv`
}

export function Tablo<T>({ satirlar, sutunlar, yukleniyor, yukseklik = 520, onSatir, sayfali, dosya }: Props<T>) {
  const { tema } = useTema()
  const [api, setApi] = useState<GridApi<T> | null>(null)
  const [gorunen, setGorunen] = useState<number | null>(null)
  // Dar ekran: tablo 720 px'ten darsa context.ikincil işaretli sütunlar gizlenir (telefon, dar pencere).
  const kap = useRef<HTMLDivElement>(null)
  const [dar, setDar] = useState(false)
  useEffect(() => {
    if (!kap.current) return
    const ro = new ResizeObserver(([e]) => setDar(e.contentRect.width < 720))
    ro.observe(kap.current)
    return () => ro.disconnect()
  }, [])
  // Yazdırma: sanal kaydırma ve sayfalama kapanır, bütün satırlar basılır; bitince geri döner.
  const [baski, setBaski] = useState(false)
  useEffect(() => {
    const once = () => setBaski(true), sonra = () => setBaski(false)
    addEventListener('beforeprint', once); addEventListener('afterprint', sonra)
    return () => { removeEventListener('beforeprint', once); removeEventListener('afterprint', sonra) }
  }, [])
  useEffect(() => {
    if (!api) return
    const ikincil = (api.getColumns() ?? []).filter(c => (c.getColDef().context as { ikincil?: boolean } | undefined)?.ikincil)
    if (ikincil.length) api.setColumnsVisible(ikincil, !dar)
  }, [api, dar, sutunlar])
  // Kesilen hücrenin tam metni üzerine gelince görünür (yalnız sığmayan hücrelerde).
  const varsayilan = useMemo<ColDef>(() => ({ sortable: true, resizable: true, filter: true, minWidth: 90, tooltipValueGetter: p => p.valueFormatted ?? p.value }), [])

  const aktar = () => {
    if (!api) return
    // ; ayırıcı + UTF-8 BOM: Türkçe Excel dosyayı çift tıklayınca sütunlara ve Türkçe harflere doğru açar.
    const csv = api.getDataAsCsv({ columnSeparator: ';', processCellCallback: hucre, exportedRows: 'filteredAndSorted' }) ?? ''
    const url = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' }))
    const a = Object.assign(document.createElement('a'), { href: url, download: dosyaAdi(dosya || undefined) })
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <div className="tablo-sarmal">
      {dosya !== false && (
        <div className="tablo-ust">
          {gorunen != null && <span className="soluk">{sayi(gorunen)} kayıt</span>}
          <button type="button" className="dugme kucuk" onClick={aktar} disabled={!api || !satirlar?.length} title="Görünen (süzülmüş) satırları Excel'de açılan CSV dosyası olarak indir">
            <Download size={14} /> Excel'e aktar
          </button>
        </div>
      )}
      <div className="tablo-kap" ref={kap} style={{ height: baski ? 'auto' : yukseklik }}>
        <AgGridReact<T>
          theme={tema === 'koyu' ? koyu : acik}
          rowData={satirlar}
          columnDefs={sutunlar}
          defaultColDef={varsayilan}
          loading={yukleniyor}
          localeText={turkce}
          animateRows={false}
          tooltipShowMode="whenTruncated"
          tooltipShowDelay={400}
          domLayout={baski ? 'print' : 'normal'}
          pagination={sayfali && !baski}
          paginationPageSize={100}
          paginationPageSizeSelector={[50, 100, 500]}
          rowClass={onSatir ? 'tiklanir' : undefined}
          onRowClicked={onSatir ? (e: RowClickedEvent<T>) => e.data && onSatir(e.data) : undefined}
          onGridReady={e => setApi(e.api)}
          onModelUpdated={e => setGorunen(e.api.getDisplayedRowCount())}
        />
      </div>
    </div>
  )
}

/** Dar ekranda gizlenecek sütun: { ...sutun, ...ikincil }. */
export const ikincil = { context: { ikincil: true } } as const

/** Sayı sütunu: sağa yaslı, Türkçe biçim, eksi kırmızı. */
export const sayiSutun = <T,>(alan: string, baslik: string, bicim: (n: number) => string, ek: Partial<ColDef<T>> = {}): ColDef<T> => ({
  field: alan as never,
  headerName: baslik,
  type: 'rightAligned',
  filter: 'agNumberColumnFilter',
  valueFormatter: p => (p.value == null ? '' : bicim(p.value)),
  cellClassRules: { eksi: p => typeof p.value === 'number' && p.value < 0 },
  ...ek,
})
