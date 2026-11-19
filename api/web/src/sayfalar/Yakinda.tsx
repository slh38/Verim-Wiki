import { Construction } from 'lucide-react'
import { Link } from 'react-router'

export function Yakinda() {
  return (
    <div className="sayfa">
      <div className="kart yakinda-kutu buyuk">
        <Construction size={36} className="soluk" />
        <h2>Sayfa bulunamadı ya da modül henüz hazır değil</h2>
        <p className="soluk">Modüller wiki'de doğrulandıkça eklenir.</p>
        <Link to="/" className="dugme birincil">Ana sayfaya dön</Link>
      </div>
    </div>
  )
}
