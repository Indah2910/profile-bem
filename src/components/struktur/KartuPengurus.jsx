import Avatar from '../common/Avatar'
import Card from '../ui/Card'

export default function KartuPengurus({ nama, jabatan, foto, size = 72 }) {
  return (
    <Card hover className="h-full text-center">
      <div className="flex justify-center"><Avatar nama={nama} foto={foto} size={size} /></div>
      <p className="mt-3 font-semibold leading-tight">{nama}</p>
      <p className="mt-0.5 text-sm text-stone-500">{jabatan}</p>
    </Card>
  )
}
