"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"

export default function CreerOffre() {
  const router = useRouter()
  const [titre, setTitre] = useState("")
  const [entreprise, setEntreprise] = useState("")
  const [quartier, setQuartier] = useState("")
  const [salaire, setSalaire] = useState("")
  const [description, setDescription] = useState("")
  const [avantages, setAvantages] = useState("")
  const [documents, setDocuments] = useState("")
  const [isPro, setIsPro] = useState(false)
  const [showPaiement, setShowPaiement] = useState(false)
  const [loading, setLoading] = useState(false)
  const [preuveFile, setPreuveFile] = useState<any>(null)
  const [preuveEnvoyee, setPreuveEnvoyee] = useState(false)

  const inputStyle: any = { width: "100%", padding: 12, borderRadius: 8, border: "1px solid #ddd", marginBottom: 12, fontSize: 15, boxSizing: "border-box" }

  async function handleSubmit(e: any) {
    e.preventDefault()
    if (!titre || !entreprise) { alert("Mets au moins le titre et l'entreprise"); return }
    setLoading(true)

    const slug = titre.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + "-" + Date.now().toString().slice(-5)

    const { error } = await supabase.from("offres").insert([{
      titre,
      entreprise,
      quartier,
      salaire,
      description,
      avantages,
      documents_demandes: documents,
      slug,
      is_pro: isPro,
      statut_paiement: isPro ? "en_attente" : "gratuit",
    }])

    setLoading(false)
    if (error) { alert("Erreur : " + error.message); return }

    if (isPro) {
      setShowPaiement(true)
      window.scrollTo({ top: 0, behavior: "smooth" })
    } else {
      alert("Offre publiée en Gratuit !")
      router.push("/")
    }
  }

  async function envoyerPreuve() {
    if (!preuveFile) { alert("Choisis d'abord ta capture d'écran"); return }
    setLoading(true)
    const fileName = Date.now() + "-" + preuveFile.name
    const { error } = await supabase.storage.from("preuves").upload(fileName, preuveFile)
    setLoading(false)
    if (error) { alert("Erreur : " + error.message); return }
    setPreuveEnvoyee(true)
    alert("Preuve envoyée ! On va vérifier et activer ton PRO.")
  }

  return (
    <div style={{ maxWidth: 650, margin: "30px auto", padding: 20, fontFamily: "sans-serif" }}>
      <h1 style={{ fontSize: 28 }}>Publier une offre</h1>
      <p style={{ color: "#666" }}>Remplis les infos, c'est publié en 1 minute.</p>

      {showPaiement && (
        <div style={{ background: "#dcfce7", border: "1px solid green", padding: 16, borderRadius: 10, marginBottom: 20 }}>
          <b>✅ Offre créée ! Dernière étape pour activer le PRO :</b>

          {/* ÉTAPE 1 - PAYER */}
          <div style={{ background: "white", padding: 16, borderRadius: 8, textAlign: "center", border: "1px dashed #333", marginTop: 12 }}>
            <p style={{ margin: "0 0 12px", fontSize: 14 }}>Montant : <b>5.000 F</b> - Marchand : <b>KFET FEDAN</b></p>
            <a href="tel:*145*5*5000*1397971%23" style={{ display: "block", background: "#FFCC00", color: "black", padding: "15px", borderRadius: 10, textDecoration: "none", fontWeight: "bold", fontSize: 18 }}>
              📱 PAYER MAINTENANT - 5.000 F
            </a>
            <p style={{ margin: "10px 0 0", fontSize: 13, color: "#555" }}>Clique → Appuie sur Appeler → Entre ton code secret TMoney pour finaliser</p>
            <p style={{ margin: "6px 0 0", fontSize: 12, color: "#999" }}>Si ça ne s'ouvre pas, compose manuellement : *145*5*5000*1397971#</p>
          </div>

          {/* ÉTAPE 2 - PREUVE */}
          <div style={{ background: "white", padding: 12, borderRadius: 8, border: "1px solid #ddd", marginTop: 12 }}>
            <b>2. Envoie ta capture de paiement ici :</b>
            <input type="file" accept="image/*" onChange={(e) => setPreuveFile(e.target.files?.[0])} style={{ display: "block", margin: "10px 0", width: "100%" }} />
            {preuveEnvoyee ? (
              <p style={{ color: "green", fontWeight: "bold" }}>✅ Capture envoyée ! On vérifie et on active ton PRO.</p>
            ) : (
              <button onClick={envoyerPreuve} disabled={loading} style={{ width: "100%", padding: 12, background: "black", color: "white", borderRadius: 8, border: "none", fontWeight: "bold", cursor: "pointer" }}>
                {loading ? "Envoi..." : "Envoyer la capture"}
              </button>
            )}
          </div>

          <p style={{ fontSize: 13, color: "#555", marginTop: 10 }}>Ton offre est déjà visible en version gratuite, elle passera en PRO dès réception du paiement.</p>
          <button onClick={() => router.push("/dashboard")} style={{ marginTop: 10, padding: "10px 16px", background: "black", color: "white", borderRadius: 8, border: "none", cursor: "pointer" }}>Voir mon Dashboard →</button>
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ background: "#fff", border: "1px solid #eee", padding: 20, borderRadius: 12 }}>
        <label><b>Titre du poste *</b></label>
        <input style={inputStyle} value={titre} onChange={e => setTitre(e.target.value)} placeholder="Ex: Serveuse, Vendeuse, Chauffeur..." />

        <label><b>Nom de l'entreprise *</b></label>
        <input style={inputStyle} value={entreprise} onChange={e => setEntreprise(e.target.value)} placeholder="Ex: Restaurant Le Délice" />

        <label><b>Quartier / Ville</b></label>
        <input style={inputStyle} value={quartier} onChange={e => setQuartier(e.target.value)} placeholder="Ex: Bè, Agoè, Lomé" />

        <label><b>Salaire</b></label>
        <input style={inputStyle} value={salaire} onChange={e => setSalaire(e.target.value)} placeholder="Ex: 50.000 F / mois" />

        <label><b>Description du poste</b></label>
        <textarea style={{ ...inputStyle, minHeight: 100 }} value={description} onChange={e => setDescription(e.target.value)} placeholder="Horaires, missions, profil recherché..." />

        <label><b>Avantages</b></label>
        <input style={inputStyle} value={avantages} onChange={e => setAvantages(e.target.value)} placeholder="Ex: Repas offert, Transport..." />

        <label><b>Documents demandés si retenu(e)</b></label>
        <input style={inputStyle} value={documents} onChange={e => setDocuments(e.target.value)} placeholder="Ex: CV, Carte d'identité, Photo..." />

        {/* CHOIX PRO */}
        <div style={{ background: isPro ? "#fef3c7" : "#f7f7f7", border: isPro ? "2px solid #f59e0b" : "1px solid #ddd", padding: 16, borderRadius: 10, marginBottom: 16 }}>
          <label style={{ display: "flex", gap: 10, cursor: "pointer", alignItems: "flex-start" }}>
            <input type="checkbox" checked={isPro} onChange={(e) => setIsPro(e.target.checked)} style={{ width: 20, height: 20, marginTop: 2 }} />
            <div>
              <b>⭐ Publier en PRO - 5.000 F</b>
              <p style={{ margin: "4px 0 0", fontSize: 14, color: "#555" }}>
                Mise en avant en haut de l'accueil + PDF pour la direction avec votre logo + Candidats illimités.
                Sinon c'est Gratuit, offre normale.
              </p>
            </div>
          </label>
        </div>

        <button type="submit" disabled={loading} style={{ width: "100%", padding: 15, background: "black", color: "white", borderRadius: 10, border: "none", fontWeight: "bold", fontSize: 16, cursor: "pointer" }}>
          {loading ? "Publication..." : isPro ? "Publier en PRO - 5.000 F" : "Publier gratuitement"}
        </button>
      </form>
    </div>
  )
}