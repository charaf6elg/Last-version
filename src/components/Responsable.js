import React, { useState } from 'react';
import '../App.css'; // ou garde ./Style/Global.css si tu veux, ça reste compatible

// Données initiales
const demandesInitiales = [
  { id: 1, nom: "Charaf", demandeId: "AB12", produit: "Stylo",    quantite: 12, date: "2025-07-01", statut: "en attente" },
  { id: 2, nom: "Sophie", demandeId: "CD34", produit: "Cahier",   quantite: 5,  date: "2025-06-15", statut: "accepté" },
  { id: 3, nom: "Jean",   demandeId: "EF56", produit: "Classeur", quantite: 8,  date: "2025-07-03", statut: "refusé" }
];

function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return isNaN(d) ? "" : d.toLocaleDateString("fr-FR");
}

function StatutBadge({ statut }) {
  const s = (statut || 'en attente').toLowerCase();
  const base = {
    display: 'inline-block',
    padding: '4px 8px',
    borderRadius: 12,
    fontSize: 12,
    fontWeight: 600,
    textTransform: 'lowercase',
    border: '1px solid transparent'
  };
  const styles = {
    'en attente': { backgroundColor: '#FFF3CD', color: '#856404', borderColor: '#f1e1a6' },
    'accepté':    { backgroundColor: '#D4EDDA', color: '#155724', borderColor: '#b7e1c4' },
    'refusé':     { backgroundColor: '#F8D7DA', color: '#721C24', borderColor: '#e9b3b9' },
  };
  return <span style={{ ...base, ...(styles[s] || styles['en attente']) }}>{s}</span>;
}

