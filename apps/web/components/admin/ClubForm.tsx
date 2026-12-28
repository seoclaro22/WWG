"use client"
import { useEffect, useState } from 'react'
import { supabaseBrowser } from '@/lib/supabase-browser'
import { UploadImage } from '@/components/UploadImage'
import { GenreSelect } from '@/components/GenreSelect'
import { parseOpenHours } from '@/lib/opening-hours'

export type AdminClub = {
  id?: string
  name: string
  description?: string | null
  description_i18n?: Record<string, string> | null
  address?: string | null
  referral_link?: string | null
  status?: string
  images?: any
  zone?: string | null
  genres?: string[] | null
  links?: any
  logo_url?: string | null
  featured?: boolean
  phone?: string | null
  open_hours?: Record<string, string | string[]> | null
}

// Claves tal como ya estan guardadas en clubs.open_hours.
const DIAS = [['lun', 'Lunes'], ['mar', 'Martes'], ['mie', 'Miercoles'], ['jue', 'Jueves'], ['vie', 'Viernes'], ['sab', 'Sabado'], ['dom', 'Domingo']]

const franjas = (v?: string | string[]) => (Array.isArray(v) ? v : (v || '').split(',')).map(f => f.trim()).filter(Boolean)

// La web publica descarta en silencio lo que no entiende: aqui se avisa antes de guardar.
const horaMal = (v?: string | string[]) => franjas(v).some(f => !parseOpenHours({ lun: f }).length)

function limpiarHorario(horario: AdminClub['open_hours']) {
  if (!horario) return null
  const out: Record<string, string | string[]> = {}
  for (const [dia, valor] of Object.entries(horario)) {
    const f = franjas(valor)
    if (f.length) out[dia] = f.length === 1 ? f[0] : f
  }
  return Object.keys(out).length ? out : null
}

// La ficha pinta description_i18n[locale] || description: el 'es' del _i18n
// tiene que moverse con el campo, o el cambio no se ve en la web en español.
export function clubPayload(club: AdminClub): AdminClub {
  return club.description_i18n
    ? { ...club, description_i18n: { ...club.description_i18n, es: club.description || '' } }
    : club
}

const conTextoVisible = (c: AdminClub): AdminClub => ({ ...c, description: c.description_i18n?.es || c.description })

// Devuelve el mensaje de error, o null si fue bien.
export async function saveClub(club: AdminClub): Promise<string | null> {
  const s = supabaseBrowser
  const { error } = club.id
    ? await s.from('clubs').update(clubPayload(club)).eq('id', club.id)
    : await s.from('clubs').insert({ ...clubPayload(club), status: club.status || 'approved' })
  return error ? 'No se pudo guardar el club: ' + error.message : null
}

