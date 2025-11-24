import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
    return twMerge(clsx(inputs))
}

// Fonction pour générer des PDF
export const generateEventPDF = (event) => {
    const content = `
    FICHE ÉVÉNEMENT - BLACK FRIDAY UNIVERSITAIRE
    ============================================

    🎯 ${event.title}
    📍 Catégorie: ${event.category}
    
    📖 DESCRIPTION
    ${event.fullDescription}
    
    📅 INFORMATIONS PRATIQUES
    • Date: ${event.date}
    • Heure: ${event.time}
    • Lieu: ${event.location}
    • Contact: ${event.contact}
    
    ✅ CONDITIONS DE PARTICIPATION
    ${event.conditions}
    
    📋 RÈGLES
    ${event.rules || 'Consulter le site pour les règles détaillées'}
    
    ---
    Black Friday Universitaire © 2024
    Site: http://blackfriday-univ.fr
  `;

    return content;
};

// Fonction pour le téléchargement
export const downloadFile = (content, filename, type = 'text/plain') => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
};