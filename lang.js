/* Interface en français, allemand et italien (pages /fr/, /de/ et /it/). Chargé avant app.js ; la page anglaise ne l'utilise pas.
   Les titres d'articles restent dans leur langue : un lien externe n'est traduit que si son texte entier est dans la liste.
   Une ligne = anglais|français|allemand|italien. Un texte absent de la liste reste en anglais. */
'use strict';
(() => {
const L = {fr: 1, de: 2, it: 3}[document.documentElement.lang];
if (!L) return;
const ROWS = `
Alerts|Alertes|Warnungen|Avvisi
Show all|Tout afficher|Alle anzeigen|Mostra tutto
All|Tout|Alle|Tutti
Active alerts|Alertes actives|Aktive Warnungen|Avvisi attivi
Raised automatically over the last 7 days: new cyber incidents in Switzerland and phishing domains that imitate Swiss brands.|Levées automatiquement sur les 7 derniers jours : nouveaux incidents cyber en Suisse et domaines de hameçonnage qui imitent des marques suisses.|Automatisch ausgelöst in den letzten 7 Tagen: neue Cybervorfälle in der Schweiz und Phishing-Domains, die Schweizer Marken nachahmen.|Generati automaticamente negli ultimi 7 giorni: nuovi incidenti informatici in Svizzera e domini di phishing che imitano marchi svizzeri.
No alert in the last 7 days.|Aucune alerte ces 7 derniers jours.|Keine Warnung in den letzten 7 Tagen.|Nessun avviso negli ultimi 7 giorni.
Temporarily unavailable, retrying at the next update.|Indisponible pour le moment, nouvel essai à la prochaine mise à jour.|Vorübergehend nicht verfügbar, neuer Versuch bei der nächsten Aktualisierung.|Temporaneamente non disponibile, nuovo tentativo al prossimo aggiornamento.
HIGH|ÉLEVÉ|HOCH|ALTO
MEDIUM|MOYEN|MITTEL|MEDIO
Five sites, one project ↓|Cinq sites, un projet ↓|Fünf Websites, ein Projekt ↓|Cinque siti, un progetto ↓
One project, five free sites|Un projet, cinq sites gratuits|Ein Projekt, fünf kostenlose Websites|Un progetto, cinque siti gratuiti
Swiss Threat Watch is part of a family of five free sites about cybersecurity. Each one covers one subject, and The Threat Watch brings them together.|Swiss Threat Watch fait partie d’une famille de cinq sites gratuits sur la cybersécurité. Chacun traite un sujet, et The Threat Watch les réunit.|Swiss Threat Watch gehört zu einer Familie von fünf kostenlosen Websites über Cybersicherheit. Jede behandelt ein Thema, und The Threat Watch führt sie zusammen.|Swiss Threat Watch fa parte di una famiglia di cinque siti gratuiti sulla cibersicurezza. Ognuno tratta un tema e The Threat Watch li riunisce.
The entry page: the world, Europe and Switzerland at a glance.|La page d’entrée : le monde, l’Europe et la Suisse en un coup d’œil.|Die Einstiegsseite: Welt, Europa und Schweiz auf einen Blick.|La pagina d’ingresso: il mondo, l’Europa e la Svizzera in un colpo d’occhio.
Attacks, ransomware and exploited flaws worldwide.|Attaques, rançongiciels et failles exploitées dans le monde.|Angriffe, Ransomware und ausgenutzte Schwachstellen weltweit.|Attacchi, ransomware e vulnerabilità sfruttate nel mondo.
Attacks that use AI, and flaws in AI tools.|Attaques qui utilisent l’IA et failles des outils d’IA.|Angriffe mit KI und Schwachstellen in KI-Werkzeugen.|Attacchi che usano l’IA e vulnerabilità degli strumenti di IA.
Cyber threats in Switzerland, canton by canton.|Les cybermenaces en Suisse, canton par canton.|Cyberbedrohungen in der Schweiz, Kanton für Kanton.|Le minacce informatiche in Svizzera, cantone per cantone.
Practical guides, commands and scripts for IT and security.|Guides pratiques, commandes et scripts pour l’informatique et la sécurité.|Praktische Anleitungen, Befehle und Skripte für IT und Sicherheit.|Guide pratiche, comandi e script per l’informatica e la sicurezza.
● You are here|● Vous êtes ici|● Sie sind hier|● Sei qui
We support the fight against child abuse online|Nous soutenons la lutte contre les abus d’enfants en ligne|Wir unterstützen den Kampf gegen Kindesmissbrauch im Internet|Sosteniamo la lotta contro gli abusi sui minori online
Report illegal content, help Europol identify an object, or find help.|Signaler un contenu illégal, aider Europol à identifier un objet ou trouver de l’aide.|Illegale Inhalte melden, Europol bei der Identifizierung eines Gegenstands helfen oder Hilfe finden.|Segnalare contenuti illegali, aiutare Europol a identificare un oggetto o trovare aiuto.
See how you can help →|Voir comment aider →|So können Sie helfen →|Scopri come aiutare →
Cyber threats in Switzerland|Cybermenaces en Suisse|Cyberbedrohungen in der Schweiz|Minacce informatiche in Svizzera
Overview|Aperçu|Übersicht|Panoramica
Map|Carte|Karte|Mappa
Attacks|Attaques|Angriffe|Attacchi
Incidents|Incidents|Vorfälle|Incidenti
Data breaches|Fuites de données|Datenlecks|Fughe di dati
AI attacks|Attaques avec IA|KI-Angriffe|Attacchi con IA
Web attacks & malware|Attaques web et maliciels|Webangriffe und Schadsoftware|Attacchi web e malware
Ransomware|Rançongiciels|Ransomware|Ransomware
Hit by ransomware?|Victime d’un rançongiciel ?|Von Ransomware betroffen?|Colpiti da un ransomware?
Infostealers|Voleurs de données|Infostealer|Infostealer
Phishing|Hameçonnage|Phishing|Phishing
Protect|Se protéger|Schützen|Proteggersi
Was my data leaked?|Mes données ont-elles fuité ?|Sind meine Daten betroffen?|I miei dati sono trapelati?
My Swiss alerts|Mes alertes suisses|Meine Schweizer Meldungen|I miei avvisi svizzeri
Warnings & patches|Alertes et correctifs|Warnungen und Updates|Avvisi e aggiornamenti
Exposure|Exposition|Angriffsfläche|Esposizione
Swiss hosting and cloud|Hébergement et cloud suisses|Schweizer Hosting und Cloud|Hosting e cloud svizzeri
Regulation|Réglementation|Regulierung|Normativa
Archive|Archives|Archiv|Archivio
Register of attacks|Registre des attaques|Angriffsregister|Registro degli attacchi
Past weekly briefs|Résumés hebdomadaires passés|Frühere Wochenberichte|Riassunti settimanali passati
Monthly retrospectives|Rétrospectives mensuelles|Monatsrückblicke|Retrospettive mensili
Dashboard|Tableau de bord|Dashboard|Dashboard
Weekly brief|Résumé hebdo|Wochenbericht|Riassunto settimanale
Subscribe|S’abonner|Abonnieren|Abbonarsi
Search everything (Ctrl+K)|Tout rechercher (Ctrl+K)|Alles durchsuchen (Ctrl+K)|Cerca ovunque (Ctrl+K)
Search|Rechercher|Suchen|Cerca
Wall mode: full screen, views rotate every 20 s (Esc to exit)|Mode mural : plein écran, vues alternées toutes les 20 s (Esc pour quitter)|Wandmodus: Vollbild, Ansichten wechseln alle 20 s (Esc zum Beenden)|Modalità parete: schermo intero, viste alternate ogni 20 s (Esc per uscire)
Wall|Mural|Wand|Parete
Latest headlines|Derniers titres|Neueste Schlagzeilen|Ultimi titoli
LIVE|EN DIRECT|LIVE|IN DIRETTA
Without JavaScript the figures are updated a few times a day; details are in the|Sans JavaScript, les chiffres sont mis à jour quelques fois par jour ; les détails sont dans le|Ohne JavaScript werden die Zahlen einige Male pro Tag aktualisiert; Einzelheiten stehen im|Senza JavaScript le cifre sono aggiornate alcune volte al giorno; i dettagli sono nel
weekly brief|résumé hebdomadaire|Wochenbericht|riassunto settimanale
Threat intelligence for Switzerland · updated every 30 minutes|Veille des menaces pour la Suisse · mise à jour toutes les 30 minutes|Bedrohungslage für die Schweiz · alle 30 Minuten aktualisiert|Monitoraggio delle minacce per la Svizzera · aggiornato ogni 30 minuti
What is attacking|Ce qui attaque|Was|Che cosa attacca
Switzerland|la Suisse|die Schweiz|la Svizzera
, right now.|, en ce moment.| gerade angreift.|, in questo momento.
Everything about cyber threats in Switzerland, in one place.|Toutes les cybermenaces en Suisse, au même endroit.|Alle Cyberbedrohungen in der Schweiz an einem Ort.|Tutte le minacce informatiche in Svizzera, in un solo posto.
Refreshed every 30 minutes, every item linked to its source.|Mis à jour toutes les 30 minutes, chaque élément renvoie à sa source.|Alle 30 Minuten aktualisiert, jeder Eintrag mit Link zur Quelle.|Aggiornato ogni 30 minuti, ogni voce rimanda alla sua fonte.
Open the dashboard →|Ouvrir le tableau de bord →|Dashboard öffnen →|Apri la dashboard →
🔎 Was my data leaked? Check now|🔎 Mes données ont-elles fuité ? Vérifier|🔎 Sind meine Daten betroffen? Jetzt prüfen|🔎 I miei dati sono trapelati? Verifica
📒 Register of attacks|📒 Registre des attaques|📒 Angriffsregister|📒 Registro degli attacchi
Swiss weekly brief|Résumé hebdo suisse|Schweizer Wochenbericht|Riassunto settimanale svizzero
✉ Subscribe by e-mail|✉ S’abonner par e-mail|✉ Per E-Mail abonnieren|✉ Abbonarsi via e-mail
Attacks right now|Attaques en ce moment|Angriffe im Moment|Attacchi in corso
The latest cyberattacks against Swiss organisations and the latest AI-driven attacks seen in Switzerland, last 14 days.|Les dernières cyberattaques contre des organisations suisses et les dernières attaques menées avec l’IA en Suisse, sur 14 jours.|Die neuesten Cyberangriffe auf Schweizer Organisationen und die neuesten KI-gestützten Angriffe in der Schweiz, letzte 14 Tage.|Gli ultimi attacchi informatici contro organizzazioni svizzere e gli ultimi attacchi condotti con l’IA in Svizzera, negli ultimi 14 giorni.
Cyberattacks in Switzerland|Cyberattaques en Suisse|Cyberangriffe in der Schweiz|Attacchi informatici in Svizzera
All Swiss incidents →|Tous les incidents suisses →|Alle Schweizer Vorfälle →|Tutti gli incidenti svizzeri →
AI-driven attacks in Switzerland|Attaques avec IA en Suisse|KI-gestützte Angriffe in der Schweiz|Attacchi con IA in Svizzera
AI in Switzerland →|L’IA en Suisse →|KI in der Schweiz →|L’IA in Svizzera →
Cantons|Cantons|Kantone|Cantoni
Every city and organisation named in Swiss cyber news, placed on the map and ranked by canton; an organisation is placed where it is headquartered. Click a canton to see its news. Switch to ransomware or web attacks for the national view.|Chaque ville et organisation citée dans l’actualité cyber suisse, placée sur la carte et classée par canton ; une organisation est placée à son siège. Cliquez sur un canton pour voir ses actualités. Choisissez rançongiciels ou attaques web pour la vue nationale.|Jede Stadt und Organisation aus den Schweizer Cybernachrichten, auf der Karte und nach Kanton geordnet; Organisationen stehen an ihrem Hauptsitz. Klicken Sie auf einen Kanton, um seine Nachrichten zu sehen. Ransomware und Webangriffe zeigen die nationale Ansicht.|Ogni città e organizzazione citata nelle notizie cyber svizzere, sulla mappa e in classifica per cantone; un’organizzazione è collocata nella sua sede. Fate clic su un cantone per vederne le notizie. Ransomware e attacchi web mostrano la vista nazionale.
24 hours|24 heures|24 Stunden|24 ore
Cyber news|Actualités cyber|Cybernachrichten|Notizie cyber
Web attacks|Attaques web|Webangriffe|Attacchi web
Loading…|Chargement…|Wird geladen…|Caricamento…
Map loading…|Chargement de la carte…|Karte wird geladen…|Caricamento della mappa…
Month against month, canton by canton|Mois contre mois, canton par canton|Monat für Monat, Kanton für Kanton|Mese per mese, cantone per cantone
Stories naming the canton. Older figures can be incomplete.|Affaires citant le canton. Les chiffres plus anciens peuvent être incomplets.|Meldungen, die den Kanton nennen. Ältere Zahlen können unvollständig sein.|Notizie che citano il cantone. Le cifre più vecchie possono essere incomplete.
All 26 cantons: last publication and police search|Les 26 cantons : dernière publication et recherche police|Alle 26 Kantone: letzte Meldung und Polizeisuche|Tutti i 26 cantoni: ultima pubblicazione e ricerca polizia
Last story in our data that names the canton. The search link opens Google News for the cantonal police and cyber. Police news is read through press searches in German, French and Italian; cybercrimepolice.ch (Zurich police) is read directly.|Dernière affaire de nos données qui cite le canton. Le lien ouvre Google News pour la police cantonale et le cyber. Les nouvelles de police sont lues par des recherches de presse en allemand, français et italien ; cybercrimepolice.ch (police zurichoise) est lu directement.|Letzte Meldung in unseren Daten, die den Kanton nennt. Der Link öffnet Google News zur Kantonspolizei und zum Thema Cyber. Polizeimeldungen werden über Pressesuchen auf Deutsch, Französisch und Italienisch gelesen; cybercrimepolice.ch (Kantonspolizei Zürich) wird direkt gelesen.|Ultima notizia nei nostri dati che cita il cantone. Il link apre Google News per la polizia cantonale e il cyber. Le notizie di polizia sono lette tramite ricerche stampa in tedesco, francese e italiano; cybercrimepolice.ch (polizia di Zurigo) è letto direttamente.
Incidents and news|Incidents et actualités|Vorfälle und Nachrichten|Incidenti e notizie
Cyberattacks on Swiss organisations, alerts from Swiss authorities and Swiss cyber news, each story merged from every outlet that covered it. Coverage is taken from the press as published; Swiss Threat Watch does not confirm the facts.|Cyberattaques contre des organisations suisses, alertes des autorités et actualités cyber ; chaque affaire réunit tous les médias qui en ont parlé. Les informations sont reprises telles que publiées ; Swiss Threat Watch ne confirme pas les faits.|Cyberangriffe auf Schweizer Organisationen, Warnungen der Behörden und Cybernachrichten; jede Meldung fasst alle Medien zusammen, die darüber berichteten. Die Angaben stammen aus der Presse; Swiss Threat Watch bestätigt die Fakten nicht.|Attacchi informatici contro organizzazioni svizzere, avvisi delle autorità e notizie cyber; ogni caso riunisce tutte le testate che ne hanno parlato. Le informazioni sono riprese come pubblicate; Swiss Threat Watch non conferma i fatti.
Official alerts|Alertes officielles|Amtliche Warnungen|Avvisi ufficiali
AI|IA|KI|IA
All news|Toutes les actualités|Alle Nachrichten|Tutte le notizie
A Swiss incident is missing?|Il manque un incident suisse ?|Fehlt ein Schweizer Vorfall?|Manca un incidente svizzero?
Send us the link to the article|Envoyez-nous le lien de l’article|Senden Sie uns den Link zum Artikel|Inviateci il link all’articolo
: every report is checked by hand before it is added.| : chaque signalement est vérifié à la main avant d’être ajouté.|: Jede Meldung wird vor der Aufnahme von Hand geprüft.|: ogni segnalazione è verificata a mano prima di essere aggiunta.
Swiss cyber stories per day · 30 days|Affaires cyber suisses par jour · 30 jours|Schweizer Cybermeldungen pro Tag · 30 Tage|Notizie cyber svizzere al giorno · 30 giorni
other cyber stories|autres affaires cyber|andere Cybermeldungen|altre notizie cyber
AI-driven attacks|Attaques avec IA|KI-gestützte Angriffe|Attacchi con IA
Swiss stories about attacks that use or target artificial intelligence (deepfake fraud, AI-written phishing, attacks on AI tools and agents), and the flaws in AI tools most likely to be exploited. Full coverage on|Affaires suisses d’attaques qui utilisent ou visent l’intelligence artificielle (arnaques par deepfake, hameçonnage écrit par IA, attaques d’outils et d’agents IA), et failles d’outils IA les plus susceptibles d’être exploitées. Couverture complète sur|Schweizer Meldungen über Angriffe, die künstliche Intelligenz nutzen oder treffen (Deepfake-Betrug, KI-geschriebenes Phishing, Angriffe auf KI-Werkzeuge und -Agenten), und die Lücken in KI-Werkzeugen mit dem höchsten Risiko. Vollständig auf|Notizie svizzere su attacchi che usano o colpiscono l’intelligenza artificiale (truffe deepfake, phishing scritto con l’IA, attacchi a strumenti e agenti IA) e le falle degli strumenti IA più a rischio. Copertura completa su
. See also the|. Voir aussi les|. Siehe auch die|. Si vedano anche i
documented AI cases with victims in Switzerland|cas d’IA documentés avec des victimes en Suisse|dokumentierten KI-Fälle mit Opfern in der Schweiz|casi di IA documentati con vittime in Svizzera
, a separate list that is not added to the numbers here.|, une liste à part qui n’est pas ajoutée aux chiffres d’ici.|, eine separate Liste, die hier nicht mitgezählt wird.|, un elenco separato che non è sommato alle cifre qui.
New: what is|Nouveau : qu’est-ce que|Neu: Was ist|Novità: che cos’è
ARTEX, the AI attack framework, and how to defend yourself →|ARTEX, l’outil d’attaque par IA, et comment se défendre →|ARTEX, das KI-Angriffswerkzeug, und wie man sich schützt →|ARTEX, lo strumento di attacco con IA, e come difendersi →
In Switzerland|En Suisse|In der Schweiz|In Svizzera
Flaws in AI tools to patch first|Failles d’outils IA à corriger d’abord|Zuerst zu schliessende Lücken in KI-Werkzeugen|Falle degli strumenti IA da correggere per prime
All AI vulnerabilities →|Toutes les failles IA →|Alle KI-Schwachstellen →|Tutte le vulnerabilità IA →
Ransomware in Switzerland|Rançongiciels en Suisse|Ransomware in der Schweiz|Ransomware in Svizzera
What extortion gangs claim on their leak sites about Swiss organisations. A claim is the gang’s own assertion and may be exaggerated or false. Organisations are never named here: only volumes, gangs and sectors.|Ce que les groupes d’extorsion revendiquent sur leurs sites à propos d’organisations suisses. Une revendication est l’affirmation du groupe ; elle peut être exagérée ou fausse. Les organisations ne sont jamais nommées ici : seulement les volumes, les groupes et les secteurs.|Was Erpressergruppen auf ihren Leak-Seiten über Schweizer Organisationen behaupten. Eine solche Behauptung stammt von der Gruppe selbst und kann übertrieben oder falsch sein. Organisationen werden hier nie genannt: nur Mengen, Gruppen und Branchen.|Ciò che i gruppi di estorsione rivendicano sui loro siti riguardo a organizzazioni svizzere. Una rivendicazione è un’affermazione del gruppo e può essere esagerata o falsa. Le organizzazioni non sono mai nominate qui: solo volumi, gruppi e settori.
Claims per week|Revendications par semaine|Behauptungen pro Woche|Rivendicazioni a settimana
Groups · 90 days|Groupes · 90 jours|Gruppen · 90 Tage|Gruppi · 90 giorni
Sectors · 90 days|Secteurs · 90 jours|Branchen · 90 Tage|Settori · 90 giorni
Groups that hit Switzerland · 90 days|Groupes ayant visé la Suisse · 90 jours|Gruppen mit Zielen in der Schweiz · 90 Tage|Gruppi che hanno colpito la Svizzera · 90 giorni
Go further on Ransomware.live|En savoir plus sur Ransomware.live|Mehr auf Ransomware.live|Per saperne di più su Ransomware.live
Independent leak-site monitoring we use as a source. Their pages, their data:|Surveillance indépendante des sites de fuites, que nous utilisons comme source. Leurs pages, leurs données :|Unabhängige Beobachtung der Leak-Seiten, eine unserer Quellen. Ihre Seiten, ihre Daten:|Monitoraggio indipendente dei siti di leak, che usiamo come fonte. Le loro pagine, i loro dati:
Swiss victims map|Carte des victimes suisses|Karte der Schweizer Opfer|Mappa delle vittime svizzere
Cyberattacks in the press|Cyberattaques dans la presse|Cyberangriffe in der Presse|Attacchi informatici nella stampa
Ransom negotiations|Négociations de rançon|Lösegeldverhandlungen|Negoziazioni di riscatto
SEC 8-K disclosures|Déclarations SEC 8-K|SEC-8-K-Meldungen|Comunicazioni SEC 8-K
All groups|Tous les groupes|Alle Gruppen|Tutti i gruppi
Country map|Carte par pays|Länderkarte|Mappa per paese
Attack map|Carte des attaques|Angriffskarte|Mappa degli attacchi
Source:|Source :|Quelle:|Fonte:
Sources:|Sources :|Quellen:|Fonti:
Swiss victims map on Ransomware.live →|Carte des victimes suisses sur Ransomware.live →|Karte der Schweizer Opfer auf Ransomware.live →|Mappa delle vittime svizzere su Ransomware.live →
· world and European comparison on|· comparaison mondiale et européenne sur|· Vergleich weltweit und in Europa auf|· confronto mondiale ed europeo su
First steps, free tools to identify the ransomware and recover files, and a lookup of ransom-note file names. We never publish the text of ransom notes: they contain the criminals’ contact details.|Premiers gestes, outils gratuits pour identifier le rançongiciel et récupérer des fichiers, et recherche par nom de demande de rançon. Nous ne publions jamais le texte des demandes : elles contiennent les coordonnées des criminels.|Erste Schritte, kostenlose Werkzeuge zum Erkennen der Ransomware und zum Wiederherstellen von Dateien sowie eine Suche nach Dateinamen von Erpresserschreiben. Den Text veröffentlichen wir nie: Er enthält Kontaktdaten der Kriminellen.|Primi passi, strumenti gratuiti per identificare il ransomware e recuperare i file, e ricerca per nome del messaggio di riscatto. Non pubblichiamo mai il testo dei messaggi: contengono i contatti dei criminali.
What to do first|Que faire en premier|Was zuerst zu tun ist|Che cosa fare subito
Isolate|Isolez|Isolieren Sie|Isolate
the infected computers: unplug the network cable and Wi-Fi, but do not switch them off (evidence stays in memory).|les ordinateurs infectés : débranchez le câble réseau et le Wi-Fi, mais ne les éteignez pas (des preuves restent en mémoire).|die infizierten Computer: Netzwerkkabel und WLAN trennen, aber nicht ausschalten (Spuren bleiben im Arbeitsspeicher).|i computer infetti: scollegate il cavo di rete e il Wi-Fi, ma non spegneteli (le prove restano in memoria).
Do not pay and do not contact|Ne payez pas et ne contactez pas|Zahlen Sie nicht und kontaktieren Sie|Non pagate e non contattate
the attackers before getting professional advice.|les attaquants avant d’avoir un avis professionnel.|die Angreifer nicht, bevor Sie fachlichen Rat haben.|gli aggressori prima di aver ricevuto un parere professionale.
Keep|Gardez|Behalten Sie|Conservate
the ransom note and one encrypted file: they identify the ransomware.|la demande de rançon et un fichier chiffré : ils identifient le rançongiciel.|das Erpresserschreiben und eine verschlüsselte Datei: Damit lässt sich die Ransomware erkennen.|il messaggio di riscatto e un file cifrato: identificano il ransomware.
Report it.|Annoncez l’attaque.|Melden Sie den Angriff.|Segnalate l’attacco.
In Switzerland:|En Suisse :|In der Schweiz:|In Svizzera:
NCSC reporting form|formulaire d’annonce de l’OFCS|Meldeformular des BACS|modulo di segnalazione dell’UFCS
and your cantonal police (emergency 117). Forward phishing e-mails to|et votre police cantonale (urgence 117). Transférez les e-mails d’hameçonnage à|und Ihre Kantonspolizei (Notruf 117). Leiten Sie Phishing-E-Mails weiter an|e la vostra polizia cantonale (emergenza 117). Inoltrate le e-mail di phishing a
. Critical infrastructures must report attacks that meet the legal criteria to the NCSC within 24 hours of discovery.|. Les infrastructures critiques doivent annoncer à l’OFCS les attaques qui remplissent les critères légaux dans les 24 heures après leur découverte.|. Kritische Infrastrukturen müssen dem BACS Angriffe, die die gesetzlichen Kriterien erfüllen, innert 24 Stunden nach der Entdeckung melden.|. Le infrastrutture critiche devono segnalare all’UFCS gli attacchi che soddisfano i criteri di legge entro 24 ore dalla scoperta.
Check for a free decryptor|Cherchez un déchiffreur gratuit|Suchen Sie nach einem kostenlosen Entschlüsselungswerkzeug|Cercate uno strumento di decifratura gratuito
before anything else (links below).|avant toute autre chose (liens ci-dessous).|vor allem anderen (Links unten).|prima di ogni altra cosa (link sotto).
No More Ransom · free decryptors|No More Ransom · déchiffreurs gratuits|No More Ransom · kostenlose Entschlüsselung|No More Ransom · decifratori gratuiti
ID Ransomware · identify it|ID Ransomware · l’identifier|ID Ransomware · erkennen|ID Ransomware · identificarlo
Ransom notes (Ransomware.live)|Demandes de rançon (Ransomware.live)|Erpresserschreiben (Ransomware.live)|Messaggi di riscatto (Ransomware.live)
Which group uses this ransom note?|Quel groupe utilise cette demande de rançon ?|Welche Gruppe verwendet dieses Erpresserschreiben?|Quale gruppo usa questo messaggio di riscatto?
Type the file name of the note you found (for example|Tapez le nom du fichier trouvé (par exemple|Geben Sie den gefundenen Dateinamen ein (zum Beispiel|Digitate il nome del file trovato (per esempio
or|ou|oder|o
and|et|und|e
Ransom note file name…|Nom du fichier de rançon…|Dateiname des Erpresserschreibens…|Nome del file di riscatto…
File names from|Noms de fichiers de|Dateinamen von|Nomi dei file da
(MIT licence); only the names are used. A name can be shared by several groups: confirm with ID Ransomware.|(licence MIT) ; seuls les noms sont utilisés. Plusieurs groupes peuvent partager un nom : confirmez avec ID Ransomware.|(MIT-Lizenz); nur die Namen werden verwendet. Mehrere Gruppen können denselben Namen nutzen: mit ID Ransomware bestätigen.|(licenza MIT); si usano solo i nomi. Più gruppi possono condividere un nome: confermate con ID Ransomware.
Malware that silently steals saved passwords and browser sessions; the stolen logs are one of the most common ways ransomware gangs get into Swiss organisations. The families active this week, stealer servers hosted on hacked Swiss websites (not named) and the latest news.|Des maliciels qui volent discrètement les mots de passe enregistrés et les sessions du navigateur ; ces données volées sont l’une des portes d’entrée les plus courantes des groupes de rançongiciels en Suisse. Les familles actives cette semaine, les serveurs hébergés sur des sites suisses piratés (non nommés) et les dernières nouvelles.|Schadsoftware, die unbemerkt gespeicherte Passwörter und Browsersitzungen stiehlt; diese Daten sind einer der häufigsten Wege, wie Ransomware-Gruppen in Schweizer Organisationen gelangen. Die aktiven Familien dieser Woche, Server auf gehackten Schweizer Websites (nicht genannt) und die neuesten Nachrichten.|Malware che ruba di nascosto le password salvate e le sessioni del browser; questi dati sono una delle vie più comuni con cui i gruppi ransomware entrano nelle organizzazioni svizzere. Le famiglie attive questa settimana, i server ospitati su siti svizzeri violati (non nominati) e le ultime notizie.
Command servers · 7 days|Serveurs de commande · 7 jours|Steuerungsserver · 7 Tage|Server di comando · 7 giorni
New samples · 7 days|Nouveaux échantillons · 7 jours|Neue Muster · 7 Tage|Nuovi campioni · 7 giorni
Latest Swiss news|Dernières nouvelles suisses|Neueste Schweizer Nachrichten|Ultime notizie svizzere
, Swiss press.|, presse suisse.|, Schweizer Presse.|, stampa svizzera.
Check whether your e-mail address, password or company domain appears in a known leak. Free checks by independent services. They open on their site; nothing is sent from here. No result does not prove that nothing leaked.|Vérifiez si votre adresse e-mail, votre mot de passe ou le domaine de votre entreprise figure dans une fuite connue. Contrôles gratuits par des services indépendants, sur leur propre site ; rien n’est envoyé d’ici. Aucun résultat ne prouve pas que rien n’a fuité.|Prüfen Sie, ob Ihre E-Mail-Adresse, Ihr Passwort oder die Domain Ihrer Firma in einem bekannten Datenleck vorkommt. Kostenlose Prüfungen unabhängiger Dienste auf deren eigener Website; von hier wird nichts gesendet. Kein Treffer beweist nicht, dass nichts abgeflossen ist.|Verificate se il vostro indirizzo e-mail, la password o il dominio aziendale compare in una fuga nota. Verifiche gratuite di servizi indipendenti, sul loro sito; da qui non viene inviato nulla. Nessun risultato non prova che nulla sia trapelato.
E-mail and password|E-mail et mot de passe|E-Mail und Passwort|E-mail e password
Check an e-mail address|Vérifier une adresse e-mail|Eine E-Mail-Adresse prüfen|Verificare un indirizzo e-mail
Check a password|Vérifier un mot de passe|Ein Passwort prüfen|Verificare una password
See all known breaches|Voir toutes les fuites connues|Alle bekannten Datenlecks ansehen|Vedere tutte le fughe note
Check data seized by the police|Vérifier les données saisies par la police|Von der Polizei beschlagnahmte Daten prüfen|Verificare i dati sequestrati dalla polizia
Check your hack · Dutch police ↗|Check your hack · police néerlandaise ↗|Check your hack · niederländische Polizei ↗|Check your hack · polizia olandese ↗
Second check of an e-mail address|Deuxième contrôle d’une adresse e-mail|Zweite Prüfung einer E-Mail-Adresse|Seconda verifica di un indirizzo e-mail
Identity Leak Checker · HPI, answer by e-mail ↗|Identity Leak Checker · HPI, réponse par e-mail ↗|Identity Leak Checker · HPI, Antwort per E-Mail ↗|Identity Leak Checker · HPI, risposta via e-mail ↗
Get alerts for new breaches|Être averti des nouvelles fuites|Bei neuen Datenlecks benachrichtigt werden|Ricevere avvisi sulle nuove fughe
Company|Entreprise|Firma|Azienda
Check a company domain|Vérifier un domaine d’entreprise|Eine Firmendomain prüfen|Verificare un dominio aziendale
Check all addresses of your own domain|Vérifier toutes les adresses de votre domaine|Alle Adressen der eigenen Domain prüfen|Verificare tutti gli indirizzi del proprio dominio
Have I Been Pwned · sign-in needed ↗|Have I Been Pwned · connexion nécessaire ↗|Have I Been Pwned · Anmeldung nötig ↗|Have I Been Pwned · accesso necessario ↗
Advice for companies|Conseils pour les entreprises|Empfehlungen für Firmen|Consigli per le aziende
NCSC (OFCS / BACS) ↗|OFCS ↗|BACS ↗|UFCS ↗
Swiss security advice and checks|Conseils et tests de sécurité suisses|Schweizer Sicherheitstipps und Tests|Consigli e test di sicurezza svizzeri
Search a ransomware claim|Chercher une revendication|Eine Ransomware-Behauptung suchen|Cercare una rivendicazione
Second opinion on leak-site claims|Deuxième avis sur les revendications|Zweite Meinung zu Leak-Seiten|Secondo parere sulle rivendicazioni
Your data leaked: what to do|Vos données ont fuité : que faire|Ihre Daten sind abgeflossen: was tun|I vostri dati sono trapelati: che cosa fare
Find out what leaked.|Sachez ce qui a fuité.|Finden Sie heraus, was betroffen ist.|Scoprite che cosa è trapelato.
Read the notice from the company, or check the breach with the links above. The right steps depend on the kind of data.|Lisez l’avis de l’entreprise ou vérifiez la fuite avec les liens ci-dessus. Les bons gestes dépendent du type de données.|Lesen Sie die Mitteilung der Firma oder prüfen Sie das Datenleck mit den Links oben. Die richtigen Schritte hängen von der Art der Daten ab.|Leggete l’avviso dell’azienda o verificate la fuga con i link qui sopra. I passi giusti dipendono dal tipo di dati.
Password:|Mot de passe :|Passwort:|Password:
change it on that account and everywhere you used the same one. Use a password manager and turn on two-step sign-in, or a passkey.|changez-le sur ce compte et partout où vous l’avez réutilisé. Utilisez un gestionnaire de mots de passe et activez la connexion en deux étapes ou une clé d’accès.|Ändern Sie es bei diesem Konto und überall, wo Sie dasselbe verwendet haben. Nutzen Sie einen Passwortmanager und aktivieren Sie die Anmeldung in zwei Schritten oder einen Passkey.|cambiatela su quell’account e ovunque l’abbiate riutilizzata. Usate un gestore di password e attivate l’accesso in due passaggi o una passkey.
If malware stole it|Si un maliciel l’a volé|Wenn Schadsoftware es gestohlen hat|Se l’ha rubata un malware
(infostealer): stop using the infected computer. From a clean device, change your passwords right away, starting with your e-mail account, and sign out of all sessions. Then clean or reinstall the computer before you use it again.|(voleur de données) : n’utilisez plus l’ordinateur infecté. Depuis un appareil sain, changez tout de suite vos mots de passe, en commençant par votre e-mail, et fermez toutes les sessions. Nettoyez ou réinstallez l’ordinateur avant de le réutiliser.|(Infostealer): Verwenden Sie den infizierten Computer nicht mehr. Ändern Sie auf einem sauberen Gerät sofort Ihre Passwörter, zuerst beim E-Mail-Konto, und melden Sie alle Sitzungen ab. Bereinigen Sie den Computer oder installieren Sie ihn neu, bevor Sie ihn wieder nutzen.|(infostealer): non usate più il computer infetto. Da un dispositivo pulito cambiate subito le password, iniziando dall’e-mail, e chiudete tutte le sessioni. Ripulite o reinstallate il computer prima di riutilizzarlo.
Bank card or account:|Carte ou compte bancaire :|Bankkarte oder Konto:|Carta o conto bancario:
call your bank, have the card replaced and watch your statements.|appelez votre banque, faites remplacer la carte et surveillez vos relevés.|Rufen Sie Ihre Bank an, lassen Sie die Karte ersetzen und prüfen Sie Ihre Auszüge.|chiamate la banca, fate sostituire la carta e controllate gli estratti conto.
Identity document:|Pièce d’identité :|Ausweis:|Documento d’identità:
ask the authority that issued it what to do, and keep a copy of the breach notice in case someone uses your identity.|demandez à l’autorité qui l’a délivrée que faire, et gardez une copie de l’avis de fuite au cas où quelqu’un utiliserait votre identité.|Fragen Sie die ausstellende Behörde, was zu tun ist, und behalten Sie eine Kopie der Mitteilung, falls jemand Ihre Identität missbraucht.|chiedete all’autorità che l’ha rilasciato che cosa fare e conservate una copia dell’avviso, nel caso qualcuno usi la vostra identità.
Expect targeted scams.|Attendez-vous à des arnaques ciblées.|Rechnen Sie mit gezieltem Betrug.|Aspettatevi truffe mirate.
A caller or e-mail that knows your real data is not proof. Hang up and call back on the official number.|Un appel ou un e-mail qui connaît vos vraies données n’est pas une preuve. Raccrochez et rappelez le numéro officiel.|Dass ein Anrufer oder eine E-Mail Ihre echten Daten kennt, beweist nichts. Legen Sie auf und rufen Sie die offizielle Nummer an.|Una chiamata o un’e-mail che conosce i vostri dati reali non è una prova. Riagganciate e richiamate il numero ufficiale.
Do not look for the leaked files|Ne cherchez pas les fichiers volés|Suchen Sie nicht nach den gestohlenen Dateien|Non cercate i file trapelati
and do not pay anyone who promises to delete your data: nobody can prove it was deleted.|et ne payez personne qui promet d’effacer vos données : nul ne peut prouver qu’elles l’ont été.|und zahlen Sie niemandem, der verspricht, Ihre Daten zu löschen: Niemand kann das beweisen.|e non pagate chi promette di cancellare i vostri dati: nessuno può provarlo.
(Federal Office for Cyber Security, OFCS / BACS): it gives a first assessment and recommended measures.|(Office fédéral de la cybersécurité) : il donne une première évaluation et des mesures recommandées.|(Bundesamt für Cybersicherheit): Es gibt eine erste Einschätzung und empfiehlt Massnahmen.|(Ufficio federale della cibersicurezza): fornisce una prima valutazione e le misure consigliate.
If your data is misused:|Si vos données sont utilisées :|Wenn Ihre Daten missbraucht werden:|Se i vostri dati sono usati abusivamente:
file a complaint with your cantonal police (|déposez plainte auprès de votre police cantonale (|Erstatten Sie Anzeige bei Ihrer Kantonspolizei (|sporgete denuncia alla vostra polizia cantonale (
find a police station|trouver un poste de police|Polizeiposten finden|trovare un posto di polizia
). Emergency: 117. The NCSC does not take criminal complaints.|). Urgence : 117. L’OFCS ne reçoit pas les plaintes pénales.|). Notruf: 117. Das BACS nimmt keine Strafanzeigen entgegen.|). Emergenza: 117. L’UFCS non riceve denunce penali.
Organisations: a breach that is likely to put people at high risk must be reported to the|Organisations : une fuite qui présente probablement un risque élevé pour des personnes doit être annoncée au|Organisationen: Ein Datenleck mit voraussichtlich hohem Risiko für Personen ist zu melden an den|Organizzazioni: una violazione che comporta probabilmente un rischio elevato per le persone va notificata all’
FDPIC|PFPDT|EDÖB|IFPDT
. Operators of critical infrastructure must report cyberattacks that meet the legal criteria to the NCSC within 24 hours of discovery. NCSC guide:|. Les exploitants d’infrastructures critiques doivent annoncer à l’OFCS les cyberattaques qui remplissent les critères légaux dans les 24 heures après leur découverte. Guide de l’OFCS :|. Betreiberinnen kritischer Infrastrukturen müssen dem BACS Cyberangriffe, die die gesetzlichen Kriterien erfüllen, innert 24 Stunden nach der Entdeckung melden. Leitfaden des BACS:|. I gestori di infrastrutture critiche devono segnalare all’UFCS i ciberattacchi che soddisfano i criteri di legge entro 24 ore dalla scoperta. Guida dell’UFCS:
A data leak, what next?|Une fuite de données, et après ?|Datenleck, was nun?|Una fuga di dati, e adesso?
Swiss organisations whose data leaked|Organisations suisses dont des données ont fuité|Schweizer Organisationen mit Datenlecks|Organizzazioni svizzere con dati trapelati
Who was breached, how many accounts, and which data. Are you a customer or an employee of one of them?|Qui a été touché, combien de comptes et quelles données. Êtes-vous client ou employé de l’une d’elles ?|Wer betroffen ist, wie viele Konten und welche Daten. Sind Sie Kundin, Kunde oder angestellt bei einer davon?|Chi è stato colpito, quanti account e quali dati. Siete clienti o dipendenti di una di esse?
Check your e-mail address|Vérifiez votre adresse e-mail|Prüfen Sie Ihre E-Mail-Adresse|Verificate il vostro indirizzo e-mail
and read|et lisez|und lesen Sie|e leggete
what to do, with the Swiss contacts|que faire, avec les contacts suisses|was zu tun ist, mit den Schweizer Kontakten|che cosa fare, con i contatti svizzeri
(CC BY 4.0). Counts are accounts loaded, not verified victims. All years; not complete, many Swiss breaches never reach this catalogue.|(CC BY 4.0). Les nombres sont des comptes enregistrés, pas des victimes vérifiées. Toutes les années ; liste incomplète, beaucoup de fuites suisses n’y figurent jamais.|(CC BY 4.0). Gezählt werden erfasste Konten, nicht bestätigte Opfer. Alle Jahre; unvollständig, viele Schweizer Datenlecks erscheinen dort nie.|(CC BY 4.0). I numeri sono account registrati, non vittime verificate. Tutti gli anni; elenco incompleto, molte fughe svizzere non vi compaiono mai.
How an organisation counts as Swiss|Quand une organisation compte comme suisse|Wann eine Organisation als schweizerisch gilt|Quando un’organizzazione è considerata svizzera
. Worldwide list:|. Liste mondiale :|. Weltweite Liste:|. Elenco mondiale:
Phishing targeting Swiss brands|Hameçonnage visant des marques suisses|Phishing gegen Schweizer Marken|Phishing contro marchi svizzeri
Domains imitating Swiss brands (Swiss Post, PostFinance, SBB CFF FFS, Swisscom, Swiss banks and public services): phishing URLs reported by public feeds and newly issued TLS certificates that often appear days before the first e-mail. Domains are defanged; a certificate match is a lead, not proof of malicious intent.|Domaines imitant des marques suisses (La Poste, PostFinance, CFF, Swisscom, banques et services publics) : adresses signalées par des flux publics et nouveaux certificats TLS, souvent visibles des jours avant le premier e-mail. Les domaines sont rendus inactifs ; un certificat est une piste, pas une preuve d’intention malveillante.|Domains, die Schweizer Marken nachahmen (Post, PostFinance, SBB, Swisscom, Banken und Behörden): gemeldete Phishing-Adressen aus öffentlichen Quellen und neue TLS-Zertifikate, die oft Tage vor der ersten E-Mail erscheinen. Die Domains sind entschärft; ein Zertifikat ist ein Hinweis, kein Beweis für böse Absicht.|Domini che imitano marchi svizzeri (La Posta, PostFinance, FFS, Swisscom, banche e servizi pubblici): indirizzi segnalati da fonti pubbliche e nuovi certificati TLS, spesso visibili giorni prima della prima e-mail. I domini sono resi inattivi; un certificato è un indizio, non una prova di intento malevolo.
By brand|Par marque|Nach Marke|Per marchio
Internet exposure in Switzerland|Exposition sur Internet en Suisse|Angriffsfläche im Internet in der Schweiz|Esposizione su Internet in Svizzera
Swiss hosts exposing remote-access and edge products that are frequent ransomware entry points. Counts from Internet-wide scans, refreshed daily. Aggregate figures only, no IP addresses.|Serveurs suisses exposant des produits d’accès à distance et de périmètre, portes d’entrée fréquentes des rançongiciels. Chiffres issus de scans d’Internet, mis à jour chaque jour. Totaux seulement, aucune adresse IP.|Schweizer Systeme mit offen erreichbaren Fernzugriffs- und Netzwerkprodukten, häufige Einfallstore für Ransomware. Zahlen aus internetweiten Scans, täglich aktualisiert. Nur Gesamtzahlen, keine IP-Adressen.|Sistemi svizzeri che espongono prodotti di accesso remoto e di rete, vie d’ingresso frequenti del ransomware. Cifre da scansioni di Internet, aggiornate ogni giorno. Solo totali, nessun indirizzo IP.
Warnings and patches|Alertes et correctifs|Warnungen und Updates|Avvisi e aggiornamenti
Warnings published by Swiss authorities (NCSC/BACS, cantonal police, federal and cantonal administrations) and the flaws already exploited by attackers that Swiss organisations should patch first. CVSS = severity (0–10) · EPSS = probability of exploitation in the next 30 days.|Alertes des autorités suisses (OFCS, polices cantonales, administrations fédérale et cantonales) et failles déjà exploitées que les organisations suisses devraient corriger d’abord. CVSS = gravité (0–10) · EPSS = probabilité d’exploitation dans les 30 prochains jours.|Warnungen der Schweizer Behörden (BACS, Kantonspolizeien, Bundes- und Kantonsverwaltungen) und bereits ausgenutzte Schwachstellen, die Schweizer Organisationen zuerst schliessen sollten. CVSS = Schweregrad (0–10) · EPSS = Wahrscheinlichkeit einer Ausnutzung in den nächsten 30 Tagen.|Avvisi delle autorità svizzere (UFCS, polizie cantonali, amministrazioni federale e cantonali) e falle già sfruttate che le organizzazioni svizzere dovrebbero correggere per prime. CVSS = gravità (0–10) · EPSS = probabilità di sfruttamento nei prossimi 30 giorni.
Warnings from Swiss authorities|Alertes des autorités suisses|Warnungen der Schweizer Behörden|Avvisi delle autorità svizzere
NCSC / BACS →|OFCS →|BACS →|UFCS →
Exploited flaws to patch first|Failles exploitées à corriger d’abord|Ausgenutzte Lücken, zuerst zu schliessen|Falle sfruttate da correggere per prime
My stack and all vulnerabilities on ExploitWatch →|Mes produits et toutes les failles sur ExploitWatch →|Meine Produkte und alle Schwachstellen auf ExploitWatch →|I miei prodotti e tutte le vulnerabilità su ExploitWatch →
Web attacks and malware|Attaques web et maliciels|Webangriffe und Schadsoftware|Attacchi web e malware
Share of the world’s mitigated web attacks aimed at Switzerland (Cloudflare Radar), and malware infrastructure seen on Swiss domains (abuse.ch ThreatFox).|Part des attaques web bloquées dans le monde qui visent la Suisse (Cloudflare Radar), et infrastructures de maliciels vues sur des domaines suisses (abuse.ch ThreatFox).|Anteil der weltweit abgewehrten Webangriffe, die auf die Schweiz zielen (Cloudflare Radar), und Schadsoftware-Infrastruktur auf Schweizer Domains (abuse.ch ThreatFox).|Quota degli attacchi web bloccati nel mondo diretti alla Svizzera (Cloudflare Radar) e infrastrutture malware viste su domini svizzeri (abuse.ch ThreatFox).
Web attacks on Swiss sites|Attaques web contre les sites suisses|Webangriffe auf Schweizer Websites|Attacchi web contro i siti svizzeri
daily average|moyenne par jour|Tagesdurchschnitt|media giornaliera
7 days|7 jours|7 Tage|7 giorni
30 days|30 jours|30 Tage|30 giorni
90 days|90 jours|90 Tage|90 giorni
Incidents · 30 d|Incidents · 30 j|Vorfälle · 30 T|Incidenti · 30 g
Official alerts · 30 d|Alertes officielles · 30 j|Amtliche Warnungen · 30 T|Avvisi ufficiali · 30 g
Ransomware claims · 30 d|Revendications · 30 j|Ransomware-Behauptungen · 30 T|Rivendicazioni ransomware · 30 g
Figures as of|Chiffres au|Zahlen vom|Cifre al
incidents|incidents|Vorfälle|incidenti
🛡 Child Online Safety|🛡 Protection des enfants en ligne|🛡 Kinderschutz im Internet|🛡 Protezione dei minori online
Share per day|Part par jour|Anteil pro Tag|Quota giornaliera
usual level (median, 90 days)|niveau normal (médiane, 90 jours)|üblicher Wert (Median, 90 Tage)|livello normale (mediana, 90 giorni)
unusual: more than twice the usual level|inhabituel : plus du double du niveau normal|ungewöhnlich: mehr als das Doppelte des üblichen Werts|insolito: più del doppio del livello normale
No unusual day in this period.|Aucun jour inhabituel sur cette période.|Kein ungewöhnlicher Tag in diesem Zeitraum.|Nessun giorno insolito in questo periodo.
, licence|, licence|, Lizenz|, licenza
. A share says nothing about the number of attacks, only how Switzerland compares with the rest of the world.|. Une part ne dit rien du nombre d’attaques, seulement comment la Suisse se situe par rapport au reste du monde.|. Ein Anteil sagt nichts über die Zahl der Angriffe, nur wie die Schweiz im Vergleich zur Welt steht.|. Una quota non dice nulla sul numero di attacchi, solo come la Svizzera si colloca rispetto al resto del mondo.
Malware on Swiss domains · 7 days|Maliciels sur des domaines suisses · 7 jours|Schadsoftware auf Schweizer Domains · 7 Tage|Malware su domini svizzeri · 7 giorni
. Compromised sites are not named.|. Les sites piratés ne sont pas nommés.|. Gehackte Websites werden nicht genannt.|. I siti compromessi non sono nominati.
Regulation: who must report what|Réglementation : qui doit annoncer quoi|Regulierung: Wer muss was melden|Normativa: chi deve segnalare che cosa
The main Swiss reporting duties after a cyber incident. A short orientation, not legal advice: the official text applies.|Les principales obligations d’annonce en Suisse après un cyberincident. Un simple repère, pas un avis juridique : le texte officiel fait foi.|Die wichtigsten Schweizer Meldepflichten nach einem Cybervorfall. Eine kurze Orientierung, keine Rechtsberatung: Es gilt der offizielle Text.|I principali obblighi svizzeri di notifica dopo un ciberincidente. Un breve orientamento, non una consulenza legale: fa fede il testo ufficiale.
Who|Qui|Wer|Chi
What to report|Quoi annoncer|Was melden|Che cosa segnalare
To whom · deadline|À qui · délai|An wen · Frist|A chi · termine
Official source|Source officielle|Offizielle Quelle|Fonte ufficiale
Operators of critical infrastructure|Exploitants d’infrastructures critiques|Betreiberinnen kritischer Infrastrukturen|Gestori di infrastrutture critiche
Cyberattacks covered by the Information Security Act (in force since 1 April 2025). Fines up to CHF 100,000 since 1 October 2025.|Cyberattaques visées par la loi sur la sécurité de l’information (en vigueur depuis le 1er avril 2025). Amendes jusqu’à 100 000 CHF depuis le 1er octobre 2025.|Cyberangriffe gemäss Informationssicherheitsgesetz (in Kraft seit 1. April 2025). Bussen bis 100 000 CHF seit 1. Oktober 2025.|Ciberattacchi previsti dalla legge sulla sicurezza delle informazioni (in vigore dal 1° aprile 2025). Multe fino a 100 000 CHF dal 1° ottobre 2025.
NCSC / BACS · within 24 hours of discovery, completed within 14 days|OFCS · dans les 24 heures après la découverte, complétée dans les 14 jours|BACS · innert 24 Stunden nach der Entdeckung, ergänzt innert 14 Tagen|UFCS · entro 24 ore dalla scoperta, completata entro 14 giorni
NCSC FAQ →|FAQ de l’OFCS →|FAQ des BACS →|FAQ dell’UFCS →
Anyone processing personal data|Toute personne qui traite des données personnelles|Alle, die Personendaten bearbeiten|Chiunque tratti dati personali
(controllers)|(responsables du traitement)|(Verantwortliche)|(titolari del trattamento)
Data security breaches likely to create a high risk for the people concerned (revised FADP, art. 24).|Violations de la sécurité des données entraînant probablement un risque élevé pour les personnes concernées (nLPD, art. 24).|Verletzungen der Datensicherheit mit voraussichtlich hohem Risiko für die betroffenen Personen (revDSG, Art. 24).|Violazioni della sicurezza dei dati che comportano probabilmente un rischio elevato per le persone interessate (nLPD, art. 24).
FDPIC · as quickly as possible; inform the people concerned when needed for their protection|PFPDT · dans les meilleurs délais ; informer les personnes concernées si leur protection l’exige|EDÖB · so rasch als möglich; betroffene Personen informieren, wenn es zu ihrem Schutz nötig ist|IFPDT · quanto prima; informare le persone interessate se necessario per la loro protezione
FDPIC guidelines →|Guide du PFPDT →|Leitfaden des EDÖB →|Guida dell’IFPDT →
Banks, insurers and other FINMA-supervised firms|Banques, assurances et autres établissements surveillés par la FINMA|Banken, Versicherungen und andere FINMA-Beaufsichtigte|Banche, assicurazioni e altri istituti sorvegliati dalla FINMA
Cyberattacks on critical functions (FINMA Guidance 05/2020 and 03/2024).|Cyberattaques contre des fonctions critiques (communications FINMA 05/2020 et 03/2024).|Cyberangriffe auf kritische Funktionen (FINMA-Aufsichtsmitteilungen 05/2020 und 03/2024).|Ciberattacchi a funzioni critiche (comunicazioni FINMA 05/2020 e 03/2024).
FINMA · first notice within 24 hours, full report within 72 hours, counted on bank working days (serious attacks: 24 hours even outside them)|FINMA · première annonce dans les 24 heures, rapport complet dans les 72 heures, en jours ouvrables bancaires (attaques graves : 24 heures même en dehors)|FINMA · Erstmeldung innert 24 Stunden, vollständige Meldung innert 72 Stunden, gerechnet in Bankwerktagen (schwere Angriffe: 24 Stunden auch ausserhalb)|FINMA · prima notifica entro 24 ore, rapporto completo entro 72 ore, calcolate in giorni lavorativi bancari (attacchi gravi: 24 ore anche al di fuori)
Working days: Grant Thornton →|Jours ouvrables : Grant Thornton →|Werktage: Grant Thornton →|Giorni lavorativi: Grant Thornton →
Everyone else|Tous les autres|Alle anderen|Tutti gli altri
No general duty. Reporting helps to warn others.|Pas d’obligation générale. Annoncer aide à avertir les autres.|Keine allgemeine Pflicht. Eine Meldung hilft, andere zu warnen.|Nessun obbligo generale. Segnalare aiuta ad avvertire gli altri.
NCSC / BACS · voluntary|OFCS · volontaire|BACS · freiwillig|UFCS · volontaria
Report to the NCSC →|Annoncer à l’OFCS →|Dem BACS melden →|Segnalare all’UFCS →
Coming:|À venir :|Demnächst:|In arrivo:
on 25 September 2026 the Federal Council asked for a draft Cybersecurity Act, to be put into consultation by June 2027; the reporting obligation is to move there.|le 25 septembre 2026, le Conseil fédéral a demandé un projet de loi sur la cybersécurité, à mettre en consultation d’ici juin 2027 ; l’obligation d’annoncer doit y être transférée.|Am 25. September 2026 hat der Bundesrat einen Entwurf für ein Cybersicherheitsgesetz verlangt, der bis Juni 2027 in die Vernehmlassung gehen soll; die Meldepflicht soll dorthin überführt werden.|il 25 settembre 2026 il Consiglio federale ha chiesto un progetto di legge sulla cibersicurezza, da porre in consultazione entro giugno 2027; l’obbligo di notifica dovrebbe confluirvi.
Official announcement →|Communiqué officiel →|Offizielle Mitteilung →|Comunicato ufficiale →
Calendar|Calendrier|Kalender|Calendario
1 Sep 2023|1er sept. 2023|1. Sept. 2023|1° set. 2023
17 Oct 2024|17 oct. 2024|17. Okt. 2024|17 ott. 2024
1 Apr 2025|1er avril 2025|1. April 2025|1° apr. 2025
1 Oct 2025|1er oct. 2025|1. Okt. 2025|1° ott. 2025
11 Sep 2026|11 sept. 2026|11. Sept. 2026|11 set. 2026
June 2027|Juin 2027|Juni 2027|Giugno 2027
11 Dec 2027|11 déc. 2027|11. Dez. 2027|11 dic. 2027
· revised data protection act (FADP) and ordinance (DPO) in force|· nouvelle loi (LPD) et ordonnance (OPDo) sur la protection des données en vigueur|· revidiertes Datenschutzgesetz (DSG) und Verordnung (DSV) in Kraft|· nuova legge (LPD) e ordinanza (OPDa) sulla protezione dei dati in vigore
· EU deadline to transpose NIS2 into national law|· délai de l’UE pour transposer NIS2 en droit national|· EU-Frist zur Umsetzung von NIS2 in nationales Recht|· termine UE per recepire la NIS2 nel diritto nazionale
· Swiss reporting duty for critical infrastructure in force|· obligation suisse d’annoncer pour les infrastructures critiques en vigueur|· Schweizer Meldepflicht für kritische Infrastrukturen in Kraft|· obbligo svizzero di notifica per le infrastrutture critiche in vigore
· fines apply for not reporting|· amendes en cas de non-annonce|· Bussen bei unterlassener Meldung|· multe in caso di mancata notifica
· EU Cyber Resilience Act: manufacturers must report|· règlement européen sur la cyberrésilience : les fabricants doivent notifier|· EU Cyber Resilience Act: Hersteller müssen melden|· regolamento UE sulla ciberresilienza: i fabbricanti devono notificare
· draft Swiss Cybersecurity Act due for consultation|· projet de loi suisse sur la cybersécurité attendu en consultation|· Entwurf des Schweizer Cybersicherheitsgesetzes in der Vernehmlassung erwartet|· progetto di legge svizzera sulla cibersicurezza atteso in consultazione
· main obligations of the Cyber Resilience Act apply|· principales obligations du règlement sur la cyberrésilience applicables|· Hauptpflichten des Cyber Resilience Act gelten|· si applicano i principali obblighi del regolamento sulla ciberresilienza
EU rules that can reach Swiss firms|Règles de l’UE qui peuvent toucher des entreprises suisses|EU-Regeln, die Schweizer Firmen betreffen können|Norme UE che possono riguardare aziende svizzere
Not Swiss law. It can concern a Swiss firm that provides covered services in the EU, and EU customers may ask their suppliers to meet it.|Ce n’est pas du droit suisse. Elle peut concerner une entreprise suisse qui fournit des services visés dans l’UE, et des clients européens peuvent l’exiger de leurs fournisseurs.|Kein Schweizer Recht. Sie kann eine Schweizer Firma betreffen, die in der EU erfasste Dienste erbringt, und EU-Kunden können die Einhaltung von Lieferanten verlangen.|Non è diritto svizzero. Può riguardare un’azienda svizzera che fornisce nell’UE servizi coperti, e i clienti europei possono esigerne il rispetto dai fornitori.
European Commission →|Commission européenne →|Europäische Kommission →|Commissione europea →
Manufacturers of digital products sold in the EU must report actively exploited vulnerabilities and severe incidents.|Les fabricants de produits numériques vendus dans l’UE doivent notifier les failles activement exploitées et les incidents graves.|Hersteller digitaler Produkte, die in der EU verkauft werden, müssen aktiv ausgenutzte Schwachstellen und schwere Vorfälle melden.|I fabbricanti di prodotti digitali venduti nell’UE devono notificare le vulnerabilità attivamente sfruttate e gli incidenti gravi.
A breach notice to the FDPIC contains|Une annonce au PFPDT contient|Eine Meldung an den EDÖB enthält|Una notifica all’IFPDT contiene
Type of breach, time and duration, data and people concerned, consequences and risks, measures taken, contact person (DPO, art. 15). Missing details can follow. Keep a record of the breach for at least two years.|Nature de la violation, moment et durée, données et personnes concernées, conséquences et risques, mesures prises, personne de contact (OPDo, art. 15). Les détails manquants peuvent suivre. Documentez la violation et gardez ce dossier au moins deux ans.|Art der Verletzung, Zeitpunkt und Dauer, betroffene Daten und Personen, Folgen und Risiken, getroffene Massnahmen, Ansprechperson (DSV, Art. 15). Fehlende Angaben können nachgereicht werden. Dokumentation mindestens zwei Jahre aufbewahren.|Tipo di violazione, momento e durata, dati e persone interessate, conseguenze e rischi, misure adottate, persona di contatto (OPDa, art. 15). I dettagli mancanti possono seguire. Conservare la documentazione per almeno due anni.
Official contacts:|Contacts officiels :|Offizielle Kontakte:|Contatti ufficiali:
NCSC / BACS|OFCS|BACS|UFCS
Attacks reported to the NCSC under the legal duty · per month|Attaques annoncées à l’OFCS selon l’obligation légale · par mois|Dem BACS gemeldete Angriffe gemäss Meldepflicht · pro Monat|Attacchi segnalati all’UFCS per obbligo di legge · al mese
Official figures of the National Cyber Security Centre (NCSC / BACS): every cyberattack that operators of critical infrastructure had to report. Many of them never reach the press.|Chiffres officiels de l’Office fédéral de la cybersécurité (OFCS) : chaque cyberattaque que les exploitants d’infrastructures critiques ont dû annoncer. Beaucoup n’arrivent jamais dans la presse.|Offizielle Zahlen des Bundesamts für Cybersicherheit (BACS): alle Cyberangriffe, die Betreiberinnen kritischer Infrastrukturen melden mussten. Viele davon erscheinen nie in der Presse.|Cifre ufficiali dell’Ufficio federale della cibersicurezza (UFCS): ogni ciberattacco che i gestori di infrastrutture critiche hanno dovuto segnalare. Molti non arrivano mai alla stampa.
Official statistics →|Statistiques officielles →|Offizielle Statistik →|Statistiche ufficiali →
Critical infrastructure · latest incidents, 30 days|Infrastructures critiques · derniers incidents, 30 jours|Kritische Infrastrukturen · neueste Vorfälle, 30 Tage|Infrastrutture critiche · ultimi incidenti, 30 giorni
Energy, water, transport and telecom stories recognised from their title and summary.|Affaires liées à l’énergie, à l’eau, aux transports et aux télécoms, reconnues d’après leur titre et leur résumé.|Meldungen zu Energie, Wasser, Verkehr und Telekom, erkannt anhand von Titel und Zusammenfassung.|Notizie su energia, acqua, trasporti e telecomunicazioni, riconosciute da titolo e riassunto.
All of them →|Toutes →|Alle →|Tutte →
Who to contact|Qui contacter|An wen wenden|A chi rivolgersi
· report a cyber incident|· annoncer un cyberincident|· einen Cybervorfall melden|· segnalare un ciberincidente
· forward a phishing message or page|· transmettre un message ou une page d’hameçonnage|· eine Phishing-Nachricht oder -Seite weiterleiten|· inoltrare un messaggio o una pagina di phishing
· current scams, run by the Zurich cantonal police|· arnaques actuelles, par la police cantonale zurichoise|· aktuelle Betrugsmaschen, betrieben von der Kantonspolizei Zürich|· truffe attuali, a cura della polizia cantonale di Zurigo
FDPIC / PFPDT|PFPDT|EDÖB|IFPDT
· report a data protection breach|· annoncer une violation de la protection des données|· eine Datenschutzverletzung melden|· notificare una violazione della protezione dei dati
Swiss Crime Prevention|Prévention suisse de la criminalité|Schweizerische Kriminalprävention|Prevenzione Svizzera della Criminalità
· prevention advice for everyone|· conseils de prévention pour tous|· Präventionstipps für alle|· consigli di prevenzione per tutti
To file a criminal complaint, contact your cantonal police.|Pour déposer plainte, adressez-vous à votre police cantonale.|Für eine Strafanzeige wenden Sie sich an Ihre Kantonspolizei.|Per sporgere denuncia, rivolgetevi alla vostra polizia cantonale.
Get the weekly brief by e-mail|Recevoir le résumé hebdomadaire par e-mail|Den Wochenbericht per E-Mail erhalten|Ricevere il riassunto settimanale via e-mail
Free, one e-mail per week, unsubscribe in one click. One e-mail per week with the attacks, ransomware claims, phishing and official warnings that concern Switzerland.|Gratuit, un e-mail par semaine, désinscription en un clic. Les attaques, revendications de rançongiciels, hameçonnages et alertes officielles qui concernent la Suisse. Le résumé est en anglais.|Kostenlos, eine E-Mail pro Woche, Abmeldung mit einem Klick. Angriffe, Ransomware-Behauptungen, Phishing und amtliche Warnungen zur Schweiz. Der Bericht ist auf Englisch.|Gratuito, un’e-mail a settimana, disiscrizione con un clic. Attacchi, rivendicazioni ransomware, phishing e avvisi ufficiali che riguardano la Svizzera. Il riassunto è in inglese.
· weekly · attacks, ransomware, phishing and warnings in Switzerland|· chaque semaine · attaques, rançongiciels, hameçonnage et alertes en Suisse|· wöchentlich · Angriffe, Ransomware, Phishing und Warnungen in der Schweiz|· ogni settimana · attacchi, ransomware, phishing e avvisi in Svizzera
you@company.com|vous@entreprise.ch|sie@firma.ch|voi@azienda.ch
E-mail address|Adresse e-mail|E-Mail-Adresse|Indirizzo e-mail
Almost done: check your inbox and confirm each subscription.|Presque fini : ouvrez votre boîte e-mail et confirmez chaque abonnement.|Fast fertig: Öffnen Sie Ihr Postfach und bestätigen Sie jedes Abonnement.|Quasi fatto: aprite la vostra casella e confermate ogni abbonamento.
Choose at least one newsletter.|Choisissez au moins une lettre.|Wählen Sie mindestens einen Newsletter.|Scegliete almeno una newsletter.
Sent with Buttondown · see our|Envoyé avec Buttondown · voir notre|Versand mit Buttondown · siehe unsere|Inviato con Buttondown · si veda la nostra
privacy notice|politique de confidentialité|Datenschutzerklärung|informativa sulla privacy
Only what concerns you:|Seulement ce qui vous concerne :|Nur was Sie betrifft:|Solo ciò che vi riguarda:
choose your canton, sector, technologies and types of threat, and follow them by RSS, without an e-mail address.|choisissez votre canton, votre secteur, vos technologies et les types de menaces, et suivez-les par RSS, sans adresse e-mail.|Wählen Sie Kanton, Branche, Technologien und Bedrohungsarten und folgen Sie ihnen per RSS, ohne E-Mail-Adresse.|scegliete cantone, settore, tecnologie e tipi di minaccia e seguiteli via RSS, senza indirizzo e-mail.
Set up my Swiss alerts →|Configurer mes alertes suisses →|Meine Schweizer Meldungen einrichten →|Impostare i miei avvisi svizzeri →
About our data|À propos de nos données|Über unsere Daten|Informazioni sui nostri dati
Where it comes from.|D’où elles viennent.|Woher sie stammen.|Da dove provengono.
Public sources only: official bodies (NCSC / BACS, cantonal police, CISA, NIST NVD), security organisations (Ransomware.live, abuse.ch, Cloudflare Radar, Shodan) and the press. Every item links to its original source.|Uniquement des sources publiques : organismes officiels (OFCS, polices cantonales, CISA, NIST NVD), organisations de sécurité (Ransomware.live, abuse.ch, Cloudflare Radar, Shodan) et presse. Chaque élément renvoie à sa source d’origine.|Nur öffentliche Quellen: Behörden (BACS, Kantonspolizeien, CISA, NIST NVD), Sicherheitsorganisationen (Ransomware.live, abuse.ch, Cloudflare Radar, Shodan) und die Presse. Jeder Eintrag verweist auf die Originalquelle.|Solo fonti pubbliche: enti ufficiali (UFCS, polizie cantonali, CISA, NIST NVD), organizzazioni di sicurezza (Ransomware.live, abuse.ch, Cloudflare Radar, Shodan) e stampa. Ogni voce rimanda alla fonte originale.
What can be wrong.|Ce qui peut être faux.|Was falsch sein kann.|Che cosa può essere sbagliato.
Collection and sorting are automatic. An item can be missing, late, counted twice or placed in the wrong category or country. Totals can also differ between our sites: they do not all refresh at the same minute, and two views may cover a different period or scope.|La collecte et le tri sont automatiques. Un élément peut manquer, arriver en retard, être compté deux fois ou être mal classé. Les totaux peuvent aussi différer entre nos sites : ils ne se mettent pas à jour à la même minute, et deux vues peuvent couvrir une période ou un périmètre différents.|Erfassung und Sortierung laufen automatisch. Ein Eintrag kann fehlen, zu spät kommen, doppelt gezählt oder falsch eingeordnet sein. Auch zwischen unseren Websites können Totale abweichen: Sie werden nicht zur selben Minute aktualisiert, und zwei Ansichten können verschiedene Zeiträume oder Bereiche zeigen.|La raccolta e l’ordinamento sono automatici. Una voce può mancare, arrivare in ritardo, essere contata due volte o classificata male. Anche i totali possono differire tra i nostri siti: non si aggiornano allo stesso minuto e due viste possono coprire periodi o ambiti diversi.
What we do about it.|Ce que nous faisons.|Was wir tun.|Che cosa facciamo.
We check the data every day and correct confirmed errors as quickly as we can. Seen something wrong?|Nous vérifions les données chaque jour et corrigeons les erreurs confirmées le plus vite possible. Vous voyez une erreur ?|Wir prüfen die Daten täglich und korrigieren bestätigte Fehler so rasch wie möglich. Etwas entdeckt?|Verifichiamo i dati ogni giorno e correggiamo gli errori confermati il prima possibile. Avete visto un errore?
Tell us|Dites-le-nous|Sagen Sie es uns|Ditecelo
. How we count:|. Comment nous comptons :|. Wie wir zählen:|. Come contiamo:
methodology|méthodologie|Methodik|metodologia
Map by canton|Carte par canton|Karte nach Kanton|Mappa per cantone
Vulnerabilities|Failles|Schwachstellen|Vulnerabilità
Tools and data|Outils et données|Werkzeuge und Daten|Strumenti e dati
Read|Lire|Lesen|Leggere
This week|Cette semaine|Diese Woche|Questa settimana
Weekly briefs|Résumés hebdomadaires|Wochenberichte|Riassunti settimanali
About|À propos|Über uns|Chi siamo
Methodology|Méthodologie|Methodik|Metodologia
Changelog|Journal des versions|Änderungsprotokoll|Registro delle modifiche
Report an error|Signaler une erreur|Fehler melden|Segnala un errore
Partners & Supporters|Partenaires et soutiens|Partner und Unterstützer|Partner e sostenitori
Our sites:|Nos sites :|Unsere Websites:|I nostri siti:
🍕 Support us · helps cover hosting costs|🍕 Nous soutenir · aide à payer l’hébergement|🍕 Unterstützen Sie uns · hilft bei den Hostingkosten|🍕 Sosteneteci · aiuta a coprire i costi di hosting
𝕏 Follow|𝕏 Suivre|𝕏 Folgen|𝕏 Segui
in Follow|in Suivre|in Folgen|in Segui
Follow The Threat Watch on X|Suivre The Threat Watch sur X|The Threat Watch auf X folgen|Seguire The Threat Watch su X
The Threat Watch on LinkedIn|The Threat Watch sur LinkedIn|The Threat Watch auf LinkedIn|The Threat Watch su LinkedIn
The Threat Watch on Mastodon|The Threat Watch sur Mastodon|The Threat Watch auf Mastodon|The Threat Watch su Mastodon
The Threat Watch on Bluesky|The Threat Watch sur Bluesky|The Threat Watch auf Bluesky|The Threat Watch su Bluesky
Privacy & disclaimer|Confidentialité et avertissement|Datenschutz und Haftung|Privacy e avvertenze
Terms of use|Conditions d’utilisation|Nutzungsbedingungen|Condizioni d’uso
· Headlines © their publishers · No cookies, anonymous visit count|· Titres © leurs éditeurs · Sans cookies, comptage anonyme des visites|· Schlagzeilen © ihre Verlage · Keine Cookies, anonyme Besucherzählung|· Titoli © i rispettivi editori · Nessun cookie, conteggio anonimo delle visite
Content is collected automatically from public sources and depends on their accuracy and availability; always check the original source before acting. This product uses the NVD API but is not endorsed or certified by the NVD.|Le contenu est collecté automatiquement à partir de sources publiques et dépend de leur exactitude et de leur disponibilité ; vérifiez toujours la source d’origine avant d’agir. Ce produit utilise l’API de la NVD mais n’est ni approuvé ni certifié par la NVD.|Die Inhalte werden automatisch aus öffentlichen Quellen gesammelt und hängen von deren Richtigkeit und Verfügbarkeit ab; prüfen Sie vor dem Handeln immer die Originalquelle. Dieses Produkt nutzt die NVD-API, ist aber von der NVD weder unterstützt noch zertifiziert.|I contenuti sono raccolti automaticamente da fonti pubbliche e dipendono dalla loro esattezza e disponibilità; verificate sempre la fonte originale prima di agire. Questo prodotto usa l’API della NVD ma non è approvato né certificato dalla NVD.
Search Swiss news, cantons, CVEs, ransomware groups, phishing…|Chercher actualités, cantons, CVE, groupes de rançongiciels, hameçonnage…|Nachrichten, Kantone, CVE, Ransomware-Gruppen, Phishing suchen…|Cercare notizie, cantoni, CVE, gruppi ransomware, phishing…
↑ ↓ to move · Enter to open · Esc to close|↑ ↓ pour se déplacer · Entrée pour ouvrir · Esc pour fermer|↑ ↓ bewegen · Enter öffnen · Esc schliessen|↑ ↓ per spostarsi · Invio per aprire · Esc per chiudere
Close|Fermer|Schliessen|Chiudi
Back to top|Haut de page|Nach oben|Torna su
Language|Langue|Sprache|Lingua
Incident|Incident|Vorfall|Incidente
Claimed|Revendiqué|Behauptet|Rivendicato
not confirmed|non confirmé|nicht bestätigt|non confermato
Law enforcement|Police et justice|Strafverfolgung|Forze dell’ordine
Advisory|Avis|Hinweis|Avviso
Threat intel|Analyse de menace|Bedrohungsanalyse|Analisi delle minacce
Policy|Politique|Politik|Politica
Other|Autre|Andere|Altro
official|officiel|amtlich|ufficiale
Confirmed|Confirmé|Bestätigt|Confermato
Reported|Rapporté|Gemeldet|Riportato
Suspected|Présumé|Vermutet|Sospetto
No data|Pas de données|Keine Daten|Nessun dato
yesterday|hier|gestern|ieri
Cyber incidents|Cyberincidents|Cybervorfälle|Ciberincidenti
Ransomware claims|Revendications|Ransomware-Behauptungen|Rivendicazioni ransomware
Phishing domains|Domaines d’hameçonnage|Phishing-Domains|Domini di phishing
active|actifs|aktiv|attivi
Share of web attacks|Part des attaques web|Anteil an Webangriffen|Quota di attacchi web
NCSC/BACS, police, authorities|OFCS, police, autorités|BACS, Polizei, Behörden|UFCS, polizia, autorità
Show what is counted|Voir ce qui est compté|Zeigen, was gezählt wird|Mostra che cosa è contato
Nothing counted in this period.|Rien de compté sur cette période.|In diesem Zeitraum nichts gezählt.|Nulla contato in questo periodo.
Register of attacks →|Registre des attaques →|Angriffsregister →|Registro degli attacchi →
Ransomware section →|Section rançongiciels →|Abschnitt Ransomware →|Sezione ransomware →
All Swiss stories →|Toutes les affaires suisses →|Alle Schweizer Meldungen →|Tutte le notizie svizzere →
Phishing section →|Section hameçonnage →|Abschnitt Phishing →|Sezione phishing →
Web attacks section →|Section attaques web →|Abschnitt Webangriffe →|Sezione attacchi web →
sector not stated|secteur non précisé|Branche nicht angegeben|settore non indicato
Claims by the gangs, not confirmed. Victims are never named here.|Revendications des groupes, non confirmées. Les victimes ne sont jamais nommées ici.|Behauptungen der Gruppen, nicht bestätigt. Opfer werden hier nie genannt.|Rivendicazioni dei gruppi, non confermate. Le vittime non sono mai nominate qui.
Do not visit these addresses.|Ne visitez pas ces adresses.|Besuchen Sie diese Adressen nicht.|Non visitate questi indirizzi.
Share of the world’s web attacks aimed at Switzerland, day by day (Cloudflare Radar).|Part des attaques web mondiales visant la Suisse, jour par jour (Cloudflare Radar).|Anteil der weltweiten Webangriffe auf die Schweiz, Tag für Tag (Cloudflare Radar).|Quota degli attacchi web mondiali diretti alla Svizzera, giorno per giorno (Cloudflare Radar).
first seen|vu la première fois|zuerst gesehen|visto la prima volta
unusual|inhabituel|ungewöhnlich|insolito
no story|aucune affaire|keine Meldung|nessuna notizia
Cyber news by Swiss canton|Actualités cyber par canton suisse|Cybernachrichten nach Schweizer Kanton|Notizie cyber per cantone svizzero
fewer → more stories|moins → plus d’affaires|weniger → mehr Meldungen|meno → più notizie
organisation attacked|organisation attaquée|angegriffene Organisation|organizzazione attaccata
click a canton to see its news|cliquez sur un canton pour voir ses actualités|Kanton anklicken, um Nachrichten zu sehen|clic su un cantone per vederne le notizie
map © swisstopo|carte © swisstopo|Karte © swisstopo|mappa © swisstopo
Canton|Canton|Kanton|Cantone
Explore threats by canton|Explorer les menaces par canton|Bedrohungen nach Kanton|Esplorare le minacce per cantone
One page per canton: figures, charts, where to report, and each reported attack with its updates and sources.|Une page par canton : chiffres, graphiques, où signaler, et chaque attaque signalée avec ses mises à jour et ses sources. Page en anglais.|Eine Seite pro Kanton: Zahlen, Diagramme, Meldestellen und jeder gemeldete Angriff mit Aktualisierungen und Quellen. Seite auf Englisch.|Una pagina per cantone: cifre, grafici, dove segnalare e ogni attacco segnalato con aggiornamenti e fonti. Pagina in inglese.
Choose a canton…|Choisir un canton…|Kanton wählen…|Scegliere un cantone…
Stories|Affaires|Meldungen|Notizie
AI stories|Affaires IA|KI-Meldungen|Notizie IA
Locations named|Lieux cités|Genannte Orte|Luoghi citati
Group|Groupe|Gruppe|Gruppo
Sector|Secteur|Branche|Settore
Claims|Revendications|Behauptungen|Rivendicazioni
Day|Jour|Tag|Giorno
Share of world web attacks|Part des attaques web mondiales|Anteil an den weltweiten Webangriffen|Quota degli attacchi web mondiali
World rank|Rang mondial|Weltrang|Posizione mondiale
Mitigated web attacks aimed at Switzerland, as a share of the world total (Cloudflare Radar).|Attaques web bloquées visant la Suisse, en part du total mondial (Cloudflare Radar).|Abgewehrte Webangriffe auf die Schweiz, als Anteil am weltweiten Total (Cloudflare Radar).|Attacchi web bloccati diretti alla Svizzera, come quota del totale mondiale (Cloudflare Radar).
Last 30 d|30 derniers j|Letzte 30 T|Ultimi 30 g
30 d before|30 j avant|30 T davor|30 g prima
Change|Variation|Veränderung|Variazione
Last publication|Dernière publication|Letzte Meldung|Ultima pubblicazione
Title|Titre|Titel|Titolo
Police|Police|Polizei|Polizia
nothing in the data we hold|rien dans nos données|nichts in unseren Daten|nulla nei nostri dati
search ↗|chercher ↗|suchen ↗|cerca ↗
Hospitals & health|Hôpitaux et santé|Spitäler und Gesundheit|Ospedali e salute
Banks & insurance|Banques et assurances|Banken und Versicherungen|Banche e assicurazioni
Communes & administration|Communes et administration|Gemeinden und Verwaltung|Comuni e amministrazione
Critical infrastructure|Infrastructures critiques|Kritische Infrastrukturen|Infrastrutture critiche
Schools & research|Écoles et recherche|Schulen und Forschung|Scuole e ricerca
IT providers|Prestataires informatiques|IT-Dienstleister|Fornitori IT
Companies|Entreprises|Firmen|Aziende
All sectors|Tous les secteurs|Alle Branchen|Tutti i settori
Show fewer|Afficher moins|Weniger anzeigen|Mostra meno
Remove canton filter|Retirer le filtre du canton|Kantonsfilter entfernen|Rimuovi il filtro del cantone
Nothing in the last 90 days for this filter.|Rien sur les 90 derniers jours pour ce filtre.|Nichts in den letzten 90 Tagen für diesen Filter.|Nulla negli ultimi 90 giorni per questo filtro.
No story on critical infrastructure in the last 30 days.|Aucune affaire sur les infrastructures critiques ces 30 derniers jours.|Keine Meldung zu kritischen Infrastrukturen in den letzten 30 Tagen.|Nessuna notizia sulle infrastrutture critiche negli ultimi 30 giorni.
No Swiss cyberattack reported in the last 14 days.|Aucune cyberattaque suisse signalée ces 14 derniers jours.|Kein Schweizer Cyberangriff in den letzten 14 Tagen gemeldet.|Nessun attacco informatico svizzero segnalato negli ultimi 14 giorni.
Earlier|Plus tôt|Früher|Prima
not counted in the last 14 days|non compté dans les 14 derniers jours|nicht in den letzten 14 Tagen gezählt|non contato negli ultimi 14 giorni
No AI-driven attack reported in Switzerland in the last 14 days.|Aucune attaque avec IA signalée en Suisse ces 14 derniers jours.|Kein KI-gestützter Angriff in der Schweiz in den letzten 14 Tagen gemeldet.|Nessun attacco con IA segnalato in Svizzera negli ultimi 14 giorni.
No AI-related Swiss story in the last 90 days.|Aucune affaire suisse liée à l’IA ces 90 derniers jours.|Keine Schweizer KI-Meldung in den letzten 90 Tagen.|Nessuna notizia svizzera legata all’IA negli ultimi 90 giorni.
AI Threat Watch data unavailable right now.|Données d’AI Threat Watch indisponibles pour le moment.|Daten von AI Threat Watch im Moment nicht verfügbar.|Dati di AI Threat Watch al momento non disponibili.
Temporarily unavailable.|Temporairement indisponible.|Vorübergehend nicht verfügbar.|Temporaneamente non disponibile.
Temporarily unavailable, retrying at the next update (every 30 minutes).|Temporairement indisponible, nouvel essai à la prochaine mise à jour (toutes les 30 minutes).|Vorübergehend nicht verfügbar, neuer Versuch bei der nächsten Aktualisierung (alle 30 Minuten).|Temporaneamente non disponibile, nuovo tentativo al prossimo aggiornamento (ogni 30 minuti).
Data temporarily unavailable, retrying at the next update (every 30 minutes).|Données temporairement indisponibles, nouvel essai à la prochaine mise à jour (toutes les 30 minutes).|Daten vorübergehend nicht verfügbar, neuer Versuch bei der nächsten Aktualisierung (alle 30 Minuten).|Dati temporaneamente non disponibili, nuovo tentativo al prossimo aggiornamento (ogni 30 minuti).
vs previous 30 days|par rapport aux 30 jours précédents|gegenüber den 30 Tagen davor|rispetto ai 30 giorni precedenti
this year|cette année|dieses Jahr|quest’anno
Most active group|Groupe le plus actif|Aktivste Gruppe|Gruppo più attivo
Group profile →|Profil du groupe →|Gruppenprofil →|Profilo del gruppo →
No group claimed a Swiss victim in the last 90 days.|Aucun groupe n’a revendiqué de victime suisse ces 90 derniers jours.|Keine Gruppe hat in den letzten 90 Tagen ein Schweizer Opfer genannt.|Nessun gruppo ha rivendicato una vittima svizzera negli ultimi 90 giorni.
listed|listé|gelistet|in elenco
new certificate|nouveau certificat|neues Zertifikat|nuovo certificato
Domain (defanged)|Domaine (rendu inactif)|Domain (entschärft)|Dominio (reso inattivo)
Imitates|Imite|Ahmt nach|Imita
Source|Source|Quelle|Fonte
Seen|Vu|Gesehen|Visto
No new domain imitating a Swiss brand right now.|Aucun nouveau domaine imitant une marque suisse pour le moment.|Derzeit keine neue Domain, die eine Schweizer Marke nachahmt.|Nessun nuovo dominio che imita un marchio svizzero al momento.
active phishing domains imitating Swiss brands|domaines d’hameçonnage actifs imitant des marques suisses|aktive Phishing-Domains, die Schweizer Marken nachahmen|domini di phishing attivi che imitano marchi svizzeri
Product / service|Produit / service|Produkt / Dienst|Prodotto / servizio
Swiss hosts|Serveurs suisses|Schweizer Systeme|Sistemi svizzeri
vs 1 week ago|sur 1 semaine|gegenüber Vorwoche|rispetto a 1 settimana fa
Trend|Tendance|Trend|Tendenza
building history|historique en cours|Verlauf wird aufgebaut|storico in corso
ransomware|rançongiciel|Ransomware|ransomware
No warning from Swiss authorities in the last 90 days.|Aucune alerte des autorités suisses ces 90 derniers jours.|Keine Warnung der Schweizer Behörden in den letzten 90 Tagen.|Nessun avviso delle autorità svizzere negli ultimi 90 giorni.
of the world’s mitigated web attacks|des attaques web bloquées dans le monde|der weltweit abgewehrten Webangriffe|degli attacchi web bloccati nel mondo
malware indicators on Swiss domains|indicateurs de maliciels sur des domaines suisses|Hinweise auf Schadsoftware auf Schweizer Domains|indicatori di malware su domini svizzeri
INCIDENT|INCIDENT|VORFALL|INCIDENTE
AUTHORITY|AUTORITÉ|BEHÖRDE|AUTORITÀ
RANSOMWARE|RANÇONGICIEL|RANSOMWARE|RANSOMWARE
EXPLOITED|EXPLOITÉE|AUSGENUTZT|SFRUTTATA
AI ATTACK|ATTAQUE IA|KI-ANGRIFF|ATTACCO IA
PHISHING|HAMEÇONNAGE|PHISHING|PHISHING
show its news|voir ses actualités|Nachrichten anzeigen|mostra le notizie
Exploited vulnerability|Faille exploitée|Ausgenutzte Schwachstelle|Vulnerabilità sfruttata
Ransomware group|Groupe de rançongiciel|Ransomware-Gruppe|Gruppo ransomware
No result.|Aucun résultat.|Kein Treffer.|Nessun risultato.
Swiss incidents reported in the last 24 h|Incidents suisses signalés ces dernières 24 h|Gemeldete Schweizer Vorfälle der letzten 24 h|Incidenti svizzeri segnalati nelle ultime 24 h
Main Swiss incidents|Principaux incidents suisses|Wichtigste Schweizer Vorfälle|Principali incidenti svizzeri
last 24 h|dernières 24 h|letzte 24 h|ultime 24 h
Latest Swiss incident|Dernier incident suisse|Neuester Schweizer Vorfall|Ultimo incidente svizzero
Latest official warning|Dernière alerte officielle|Neueste amtliche Warnung|Ultimo avviso ufficiale
last 7 days|7 derniers jours|letzte 7 Tage|ultimi 7 giorni
Latest phishing domain|Dernier domaine d’hameçonnage|Neueste Phishing-Domain|Ultimo dominio di phishing
Latest AI-related story|Dernière affaire liée à l’IA|Neueste KI-Meldung|Ultima notizia legata all’IA
Right now in Switzerland|En ce moment en Suisse|Gerade jetzt in der Schweiz|In questo momento in Svizzera
Organisation|Organisation|Organisation|Organizzazione
Accounts|Comptes|Konten|Account
Data exposed|Données exposées|Betroffene Daten|Dati esposti
Breach date|Date de la fuite|Datum des Lecks|Data della fuga
sensitive|sensible|sensibel|sensibile
Marked sensitive by Have I Been Pwned: its public search does not show who is affected|Marqué sensible par Have I Been Pwned : sa recherche publique ne montre pas qui est touché|Von Have I Been Pwned als sensibel markiert: Die öffentliche Suche zeigt nicht, wer betroffen ist|Contrassegnato come sensibile da Have I Been Pwned: la ricerca pubblica non mostra chi è colpito
Check on VirusTotal|Vérifier sur VirusTotal|Auf VirusTotal prüfen|Verificare su VirusTotal
Stealer servers on .ch sites|Serveurs de voleurs sur des sites .ch|Stealer-Server auf .ch-Websites|Server stealer su siti .ch
hacked Swiss websites, not named|sites suisses piratés, non nommés|gehackte Schweizer Websites, nicht genannt|siti svizzeri violati, non nominati
Stealer command servers|Serveurs de commande des voleurs|Steuerungsserver von Stealern|Server di comando degli stealer
worldwide|dans le monde|weltweit|nel mondo
New stealer samples|Nouveaux échantillons|Neue Stealer-Muster|Nuovi campioni di stealer
Most active family|Famille la plus active|Aktivste Familie|Famiglia più attiva
No Swiss infostealer story in the last 90 days.|Aucune affaire suisse de voleur de données ces 90 derniers jours.|Keine Schweizer Infostealer-Meldung in den letzten 90 Tagen.|Nessuna notizia svizzera sugli infostealer negli ultimi 90 giorni.
No known group uses this file name. Try ID Ransomware.|Aucun groupe connu n’utilise ce nom de fichier. Essayez ID Ransomware.|Keine bekannte Gruppe verwendet diesen Dateinamen. Versuchen Sie ID Ransomware.|Nessun gruppo noto usa questo nome di file. Provate ID Ransomware.
Timeline of this attack →|Chronologie de cette attaque →|Verlauf dieses Angriffs →|Cronologia di questo attacco →
Protect yourself · CyberLabX guides|Se protéger · guides CyberLabX (en anglais)|Schützen Sie sich · CyberLabX-Anleitungen (Englisch)|Proteggersi · guide CyberLabX (in inglese)
vs the month before.|par rapport au mois précédent.|gegenüber dem Vormonat.|rispetto al mese precedente.
Data late|Données en retard|Daten verspätet|Dati in ritardo
Basel|Bâle|Basel|Basilea
Malware|Maliciels|Schadsoftware|Malware
Happy New Year!|Bonne année !|Gutes neues Jahr!|Buon anno!
🎄 Lights off|🎄 Éteindre|🎄 Lichter aus|🎄 Spegni
Bern|Berne|Bern|Berna
Aargau|Argovie|Aargau|Argovia
Appenzell I.|Appenzell Rh.-Int.|Appenzell I.|Appenzello Int.
Appenzell A.|Appenzell Rh.-Ext.|Appenzell A.|Appenzello Est.
Basel-Land|Bâle-Campagne|Basel-Land|Basilea Campagna
Basel-Stadt|Bâle-Ville|Basel-Stadt|Basilea Città
Fribourg|Fribourg|Freiburg|Friburgo
Geneva|Genève|Genf|Ginevra
Glarus|Glaris|Glarus|Glarona
Graubünden|Grisons|Graubünden|Grigioni
Jura|Jura|Jura|Giura
Lucerne|Lucerne|Luzern|Lucerna
Neuchâtel|Neuchâtel|Neuenburg|Neuchâtel
Nidwalden|Nidwald|Nidwalden|Nidvaldo
Obwalden|Obwald|Obwalden|Obvaldo
St. Gallen|Saint-Gall|St. Gallen|San Gallo
Schaffhausen|Schaffhouse|Schaffhausen|Sciaffusa
Solothurn|Soleure|Solothurn|Soletta
Schwyz|Schwytz|Schwyz|Svitto
Thurgau|Thurgovie|Thurgau|Turgovia
Ticino|Tessin|Tessin|Ticino
Vaud|Vaud|Waadt|Vaud
Valais|Valais|Wallis|Vallese
Zug|Zoug|Zug|Zugo
Zurich|Zurich|Zürich|Zurigo
Financial Services|Services financiers|Finanzdienstleistungen|Servizi finanziari
Energy & Utilities|Énergie et services publics|Energie und Versorgung|Energia e servizi pubblici
Transportation|Transports|Verkehr|Trasporti
Retail & E-Commerce|Commerce et vente en ligne|Handel und E-Commerce|Commercio ed e-commerce
Manufacturing|Industrie|Industrie|Industria
Healthcare|Santé|Gesundheit|Sanità
Technology|Technologie|Technologie|Tecnologia
Agriculture and Food Production|Agriculture et alimentation|Landwirtschaft und Lebensmittel|Agricoltura e alimentari
Education|Éducation|Bildung|Istruzione
Professional Services|Services aux entreprises|Unternehmensdienstleistungen|Servizi professionali
Government & Defense|Administration et défense|Verwaltung und Verteidigung|Amministrazione e difesa
Hospitality|Hôtellerie et restauration|Gastgewerbe|Ospitalità
Construction|Construction|Bau|Edilizia
Email addresses|Adresses e-mail|E-Mail-Adressen|Indirizzi e-mail
Email messages|E-mails|E-Mails|Messaggi e-mail
Employers|Employeurs|Arbeitgeber|Datori di lavoro
Geographic locations|Lieux|Standorte|Luoghi
Job titles|Fonctions|Berufsbezeichnungen|Qualifiche professionali
Names|Noms|Namen|Nomi
Phone numbers|Numéros de téléphone|Telefonnummern|Numeri di telefono
Physical addresses|Adresses postales|Postadressen|Indirizzi postali
Salutations|Civilités|Anreden|Titoli di cortesia
Support tickets|Demandes d’assistance|Supportanfragen|Richieste di assistenza
IP addresses|Adresses IP|IP-Adressen|Indirizzi IP
Passwords|Mots de passe|Passwörter|Password
Dates of birth|Dates de naissance|Geburtsdaten|Date di nascita
Hacking|Piratage|Hacking|Hacking
Data Leak|Fuite de données|Datenleck|Fuga di dati
Credential Theft|Vol d’identifiants|Diebstahl von Zugangsdaten|Furto di credenziali
Unknown|Inconnu|Unbekannt|Sconosciuto`;
/* phrases avec un nombre ou un nom : [modèle anglais, français, allemand, italien] */
const RULES = [
  [/^(\d+) (?:min) ago$/, 'il y a $1 min', 'vor $1 Min.', '$1 min fa'],
  [/^(\d+) h ago$/, 'il y a $1 h', 'vor $1 Std.', '$1 h fa'],
  [/^(\d+) days ago$/, 'il y a $1 jours', 'vor $1 Tagen', '$1 giorni fa'],
  [/^(\d+) days$/, '$1 jours', '$1 Tage', '$1 giorni'],
  [/^(\d+) d$/, '$1\u00a0j', '$1\u00a0T', '$1\u00a0g'],
  [/^(\d+)d$/, '$1 j', '$1 T', '$1 g'],
  [/^24h?$/, '24 h', '24 h', '24 h'],
  [/^(.+)\/(.+) sources OK$/, '$1/$2 sources OK', '$1/$2 Quellen OK', '$1/$2 fonti OK'],
  [/^last update (.+)$/, 'dernière mise à jour $1', 'letzte Aktualisierung $1', 'ultimo aggiornamento $1'],
  [/^: last update (.+?)\. (.+) \(in the data we have\)$/, ' : dernière mise à jour $1. $2 (dans nos données)', ': letzte Aktualisierung $1. $2 (in unseren Daten)', ': ultimo aggiornamento $1. $2 (nei nostri dati)'],
  [/^(\S+) more sources refuse robots and are not read$/, '$1 autres sources refusent les robots et ne sont pas lues', '$1 weitere Quellen lehnen Robots ab und werden nicht gelesen', 'altre $1 fonti rifiutano i robot e non sono lette'],
  [/^(\S+) Swiss cyber stories$/, '$1 affaires cyber suisses', '$1 Schweizer Cybermeldungen', '$1 notizie cyber svizzere'],
  [/^#(\d+) of (\d+) countries$/, 'n° $1 sur $2 pays', 'Rang $1 von $2 Ländern', 'n. $1 su $2 paesi'],
  [/^of (\d+) countries$/, 'sur $1 pays', 'von $1 Ländern', 'su $1 paesi'],
  [/^#(\S+) worldwide that day$/, 'n° $1 mondial ce jour-là', 'Rang $1 weltweit an diesem Tag', 'n. $1 al mondo quel giorno'],
  [/^#(\S+) worldwide$/, 'n° $1 mondial', 'Rang $1 weltweit', 'n. $1 al mondo'],
  [/^(\S+) worldwide$/, '$1 dans le monde', '$1 weltweit', '$1 nel mondo'],
  [/^(\S+) this year$/, '$1 cette année', '$1 dieses Jahr', '$1 quest’anno'],
  [/^(\S+) new in 7 days$/, '$1 nouveaux en 7 jours', '$1 neu in 7 Tagen', '$1 nuovi in 7 giorni'],
  [/^(\S+) new in the last 7 days$/, '$1 nouveaux ces 7 derniers jours', '$1 neu in den letzten 7 Tagen', '$1 nuovi negli ultimi 7 giorni'],
  [/^(\d+) new$/, '$1 nouvelles', '$1 neu', '$1 nuove'],
  [/^new in the last 24 h$/, 'nouveau ces dernières 24 h', 'neu in den letzten 24 h', 'nuovo nelle ultime 24 h'],
  [/^The (\d+) most recent of (\S+) are listed here\. Do not visit these addresses\.$/, 'Les $1 plus récents sur $2 sont listés ici. Ne visitez pas ces adresses.', 'Hier stehen die $1 neuesten von $2. Besuchen Sie diese Adressen nicht.', 'Qui sono elencati i $1 più recenti su $2. Non visitate questi indirizzi.'],
  [/^Show more \((\S+) left\)$/, 'Afficher plus ($1 restants)', 'Mehr anzeigen (noch $1)', 'Mostra altri ($1 rimanenti)'],
  [/^Show all (\d+)$/, 'Tout afficher ($1)', 'Alle $1 anzeigen', 'Mostra tutti ($1)'],
  [/^Show more$/, 'Afficher plus', 'Mehr anzeigen', 'Mostra altri'],
  [/^(\d+) more$/, 'encore $1', 'noch $1', 'altri $1'],
  [/^(\d+) stor(?:y|ies)$/, '$1 affaire(s)', '$1 Meldung(en)', '$1 notizie'],
  [/^(\d+) stor(?:y|ies), (\d+) incidents?$/, '$1 affaire(s), $2 incident(s)', '$1 Meldung(en), $2 Vorfall/Vorfälle', '$1 notizie, $2 incidenti'],
  [/^(\d+) incidents?$/, '$1 incident(s)', '$1 Vorfall/Vorfälle', '$1 incidenti'],
  [/^(\d+) articles$/, '$1 articles', '$1 Artikel', '$1 articoli'],
  [/^(\d+) sources?$/, '$1 source(s)', '$1 Quelle(n)', '$1 fonti'],
  [/^(\d+) groups?$/, '$1 groupe(s)', '$1 Gruppe(n)', '$1 gruppi'],
  [/^(\S+) claims$/, '$1 revendications', '$1 Behauptungen', '$1 rivendicazioni'],
  [/^Swiss claims?$/, 'revendication(s) suisses', 'Schweizer Behauptung(en)', 'rivendicazioni svizzere'],
  [/^(\S+) Swiss claims$/, '$1 revendications suisses', '$1 Schweizer Behauptungen', '$1 rivendicazioni svizzere'],
  [/^(\S+) Swiss claims in 30 days$/, '$1 revendications suisses en 30 jours', '$1 Schweizer Behauptungen in 30 Tagen', '$1 rivendicazioni svizzere in 30 giorni'],
  [/^(\S+) Swiss organisations?$/, '$1 organisation(s) suisses', '$1 Schweizer Organisation(en)', '$1 organizzazioni svizzere'],
  [/^(.+) open$/, '$1 ouvert', '$1 offen', '$1 aperto'],
  [/^· most active: (.+)$/, '· le plus actif : $1', '· am aktivsten: $1', '· il più attivo: $1'],
  [/^most active: (.+)$/, 'le plus actif : $1', 'am aktivsten: $1', 'il più attivo: $1'],
  [/^Swiss sectors: (.+)$/, 'Secteurs suisses : $1', 'Schweizer Branchen: $1', 'Settori svizzeri: $1'],
  [/^([^·]+) imitates (.+)$/, '$1 imite $2', '$1 ahmt $2 nach', '$1 imita $2'],
  [/^imitates (.+)$/, 'imite $1', 'ahmt $1 nach', 'imita $1'],
  [/^(\d+) active domains imitating Swiss brands$/, '$1 domaines actifs imitant des marques suisses', '$1 aktive Domains, die Schweizer Marken nachahmen', '$1 domini attivi che imitano marchi svizzeri'],
  [/^covered again$/, 'de nouveau dans la presse', 'erneut in der Presse', 'di nuovo sulla stampa'],
  [/^began (.+), covered again$/, 'début $1, de nouveau dans la presse', 'Beginn $1, erneut in der Presse', 'inizio $1, di nuovo sulla stampa'],
  [/^began (.+)$/, 'début $1', 'Beginn $1', 'inizio $1'],
  [/^The incident began on (.+); this is a new article about it$/, 'L’incident a commencé le $1 ; ceci est un nouvel article', 'Der Vorfall begann am $1; dies ist ein neuer Artikel dazu', 'L’incidente è iniziato il $1; questo è un nuovo articolo'],
  [/^added to KEV (.+)$/, 'ajoutée au KEV le $1', 'in KEV aufgenommen am $1', 'aggiunta al KEV il $1'],
  [/^Used by ransomware: (.+)$/, 'Utilisée par des rançongiciels : $1', 'Von Ransomware genutzt: $1', 'Usata da ransomware: $1'],
  [/^No canton named in the last (?:24 hours|(\d+) days)( for AI-driven attacks: try 30 or 90 days)?\.$/, 'Aucun canton cité sur cette période. Essayez une période plus longue.', 'In diesem Zeitraum wird kein Kanton genannt. Wählen Sie einen längeren Zeitraum.', 'Nessun cantone citato in questo periodo. Provate un periodo più lungo.'],
  [/^(\d+) of (\d+) Swiss .+? names? a canton or a place$/, '$1 sur $2 citent un canton ou un lieu', '$1 von $2 nennen einen Kanton oder Ort', '$1 su $2 citano un cantone o un luogo'],
  [/^(24 hours|\d+ days)\.( The others concern .+)?$/, 'les autres concernent tout le pays ou ne donnent pas de lieu', 'die übrigen betreffen das ganze Land oder nennen keinen Ort', 'le altre riguardano tutto il paese o non indicano un luogo'],
  [/^(\S+) claims against Swiss organisations in the last 30 days \((\S+) this year\)\. Leak-site claims, not verified breaches\.$/, '$1 revendications contre des organisations suisses ces 30 derniers jours ($2 cette année). Ce sont des affirmations des groupes, pas des fuites vérifiées.', '$1 Behauptungen gegen Schweizer Organisationen in den letzten 30 Tagen ($2 dieses Jahr). Angaben der Gruppen, keine bestätigten Lecks.', '$1 rivendicazioni contro organizzazioni svizzere negli ultimi 30 giorni ($2 quest’anno). Affermazioni dei gruppi, non violazioni verificate.'],
  [/^attacks reported in (.+)$/, 'attaques annoncées en $1', 'gemeldete Angriffe im $1', 'attacchi segnalati in $1'],
  [/^raised (.+)$/, 'levée $1', 'ausgelöst $1', 'generato $1'],
  [/^Show all (\d+) alerts$/, 'Afficher les $1 alertes', 'Alle $1 Warnungen anzeigen', 'Mostra tutti i $1 avvisi'],
  [/^Phishing domain targeting (.+): (\S+)$/, 'Domaine de hameçonnage visant $1 : $2', 'Phishing-Domain gegen $1: $2', 'Dominio di phishing contro $1: $2'],
  [/^Look-alike domain targeting (.+): (\S+)$/, 'Domaine sosie visant $1 : $2', 'Nachgeahmte Domain gegen $1: $2', 'Dominio simile contro $1: $2'],
  [/^Types of attack$/, 'Types d’attaque', 'Angriffsarten', 'Tipi di attacco'],
  [/^Figures checked (.+)\.$/, 'Chiffres vérifiés le $1.', 'Zahlen geprüft am $1.', 'Cifre verificate il $1.'],
  [/^first seen (\d.+)$/, 'vu la première fois le $1', 'zuerst gesehen am $1', 'visto la prima volta il $1'],
  [/^(\d+) unusual days?: (.+)$/, '$1 jour(s) inhabituel(s) : $2', '$1 ungewöhnliche(r) Tag(e): $2', 'Giorni insoliti ($1): $2'],
  [/^Usual level: (.+)$/, 'Niveau normal : $1', 'Üblicher Wert: $1', 'Livello normale: $1'],
];
const HQ = ['', ' (siège)', ' (Hauptsitz)', ' (sede)'];
const M = new Map(ROWS.trim().split('\n').map(r => { const c = r.split('|'); return [c[0].trim(), c[L]]; }));
const one = s => { if (M.has(s)) return M.get(s); if (s.includes(' · ')) return null; for (const r of RULES) if (r[0].test(s)) { const m = s.replace(r[0], r[L]); return m.replace(/(24 hours|\d+ (?:min|h|days) ago|yesterday)/g, x => x === s ? x : one(x)); } return null; };
const age = s => { const m = /^(.*) \((\d+ (?:min|h|days) ago|yesterday)\)$/.exec(s); return m && `${one(m[1]) ?? m[1]} (${one(m[2])})`; };
const cut = (s, sep) => { let hit = false; const o = s.split(sep).map(x => { const t = x.replace(/^[\s·]+|[\s·]+$/g, ''), v = t && (one(t) ?? age(t)); if (v == null || v === '') return x; hit = true; return x.replace(t, () => v); }); return hit ? o.join(sep) : null; };
/* exact : seul un texte entier de la liste est traduit (liens vers des articles) */
function tr(s, exact) {
  const t = s.replace(/\s+/g, ' ').trim();
  if (!t || !/[A-Za-z]/.test(t)) return s;
  let v = exact ? (M.has(t) ? M.get(t) : null) : one(t) ?? cut(t, ' · ') ?? cut(t, ', ');
  if (v == null && !exact && t.includes(' (head office)')) v = t;
  if (v == null) return s;
  if (!exact) v = v.replaceAll(' (head office)', HQ[L]);
  return s.match(/^\s*/)[0] + v + s.match(/\s*$/)[0];
}
const ATTR = ['title', 'placeholder', 'aria-label'];
const raw = el => el.closest('a.title,code,script,style,.lang,[data-notr]');
const outside = el => { const a = el.closest('a[target="_blank"]'); return !!a && !el.closest('.l,.k,.src'); };
const done = new WeakMap();
function text(n) { const p = n.parentElement; if (!p || done.get(n) === n.data || raw(p)) return; const v = tr(n.data, outside(p)); if (v !== n.data) n.data = v; done.set(n, n.data); }
function attrs(el) { if (el.closest('[data-notr]')) return; for (const a of ATTR) { const o = el.getAttribute(a); if (o) { const v = tr(o, false); if (v !== o) el.setAttribute(a, v); } } }
function walk(root) {
  if (root.nodeType === 3) return text(root);
  if (root.nodeType !== 1) return;
  attrs(root); root.querySelectorAll('[title],[placeholder],[aria-label]').forEach(attrs);
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); while (w.nextNode()) text(w.currentNode);
}
window.TR = s => tr(s, false);
window.LOC = {1: 'fr-CH', 2: 'de-CH', 3: 'it-CH'}[L];
walk(document.body);
new MutationObserver(list => list.forEach(m => m.type === 'characterData' ? text(m.target) : m.type === 'attributes' ? attrs(m.target) : m.addedNodes.forEach(walk)))
  .observe(document.body, {childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR});
})();
