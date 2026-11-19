// ECharts sarmalayıcı: yalnız kullanılan grafik türleri yüklenir; tema değişince yeniden çizilir; kap boyutu değişince uyar.
import { BarChart, LineChart, PieChart } from 'echarts/charts'
import { GridComponent, LegendComponent, TooltipComponent } from 'echarts/components'
import * as echarts from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { useEffect, useRef } from 'react'
import { renkler, useTema, type TemaAdi } from '../uygulama/tema'

echarts.use([LineChart, BarChart, PieChart, GridComponent, TooltipComponent, LegendComponent, CanvasRenderer])

export type GrafikSecenek = echarts.EChartsCoreOption

type Props = {
  /** Tema renkleriyle seçenek üretir. */
  secenek: (r: ReturnType<typeof renkler>, tema: TemaAdi) => GrafikSecenek
  yukseklik?: number
  onTikla?: (veri: { name: string; dataIndex: number; seriesName?: string }) => void
}

export function Grafik({ secenek, yukseklik = 280, onTikla }: Props) {
  const kap = useRef<HTMLDivElement>(null)
  const grafik = useRef<echarts.ECharts | null>(null)
  const { tema } = useTema()
  const tikla = useRef(onTikla)
  tikla.current = onTikla

  useEffect(() => {
    if (!kap.current) return
    const g = echarts.init(kap.current, undefined, { renderer: 'canvas' })
    grafik.current = g
    g.on('click', p => tikla.current?.(p as never))
    const ro = new ResizeObserver(() => g.resize())
    ro.observe(kap.current)
    return () => { ro.disconnect(); g.dispose(); grafik.current = null }
  }, [])

  useEffect(() => {
    const r = renkler(tema)
    grafik.current?.setOption(
      {
        color: r.seri,
        textStyle: { fontFamily: 'inherit', color: r.soluk },
        tooltip: { backgroundColor: r.yuzey, borderColor: r.cizgi, textStyle: { color: r.metin } },
        ...secenek(r, tema),
      },
      { notMerge: true },
    )
    grafik.current?.getZr().setCursorStyle(onTikla ? 'pointer' : 'default')
  })

  return <div ref={kap} style={{ height: yukseklik, width: '100%' }} />
}
