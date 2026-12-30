/* De l'information à la protection : guides CyberLabX choisis d'après les mots du titre. Rien si aucun ne correspond. */
const CLX_GUIDES = [
  [/ransom|ran[çc]on|l[öo]segeld|riscatto|verschl[üu]ssel/i, [['learn/backup-321.html', 'Backups that survive an attack (3-2-1)'], ['harden/ransomware-response.html', 'Ransomware: respond and restore']]],
  [/microsoft 365|office 365|\bm365\b|\bentra\b|azure ad|device code|\bmfa\b.{0,30}(bypass|fatigue)/i, [['harden/m365-baseline.html', 'Microsoft 365: security baseline'], ['harden/cloud-iam-audit.html', 'Check Entra ID accounts and rights']]],
  [/\bexchange (server|on-prem)|microsoft exchange/i, [['harden/exchange-patching.html', 'Exchange Server: apply a security update']]],
  [/\bwsus\b/i, [['harden/wsus-hardening.html', 'WSUS hardening']]],
  [/\bwindows\b|patch tuesday/i, [['harden/cve-to-verified-fix.html', 'From a flaw to a verified fix'], ['harden/windows-server-baseline.html', 'Windows Server: security baseline']]],
  [/\bveeam\b/i, [['harden/veeam-hardening.html', 'Veeam hardening']]],
  [/phish|hame[çc]onn|smishing/i, [['harden/phishing-analysis.html', 'Analyse a phishing message']]],
  [/CVE-\d{4}-\d+|zero.?day|vulnerabilit|vuln[ée]rabilit|schwachstelle|sicherheitsl[üu]cke/i, [['harden/cve-to-verified-fix.html', 'From a flaw to a verified fix']]]];
function clxGuides(text, block) {
  const seen = new Map();
  for (const [rx, L] of CLX_GUIDES) if (rx.test(text)) for (const [u, t] of L) seen.set(u, t);
  const a = [...seen].slice(0, 3).map(([u, t]) => `<a href="https://cyberlabx.ch/${u}" target="_blank" rel="noopener">${t}</a>`);
  if (!a.length) return '';
  return block ? `<h4>Protect yourself · CyberLabX guides</h4><ul class="plain">${a.map(x => `<li>${x}</li>`).join('')}</ul>` : `🛠️ ${a[0]}`;
}