export default function Responsable() {
  const [demandes, setDemandes] = useState(demandesInitiales);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    nom: '',
    demandeId: '',
    produit: '',
    quantite: '',
    date: ''
  });

  // Met à jour le statut d'une demande (accept/reject)
  const traiterDemande = (id, action) => {
    setDemandes(prev =>
      prev.map(d =>
        d.id === id
          ? { ...d, statut: action === 'accept' ? 'accepté' : 'refusé' }
          : d
      )
    );
  };

  const ouvrirFormulaire = () => {
    setFormData({ nom: '', demandeId: '', produit: '', quantite: '', date: '' });
    setShowForm(true);
  };
  const fermerFormulaire = () => setShowForm(false);

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    const newId = demandes.length ? Math.max(...demandes.map(d => d.id)) + 1 : 1;

    const nouvelleDemande = {
      id: newId,
      ...formData,
      quantite: Number(formData.quantite),
      date: formData.date || new Date().toISOString().slice(0, 10),
      statut: 'en attente'
    };

    setDemandes(prev => [...prev, nouvelleDemande]);
    setFormData({ nom: '', demandeId: '', produit: '', quantite: '', date: '' });
    setShowForm(false);
  };

  return (
    <div className="main-content" style={{ padding: '1rem' }}>
      {/* ====== Styles embarqués repris d'AdminDemandes ====== */}
      <style>{`
        :root{
          --primary-500: #2f80ed;
          --primary-600: #2565c8;
          --muted: #7f8c8d;
          --bg: #f5f7fb;
          --card: #ffffff;
          --success: #2ecc71;
          --danger: #e74c3c;
          --glass: rgba(255,255,255,0.6);
        }
        body { background: var(--bg); font-family: "Inter", "Segoe UI", Roboto, sans-serif; color: #2b3742; }
        h2 { color: #1f2d3d; margin: 0 0 .25rem 0; font-weight: 700; }
        p { color: var(--muted); margin: 0 0 .5rem 0; }

        .btn { border-radius: 10px; padding: 8px 14px; font-weight: 600; letter-spacing: .2px; transition: transform .14s ease, box-shadow .14s ease; border: none; }
        .btn-primary {
          background: linear-gradient(90deg, var(--primary-500), var(--primary-600));
          color: white; box-shadow: 0 6px 18px rgba(47,128,237,0.18);
        }
        .btn-primary:hover { transform: translateY(-3px); box-shadow: 0 12px 30px rgba(47,128,237,0.2); }
        .btn-success { background: var(--success); color: white; }
        .btn-success:hover { transform: scale(1.03); }
        .btn-danger { background: var(--danger); color: white; }
        .btn-outline-secondary { background: transparent; border: 1px solid #d6dce1; color: #526574; }
        .btn-secondary { background: #f3f4f6; color: #111827; border: 1px solid #d6dce1; }
        .btn-close { background: transparent; border: none; font-size: 1.15rem; color: white; cursor: pointer; }

        .card { background: transparent; border: none; }
        .card-body { padding: 0; }

        table.table {
          width: 100%;
          border-collapse: collapse;
          background: var(--card);
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 8px 28px rgba(18,38,63,0.06);
          margin-bottom: 1rem;
        }
        table.table thead {
          background: linear-gradient(90deg, rgba(47,128,237,1), rgba(37,101,200,1));
          color: white;
        }
        table.table th, table.table td {
          padding: 12px 14px;
          text-align: left;
          vertical-align: middle;
          font-size: 0.95rem;
        }
        table.table tbody tr { transition: background .12s ease, transform .12s ease; border-bottom: 1px solid rgba(16,24,32,0.04); }
        table.table tbody tr:hover { background: linear-gradient(90deg, rgba(47,128,237,0.03), rgba(255,255,255,0.0)); transform: translateY(-2px); }
        .text-primary { color: #0b57c7 !important; font-weight: 700; }

        /* MODAL */
        .modal-overlay {
          position: fixed; inset: 0;
          background: linear-gradient(180deg, rgba(12,18,28,0.45), rgba(12,18,28,0.55));
          display: flex; align-items: center; justify-content: center; z-index: 2000;
          padding: 1rem;
        }
        .modal-content {
          width: 100%; max-width: 520px;
          background: linear-gradient(180deg, rgba(255,255,255,1), rgba(250,252,255,1));
          border-radius: 14px; overflow: hidden;
          box-shadow: 0 20px 60px rgba(10,20,40,0.35);
          animation: modal-pop .22s ease;
        }
        @keyframes modal-pop { from { opacity: 0; transform: translateY(12px) scale(.995);} to { opacity: 1; transform: translateY(0) scale(1);} }

        .modal-header {
          padding: 14px 18px;
          display:flex; align-items:center; justify-content:space-between;
          background: linear-gradient(90deg, var(--primary-500), var(--primary-600));
          color: white;
        }
        .modal-body { padding: 16px 18px; }
        .modal-footer { padding: 12px 18px; display:flex; justify-content:flex-end; gap:.5rem; background: #fbfdff; border-top: 1px solid #eef3f9; }

        /* Champs du formulaire dans le modal */
        .form-group { margin-bottom: .9rem; }
        .form-group label { display:block; font-weight:600; margin-bottom:.35rem; }
        .form-group input {
          width: 100%;
          padding: .5rem .6rem;
          border: 1px solid #e5ecf2;
          border-radius: 8px;
          font-size: .95rem;
          box-sizing: border-box;
        }

        @media (max-width: 640px) {
          .modal-content { max-width: 96%; }
        }
      `}</style>

      {/* En-tête */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <div>
          <h2>Liste des demandes</h2>
          <p style={{ margin: 0 }}>Valider/refuser les demandes avec le même design que AdminDemandes</p>
        </div>

        {/* Si tu ne veux pas d'ajout côté Responsable, tu peux masquer ce bouton */}
        <div>
          <button className="btn btn-primary" onClick={ouvrirFormulaire}>+ Ajouter</button>
        </div>
      </div>

      {/* Carte + Table (garde le marginLeft si tu le souhaites) */}
      <div className="card" style={{ marginLeft: "-200px" }}>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>Nom</th>
                  <th>ID</th>
                  <th>N° Demande</th>
                  <th>Produit</th>
                  <th>Dernière commande</th>
                  <th>Quantité</th>
                  <th>Statut</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {demandes.map(d => (
                  <tr key={d.id}>
                    <td>{d.nom}</td>
                    <td>{d.id}</td>
                    <td className="text-primary">{d.demandeId}</td>
                    <td>{d.produit}</td>
                    <td>{formatDate(d.date)}</td>
                    <td>{d.quantite}</td>
                    <td><StatutBadge statut={d.statut} /></td>
                    <td>
                      <button
                        className="btn btn-success btn-sm"
                        onClick={() => traiterDemande(d.id, 'accept')}
                        style={{ marginRight: 8 }}
                      >
                        Accepter
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => traiterDemande(d.id, 'reject')}
                      >
                        Refuser
                      </button>
                    </td>
                  </tr>
                ))}
                {demandes.length === 0 && (
                  <tr>
                    <td colSpan="8" className="text-center">Aucune demande</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal formulaire — même look & feel que AdminDemandes */}
      {showForm && (
        <div className="modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) fermerFormulaire(); }}>
          <div className="modal-content" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
            <div className="modal-header">
              <h5 id="modalTitle" style={{ margin: 0 }}>Ajouter une demande</h5>
              <button className="btn-close" onClick={fermerFormulaire} aria-label="Fermer">✕</button>
            </div>

            <div className="modal-body">
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Nom</label>
                  <input type="text" name="nom" value={formData.nom} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>N° Demande</label>
                  <input type="text" name="demandeId" value={formData.demandeId} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Produit</label>
                  <input type="text" name="produit" value={formData.produit} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Quantité</label>
                  <input type="number" min="1" name="quantite" value={formData.quantite} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Date</label>
                  <input type="date" name="date" value={formData.date} onChange={handleChange} />
                </div>
              </form>
            </div>

            <div className="modal-footer">
              <button className="btn btn-outline-secondary" onClick={fermerFormulaire}>
                Annuler
              </button>
              <button className="btn btn-primary" onClick={handleSubmit}>
                Enregistrer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
