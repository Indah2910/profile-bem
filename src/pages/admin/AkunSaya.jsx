import FormPassword from '../../components/admin/FormPassword'
import Card from '../../components/ui/Card'
import { useAuth } from '../../context/AuthContext'
import { ROLE_LABEL } from '../../data/peran'

export default function AkunSaya() {
  const { session, nama, role } = useAuth()
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Card className="space-y-3">
        <h3 className="text-lg">Informasi akun</h3>
        <dl className="space-y-2 text-sm">
          {[['Nama', nama ?? '-'], ['Email', session?.user.email], ['Peran', ROLE_LABEL[role]]].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 border-b border-rose-100 pb-2">
              <dt className="text-stone-500">{k}</dt>
              <dd className="font-medium">{v}</dd>
            </div>
          ))}
        </dl>
      </Card>
      <Card className="space-y-3">
        <h3 className="text-lg">Ganti password</h3>
        <FormPassword />
      </Card>
    </div>
  )
}
