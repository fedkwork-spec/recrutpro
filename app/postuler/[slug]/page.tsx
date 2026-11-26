"use client"
export const dynamic = "force-dynamic"
import { Suspense, useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { supabase } from "@/lib/supabase"

function PostulerContent() {
  const params = useParams()
  const slug = params.slug as string
  const [offre, setOffre] = useState<any>(null)
  const [nom, setNom] = useState("")
  const [email, setEmail] = useState("")
  const [telephone, setTelephone] = useState("")
  const [cv, setCv] = useState("")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!slug) return
    supabase.from("offres").select("*").eq("slug", slug).single().then(({ data }) => setOffre(data))
  }, [slug])

  async function envoyer(e: any) {
    e.preventDefault()
    setLoading(true)
    const { error } = await supabase.from("candidatures").insert([{ offre_id: offre.id, nom, email, telephone, cv_url: cv, message }])
    setLoading(false)
    if (error) alert(error.message)
    else setDone(true)
  }

  if (!offre) return <div style={{ padding: 40 }}>Chargement...</div>
  if (done) return <div style={{ padding: 40 }}><h1>Candidature envoyée !</h1><p>Merci {nom}, nous vous recontacterons.</p></div>

  return (
    <div style={{ maxWidth: 600, margin: "40px auto", padding: 20 }}>
      <h1>Postuler : {offre.titre}</h1>
      <p>{offre.entreprise} - {offre.lieu}</p>
      <form onSubmit={envoyer} style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 20 }}>
        <input placeholder="Nom complet" value={nom} onChange={e => setNom(e.target.value)} required style={{ padding: 12 }} />
        <input placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} required style={{ padding: 12 }} />
        <input placeholder="Téléphone" value={telephone} onChange={e => setTelephone(e.target.value)} required style={{ padding: 12 }} />
        <input placeholder="Lien CV (Google Drive...)" value={cv} onChange={e => setCv(e.target.value)} required style={{ padding: 12 }} />
        <textarea placeholder="Message" value={message} onChange={e => setMessage(e.target.value)} rows={4} style={{ padding: 12 }} />
        <button disabled={loading} style={{ padding: 14, background: "black", color: "white", border: 0 }}>{loading ? "Envoi..." : "Envoyer ma candidature"}</button>
      </form>
    </div>
  )
}

export default function Postuler() {
  return (
    <Suspense fallback={<div style={{ padding: 40 }}>Chargement...</div>}>
      <PostulerContent />
    </Suspense>
  )
}