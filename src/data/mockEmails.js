// Dataset di email simulate per la modalità demo
const now = Date.now()
const h = (n) => new Date(now - n * 3600 * 1000).toISOString()

export const mockEmails = [
  {
    id: 'e1',
    from: { name: 'Marco Bianchi', email: 'marco.bianchi@studio.it' },
    subject: 'Possiamo vederci questa settimana?',
    preview: "Ciao, vorrei organizzare un incontro per discutere il progetto. Sei disponibile nei prossimi giorni?",
    body: "Ciao,\n\nvorrei organizzare un incontro per discutere lo stato del progetto e definire i prossimi passi. Sei disponibile nei prossimi giorni? Anche un caffè di mezz'ora va benissimo.\n\nGrazie,\nMarco",
    date: h(2),
    unread: true
  },
  {
    id: 'e2',
    from: { name: 'Giulia Rossi', email: 'g.rossi@cliente.com' },
    subject: 'URGENTE: problema con la fattura #2415',
    preview: "Buongiorno, c'è un errore importante nella fattura emessa ieri. Mi serve risposta entro oggi.",
    body: "Buongiorno,\n\nho riscontrato un errore importante nella fattura #2415 emessa ieri: l'IVA è calcolata al 22% invece che al 10%. Vi prego di emettere una nota di credito al più presto, mi serve risposta entro oggi per chiudere la contabilità.\n\nCordiali saluti,\nGiulia Rossi",
    date: h(4),
    unread: true
  },
  {
    id: 'e3',
    from: { name: 'Newsletter Tech', email: 'news@techdigest.io' },
    subject: 'Le 10 novità AI di questa settimana',
    preview: 'Una selezione delle notizie più rilevanti dal mondo dell\'intelligenza artificiale.',
    body: 'Una selezione delle notizie più rilevanti...',
    date: h(8),
    unread: false
  },
  {
    id: 'e4',
    from: { name: 'Luca Verdi', email: 'luca@partner.dev' },
    subject: 'Re: contratto di consulenza',
    preview: 'Ti ho rinviato la versione firmata con le ultime modifiche concordate.',
    body: "Ciao,\n\nti ho rinviato in allegato la versione firmata con le ultime modifiche concordate. Fammi sapere se serve altro.\n\nLuca",
    date: h(10),
    unread: true
  },
  {
    id: 'e5',
    from: { name: 'Anna Conti', email: 'anna.conti@hr.aziendaxyz.it' },
    subject: 'Proposta di colloquio venerdì',
    preview: 'Saremmo felici di incontrarti venerdì alle 10 nei nostri uffici.',
    body: "Gentile,\n\nsaremmo felici di incontrarti venerdì alle 10 nei nostri uffici di Milano. Confermami se l'orario va bene o se preferisci un altro slot.\n\nGrazie,\nAnna Conti — HR",
    date: h(20),
    unread: false
  },
  {
    id: 'e6',
    from: { name: 'Stefano Galli', email: 'stefano@fornitore.com' },
    subject: 'Preventivo aggiornato',
    preview: 'In allegato trovi il preventivo aggiornato con lo sconto promesso.',
    body: 'Ciao, in allegato il preventivo aggiornato con lo sconto promesso. Buona giornata.',
    date: h(30),
    unread: false
  },
  {
    id: 'e7',
    from: { name: 'Sara De Luca', email: 'sara.deluca@team.it' },
    subject: 'Ricordati la review di domani',
    preview: 'Solo un promemoria per la review di domani alle 14:30.',
    body: 'Ciao, solo un promemoria per la review di domani alle 14:30 in sala riunioni grande.',
    date: h(34),
    unread: false
  },
  {
    id: 'e8',
    from: { name: 'Federico Russo', email: 'federico.russo@agenziatop.it' },
    subject: 'Follow-up proposta marketing',
    preview: 'Non ho ricevuto riscontro alla proposta inviata la scorsa settimana.',
    body: "Ciao,\n\nnon ho ricevuto riscontro alla proposta inviata la scorsa settimana. Posso esserti utile chiarendo qualcosa? Resto a disposizione.\n\nFederico",
    date: h(50),
    unread: true
  }
]