export function ClubForm({ initial, onCancel, onSave, saving }: {
  initial: AdminClub
  onCancel: () => void
  onSave: (c: AdminClub) => void
  saving?: boolean
}) {
  const [form, setForm] = useState<AdminClub>(() => conTextoVisible(initial))
  const cover = Array.isArray(initial.images) && initial.images.length ? initial.images[0] : null
  const [image, setImage] = useState<string | null>(cover)
  const [logo, setLogo] = useState<string | null>(initial.logo_url || null)
  useEffect(() => { setForm(conTextoVisible(initial)) }, [initial])

  return (
    <div className="card p-4 space-y-3">
      <div className="grid md:grid-cols-2 gap-3">
        <div>
          <label className="block text-sm">Nombre</label>
          <input value={form.name} onChange={e=>setForm({ ...form, name: e.target.value })} className="w-full bg-transparent border border-white/10 rounded-xl p-2" />
        </div>
        <div>
          <label className="block text-sm">Zona</label>
          <input value={form.zone || ''} onChange={e=>setForm({ ...form, zone: e.target.value })} placeholder="Mallorca / Ibiza / Barcelona / Madrid" className="w-full bg-transparent border border-white/10 rounded-xl p-2" />
        </div>
        <div>
          <label className="block text-sm">Estado</label>
          <select value={form.status || 'approved'} onChange={e=>setForm({ ...form, status: e.target.value })} className="w-full bg-transparent border border-white/10 rounded-xl p-2">
            <option value="approved">approved</option>
            <option value="pending">pending</option>
            <option value="rejected">rejected</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm">Direccion</label>
          <input value={form.address || ''} onChange={e=>setForm({ ...form, address: e.target.value })} className="w-full bg-transparent border border-white/10 rounded-xl p-2" />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm">Telefono publico (se muestra en la ficha)</label>
          <input type="tel" value={form.phone || ''} onChange={e=>setForm({ ...form, phone: e.target.value })} placeholder="+34 971 000 000" className="w-full bg-transparent border border-white/10 rounded-xl p-2" />
        </div>
        <fieldset className="md:col-span-2">
          <legend className="text-sm">Horario (ej. 23:00-06:00; dos franjas separadas por coma; vacio = cerrado o sin dato)</legend>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-1">
            {DIAS.map(([dia, nombre]) => {
              const valor = form.open_hours?.[dia]
              const mal = horaMal(valor)
              return (
                <label key={dia} className="block text-xs text-white/60">
                  {nombre}
                  <input
                    value={Array.isArray(valor) ? valor.join(', ') : valor || ''}
                    onChange={e=>setForm({ ...form, open_hours: { ...(form.open_hours || {}), [dia]: e.target.value } })}
                    aria-invalid={mal}
                    className={`w-full bg-transparent border rounded-xl p-2 text-sm text-white ${mal ? 'border-red-400' : 'border-white/10'}`}
                  />
                  {mal && <span className="text-red-300">Formato HH:MM-HH:MM</span>}
                </label>
              )
            })}
          </div>
        </fieldset>
        <div className="md:col-span-2">
          <label className="block text-sm">Link de referido</label>
          <input value={form.referral_link || ''} onChange={e=>setForm({ ...form, referral_link: e.target.value })} className="w-full bg-transparent border border-white/10 rounded-xl p-2" />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm">Descripcion</label>
          <textarea value={form.description || ''} onChange={e=>setForm({ ...form, description: e.target.value })} className="w-full bg-transparent border border-white/10 rounded-xl p-2" rows={3} />
        </div>
        <div className="md:col-span-2 grid md:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm">Descripcion (EN)</label>
            <textarea
              value={(form.description_i18n?.en) || ''}
              onChange={e=>setForm({ ...form, description_i18n: { ...(form.description_i18n || {}), en: e.target.value } })}
              className="w-full bg-transparent border border-white/10 rounded-xl p-2"
              rows={3}
            />
          </div>
          <div>
            <label className="block text-sm">Descripcion (DE)</label>
            <textarea
              value={(form.description_i18n?.de) || ''}
              onChange={e=>setForm({ ...form, description_i18n: { ...(form.description_i18n || {}), de: e.target.value } })}
              className="w-full bg-transparent border border-white/10 rounded-xl p-2"
              rows={3}
            />
          </div>
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm">Generos predominantes</label>
          <GenreSelect value={form.genres || []} onChange={(vals)=>setForm({ ...form, genres: vals })} allowCreate />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm">Imagen (portada)</label>
          <UploadImage value={image || undefined} onChange={(url)=>setImage(url)} folder="clubs" />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm">Logo</label>
          <UploadImage value={logo || undefined} onChange={(url)=>setLogo(url)} folder="clubs" />
        </div>
        <div className="md:col-span-2 grid md:grid-cols-3 gap-3">
          <div>
            <label className="block text-sm">Web</label>
            <input value={(form.links?.web)||''} onChange={e=>setForm({ ...form, links: { ...(form.links||{}), web: e.target.value } })} className="w-full bg-transparent border border-white/10 rounded-xl p-2" />
          </div>
          <div>
            <label className="block text-sm">Instagram</label>
            <input value={(form.links?.instagram)||''} onChange={e=>setForm({ ...form, links: { ...(form.links||{}), instagram: e.target.value } })} className="w-full bg-transparent border border-white/10 rounded-xl p-2" />
          </div>
          <div>
            <label className="block text-sm">Facebook</label>
            <input value={(form.links?.facebook)||''} onChange={e=>setForm({ ...form, links: { ...(form.links||{}), facebook: e.target.value } })} className="w-full bg-transparent border border-white/10 rounded-xl p-2" />
          </div>
          <div>
            <label className="block text-sm">Telefono (privado)</label>
            <input value={(form.links?.phone)||''} onChange={e=>setForm({ ...form, links: { ...(form.links||{}), phone: e.target.value } })} placeholder="Solo visible en backoffice" className="w-full bg-transparent border border-white/10 rounded-xl p-2" />
          </div>
        </div>
      </div>
      <div className="flex items-center gap-3 pt-1">
        <label className="flex items-center gap-2 cursor-pointer select-none">
          <div
            onClick={() => setForm({ ...form, featured: !form.featured })}
            className={`w-10 h-6 rounded-full transition-colors relative ${form.featured ? 'bg-[#d8af3a]' : 'bg-white/10'}`}
          >
            <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all ${form.featured ? 'left-5' : 'left-1'}`} />
          </div>
          <span className="text-sm text-white/70">Club destacado en home</span>
        </label>
      </div>
      <div className="flex gap-2">
        <button
          className="btn btn-primary"
          type="button"
          disabled={saving || Object.values(form.open_hours || {}).some(horaMal)}
          onClick={()=>onSave({ ...form, images: image ? [image] : [], logo_url: logo, phone: form.phone?.trim() || null, open_hours: limpiarHorario(form.open_hours) })}
        >
          {saving ? 'Guardando...' : 'Guardar'}
        </button>
        <button className="btn btn-secondary" type="button" onClick={onCancel} disabled={saving}>Cancelar</button>
      </div>
    </div>
  )
}
