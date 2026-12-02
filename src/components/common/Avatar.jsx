const inisial = (nama) => nama.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()

export default function Avatar({ nama, foto, size = 56 }) {
  const style = { width: size, height: size }
  if (foto) return <img src={foto} alt={nama} style={style} className="rounded-full object-cover" />
  return (
    <div style={{ ...style, fontSize: size / 2.6 }} aria-label={nama}
      className="grid shrink-0 place-items-center rounded-full bg-maroon font-semibold text-white">
      {inisial(nama)}
    </div>
  )
}
