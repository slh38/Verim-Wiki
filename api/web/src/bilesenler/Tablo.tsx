// AG Grid sarmalayıcı: tema (açık/koyu) ve Türkçe metinler tek yerde.
import { AllCommunityModule, colorSchemeDarkBlue, colorSchemeLight, ModuleRegistry, themeQuartz, type ColDef, type RowClickedEvent } from 'ag-grid-community'
import { AgGridReact } from 'ag-grid-react'
import { useMemo } from 'react'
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
}

export function Tablo<T>({ satirlar, sutunlar, yukleniyor, yukseklik = 520, onSatir, sayfali }: Props<T>) {
  const { tema } = useTema()
  const varsayilan = useMemo<ColDef>(() => ({ sortable: true, resizable: true, filter: true, minWidth: 90 }), [])
  return (
    <div className="tablo-kap" style={{ height: yukseklik }}>
      <AgGridReact<T>
        theme={tema === 'koyu' ? koyu : acik}
        rowData={satirlar}
        columnDefs={sutunlar}
        defaultColDef={varsayilan}
        loading={yukleniyor}
        localeText={turkce}
        animateRows={false}
        pagination={sayfali}
        paginationPageSize={100}
        paginationPageSizeSelector={[50, 100, 500]}
        rowClass={onSatir ? 'tiklanir' : undefined}
        onRowClicked={onSatir ? (e: RowClickedEvent<T>) => e.data && onSatir(e.data) : undefined}
      />
    </div>
  )
}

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
