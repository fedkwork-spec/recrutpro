"use client"
import { useState } from "react"
import { supabase } from "@/lib/supabase"

export default function CreerOffre() {
  const [titre, setTitre] = useState("")
  const [entreprise, setEntreprise] = useState("")
  const [quartier, setQuartier] = useState("")
  const [typeSalaire, setTypeSalaire] = useState("fixe")
  const [salaire, setSalaire] = useState("")
  const [prime, setPrime] = useState("")
  const [description, setDescription] = useState("")
  const [whatsapp, setWhatsapp] = useState("")
  const [lien, setLien] = useState("")

  // NOUVEAU : Avantages
  const [avantages, setAvantages] = useState<string[]>([])
  const [docs, setDocs] = useState<string[]>([])

  function toggle(list: string[], setList: any, val: string) {
    if (list.includes(val)) setList(list.filter(x => x !== val))
    else setList([...list, val])
  }

  async function publier(e: React.FormEvent) {
    e.preventDefault()
    let salaireFinal = ""
    if (typeSalaire === "fixe") salaireFinal = salaire
    if (typeSalaire === "base-prime") salaireFinal = `Base ${salaire} + Primes ${prime}`
    if (typeSalaire === "entretien") salaireFinal = "À découvrir lors de l'entretien"

    const slug = titre.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + quartier.toLowerCase().replace(/[^a-z0-9]+/g, "-")
    
    const { error } = await supabase.from("offres").insert([
      { titre, entreprise, quartier, salaire: salaireFinal, description, whatsapp_recruteur: whatsapp, slug, avantages: avantages.join(", "), documents_demandes: docs.join(", ") }
    ])

    if (error) alert("Erreur: " + error.message)
    else setLien(`http://localhost:3000/postuler/${slug}`)
  }

  const inputStyle = { padding: 12, borderRadius: 8, border: "1px solid #ccc", width: "100%" }
  const checkStyle = { display: "flex", gap: 8, alignItems: "center", background: "#f7f7f7", padding: 10, borderRadius: 8 }

  return (
    <div style={{ maxWidth: 500, margin: "40px auto", padding: 20, fontFamily: "sans-serif" }}>
      <h1>Créer une offre</h1>
      {!lien ? (
        <form onSubmit={publier} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <input style={inputStyle} placeholder="Titre du poste" value={titre} onChange={e => setTitre(e.target.value)} required />
          <input style={inputStyle} placeholder="Nom de l'entreprise" value={entreprise} onChange={e => setEntreprise(e.target.value)} required />
          <input style={inputStyle} placeholder="Quartier" value={quartier} onChange={e => setQuartier(e.target.value)} required />

          <label style={{ fontWeight: "bold" }}>Type de salaire :</label>
          <select style={inputStyle} value={typeSalaire} onChange={e => setTypeSalaire(e.target.value)}>
            <option value="fixe">Salaire fixe</option>
            <option value="base-prime">Salaire de base + Primes</option>
            <option value="entretien">À découvrir lors de l'entretien</option>
          </select>
          {typeSalaire === "fixe" && <input style={inputStyle} placeholder="Salaire ex: 70 000 FCFA" value={salaire} onChange={e => setSalaire(e.target.value)} required />}
          {typeSalaire === "base-prime" && <>
            <input style={inputStyle} placeholder="Salaire de base" value={salaire} onChange={e => setSalaire(e.target.value)} required />
            <input style={inputStyle} placeholder="Primes ex: Commissions" value={prime} onChange={e => setPrime(e.target.value)} required />
          </>}

          <label style={{ fontWeight: "bold" }}>✅ Avantages au poste :</label>
          {["Transport", "Communication / Forfait", "Assurance santé", "Prime de rendement", "Logement"].map(a => (
            <label key={a} style={checkStyle}><input type="checkbox" checked={avantages.includes(a)} onChange={() => toggle(avantages, setAvantages, a)} /> {a}</label>
          ))}

          <label style={{ fontWeight: "bold" }}>📁 Documents à fournir si retenu(e) :</label>
          {["Carte d'identité", "CV", "Photo d'identité", "Acte de mariage (si marié légalement)", "Actes de naissance des enfants", "RIB / IBAN pour salaire", "Numéro CNSS"].map(d => (
            <label key={d} style={checkStyle}><input type="checkbox" checked={docs.includes(d)} onChange={() => toggle(docs, setDocs, d)} /> {d}</label>
          ))}

          <textarea style={inputStyle} placeholder="Description du poste..." value={description} onChange={e => setDescription(e.target.value)} required />
          <input style={inputStyle} placeholder="Votre WhatsApp" value={whatsapp} onChange={e => setWhatsapp(e.target.value)} required />
          <button style={{ padding: 14, background: "black", color: "white", borderRadius: 8, border: "none", fontWeight: "bold" }}>Publier l'offre</button>
        </form>
      ) : (
        <div style={{ background: "#e6ffed", padding: 20, borderRadius: 12 }}>
          <h3>✅ Offre publiée !</h3><p>{lien}</p>
          <button onClick={() => { navigator.clipboard.writeText(lien); alert("Lien copié !") }} style={{ padding: 10, background: "green", color: "white", border: "none", borderRadius: 8 }}>Copier le lien</button>
        </div>
      )}
    </div>
  )
}