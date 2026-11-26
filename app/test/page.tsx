"use client"

import { Suspense, useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { createClient } from "@supabase/supabase-js"

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

function PostulerContent() {
  const params = useParams()
  const slug = params.slug as string
  const [offre, setOffre] = useState<any>(null)
  const [nom, setNom] = useState("")
  const [email, setEmail] = useState("")
  const [telephone, setTelephone] = useState("")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(true)
  const [success, setSuccess] = useState(false)
  const [sending, setSending] = useState(false)

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from("offres")
        .select("*")
        .eq("slug", slug)
        .single()
      setOffre(data)
      setLoading(false)
    }
    if (slug) load()
  }, [slug])

  async function envoyer(e: any) {
    e.preventDefault()
    setSending(true)
    const { error } = await supabase.from("candidatures").insert([
      {
        offre_slug: slug,
        offre_id: offre?.id,
        nom,
        email,
        telephone,
        message,
      },
    ])
    setSending(false)
    if (!error) setSuccess(true)
    else alert("Erreur : " + error.message)
  }

  if (loading) return <div style={{ padding: 40 }}>Chargement de l'offre...</div>
  if (!offre) return <div style={{ padding: 40 }}>Offre introuvable.</div>
  if (success)
    return (
      <div style={{ padding: 40, textAlign: "center" }}>
        <h1>✅ Candidature envoyée !</h1>
        <p>Merci {nom}, nous vous recontacterons très vite.</p>
      </div>
    )

  return (
    <div style={{ maxWidth: 600, margin: "0 auto", padding: 20 }}>
      <h1>Postuler : {offre.titre}</h1>
      <p style={{ color: "#666" }}>{offre.entreprise} - {offre.lieu}</p>
      <p>{offre.description}</p>

      <form onSubmit={envoyer} style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 20 }}>
        <input placeholder="Nom complet *" value={nom} onChange={(e) => setNom(e.target.value)} required style={{ padding: 12, borderRadius: 8, border: "1px solid #ddd" }} />
        <input placeholder="Email *" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ padding: 12, borderRadius: 8, border: "1px solid #ddd" }} />
        <input placeholder="Téléphone *" value={telephone} onChange={(e) => setTelephone(e.target.value)} required style={{ padding: 12, borderRadius: 8, border: "1px solid #ddd" }} />
        <textarea placeholder="Votre message / motivation" value={message} onChange={(e) => setMessage(e.target.value)} rows={5} style={{ padding: 12, borderRadius: 8, border: "1px solid #ddd" }} />
        <button disabled={sending} style={{ padding: 14, background: "#111", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer", fontWeight: "bold" }}>
          {sending ? "Envoi..." : "Envoyer ma candidature"}
        </button>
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