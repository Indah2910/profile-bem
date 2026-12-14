
import FormPassword from '../../components/admin/FormPassword'
import Card from '../../components/ui/Card'
import { useAuth } from '../../context/AuthContext'
import { ROLE_LABEL } from '../../data/peran'

export default function AkunSaya() {
  const { session, nama, role } = useAuth()

  const email = session?.user?.email ?? '-'
  const namaAdmin = nama || 'Admin'
  const inisial = namaAdmin.trim().charAt(0).toUpperCase()
  const peran = ROLE_LABEL[role] || 'Administrator'

  const informasi = [
    { label: 'Nama lengkap', value: namaAdmin },
    { label: 'Alamat email', value: email },
    { label: 'Hak akses', value: peran },
  ]

  return (
    <div className="space-y-7 pb-8">

      {/* Header halaman */}
      <div>
        <div className="mb-2 flex items-center gap-2 text-sm text-stone-500">
          <span>Dashboard</span>
          <span>/</span>
          <span className="font-medium text-[#68151c]">Akun Saya</span>
        </div>

        <h1 className="text-2xl font-bold text-[#4c1017] md:text-3xl">
          Pengaturan Akun
        </h1>

        <p className="mt-2 text-sm text-stone-500">
          Kelola informasi profil dan keamanan akun administrator Anda.
        </p>
      </div>

      {/* Konten */}
      <div className="grid items-start gap-6 xl:grid-cols-[0.9fr_1.1fr]">

        {/* Informasi akun */}
        <Card className="overflow-hidden !p-0">

          {/* Header profil */}
          <div className="bg-gradient-to-br from-[#4c1017] to-[#791d27] px-6 py-8">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-2xl font-bold text-white">
                {inisial}
              </div>

              <div className="min-w-0">
                <p className="text-sm text-rose-100">
                  Profil Administrator
                </p>

                <h2 className="mt-1 truncate text-xl font-bold text-white">
                  {namaAdmin}
                </h2>

                <span className="mt-2 inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white">
                  {peran}
                </span>
              </div>
            </div>
          </div>

          {/* Detail akun */}
          <div className="p-6">
            <h3 className="text-base font-bold text-stone-800">
              Informasi Pribadi
            </h3>

            <p className="mt-1 text-sm text-stone-500">
              Informasi identitas akun yang sedang digunakan.
            </p>

            <div className="mt-5 divide-y divide-stone-100">
              {informasi.map((item, index) => (
                <div
                  key={item.label}
                  className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="text-sm text-stone-500">
                    {item.label}
                  </span>

                  <span className="break-all text-sm font-semibold text-stone-800 sm:max-w-[65%] sm:text-right">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-xl border border-emerald-100 bg-emerald-50 p-4">
              <div className="flex items-start gap-3">
                <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500" />

                <div>
                  <p className="text-sm font-semibold text-emerald-900">
                    Akun administrator aktif
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-emerald-700">
                    Anda memiliki akses sesuai dengan hak akses
                    administrator yang diberikan.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Keamanan akun */}
        <Card className="!p-0 overflow-hidden">

          <div className="border-b border-stone-100 p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-50 text-[#68151c]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-6 w-6"
                >
                  <rect x="4" y="10" width="16" height="11" rx="2"/>
                  <path d="M8 10V7a4 4 0 0 1 8 0v3"/>
                  <path d="M12 14v3"/>
                </svg>
              </div>

              <div>
                <h3 className="text-lg font-bold text-stone-800">
                  Keamanan Akun
                </h3>
                <p className="mt-1 text-sm text-stone-500">
                  Perbarui password untuk menjaga keamanan akun.
                </p>
              </div>
            </div>
          </div>

          <div className="p-6">
            <div className="mb-5 rounded-xl bg-[#faf6f0] p-4">
              <p className="text-sm font-semibold text-[#68151c]">
                Tips keamanan
              </p>
              <p className="mt-1 text-xs leading-relaxed text-stone-600">
                Gunakan password minimal 8 karakter dengan kombinasi
                huruf, angka, dan simbol. Jangan membagikan password
                kepada orang lain.
              </p>
            </div>

            <FormPassword />
          </div>
        </Card>

      </div>
    </div>
  )
}
