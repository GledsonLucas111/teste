import { SiInstagram, SiYoutube, SiTiktok } from '@icons-pack/react-simple-icons'

// Preencha a URL de cada perfil oficial para ativar seu link no rodapé.
const redesSociais = [
  { icon: SiInstagram, nome: 'Instagram', url: '' },
  { icon: SiYoutube, nome: 'YouTube', url: '' },
  { icon: SiTiktok, nome: 'TikTok', url: '' },
]

export default function SocialLinks() {
  return (
    <div>
      <h2 className="mb-2 text-sm font-bold">Redes sociais</h2>
      <ul className="flex flex-wrap gap-4 text-sm text-[#ced6c9]">
        {redesSociais.map(({ nome, url, icon: Icon }) => (
          <li key={nome} className="flex items-center gap-2">
            <Icon size={16} aria-hidden="true"/>
            {url ? <a href={url} className="underline">{nome}</a> : <span>{nome}</span>}
          </li>
        ))}
      </ul>
    </div>
  )
}
