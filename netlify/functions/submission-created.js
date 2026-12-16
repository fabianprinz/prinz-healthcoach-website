// Wird von Netlify automatisch bei jeder neuen Formular-Einsendung aufgerufen.
// Schickt für das Kontaktformular (1) eine gestaltete Benachrichtigung an Fabian und
// (2) eine Eingangsbestätigung an die anfragende Person – beides über Brevo.
// Benötigt die Umgebungsvariable BREVO_API_KEY (Netlify → Site configuration → Environment variables).

const SENDER = { name: 'Fabian Prinz, MSc', email: 'info@prinz-healthcoach.com' };
const OWNER = 'info@prinz-healthcoach.com';
const C = { deep: '#3F4B39', accent: '#5B6B52', sage: '#E6E8DF', paper: '#F2F1EB', line: '#DCDFD4', text: '#2B302C', muted: '#4A524C' };

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nl2br = (v) => esc(v).replace(/\r?\n/g, '<br>');
const firstName = (n) => String(n || '').trim().split(/\s+/)[0] || '';

function wrap(inner) {
  return `<!DOCTYPE html><html lang="de"><body style="margin:0;background:${C.paper};font-family:Inter,Helvetica,Arial,sans-serif;color:${C.text}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.paper};padding:24px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#fff;border-radius:16px;overflow:hidden">${inner}</table>
</td></tr></table></body></html>`;
}

const SIGNATURE = `<p style="margin:22px 0 0;padding-top:16px;border-top:1px solid ${C.line};font-size:13px;line-height:1.6;color:${C.muted}">
<b style="color:${C.text};letter-spacing:.04em">FABIAN PRINZ, MSC</b><br>Ernährungswissenschafter<br>Zert. Health Coach &amp; Mikronährstoffberater<br>
T +43 660 156 52 00 · <a href="mailto:info@prinz-healthcoach.com" style="color:${C.accent}">info@prinz-healthcoach.com</a><br>
<a href="https://prinz-healthcoach.com" style="color:${C.accent}">prinz-healthcoach.com</a><br>
<i style="color:${C.accent}">Wissenschaftlich fundiert. Alltagstauglich umgesetzt.</i></p>`;

function ownerMail(d, when) {
  const fact = (label, value, big) => value ? `<td style="padding:6px"><div style="background:${big ? C.sage : C.paper};border-radius:12px;padding:12px 14px">
<div style="font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${C.muted}">${label}</div>
<div style="font-size:${big ? 17 : 15}px;font-weight:700;color:${big ? C.deep : C.text};margin-top:2px">${esc(value)}</div></div></td>` : '';
  const tel = String(d.telefon || '').replace(/[^\d+]/g, '');
  const art = d.anfrage_fuer === 'firma' ? 'Unternehmen' : d.anfrage_fuer === 'privat' ? 'Privat' : '';
  const replySubject = encodeURIComponent('AW: Deine Anfrage – prinzhealthcoach');
  return wrap(`<tr><td style="background:${C.deep};color:#fff;padding:22px 24px">
<div style="font-size:11px;letter-spacing:.14em;font-weight:700;text-transform:uppercase;opacity:.85">Neue Anfrage${art ? ' · ' + art : ''}</div>
<div style="font-size:22px;font-weight:800;margin-top:4px">${esc(d.name)}${d.unternehmen ? ' · ' + esc(d.unternehmen) : ''}</div>
<div style="font-size:13px;opacity:.85;margin-top:2px">${esc(when)}</div></td></tr>
<tr><td style="padding:18px 18px 6px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">
${d.ziel ? `<tr>${fact('Wichtigstes Ziel', d.ziel, true)}</tr>` : ''}
<tr>${fact('Interesse', d.interesse)}${fact('Datenschutz', d.datenschutz ? '✓ eingewilligt' : '–')}</tr></table></td></tr>
<tr><td style="padding:10px 24px 4px"><div style="border-left:3px solid ${C.accent};padding:4px 0 4px 14px;font-size:15px;line-height:1.55">${nl2br(d.nachricht)}</div></td></tr>
<tr><td style="padding:18px 24px 6px">
<a href="mailto:${esc(d.email)}?subject=${replySubject}" style="display:inline-block;background:${C.accent};color:#fff;text-decoration:none;font-weight:700;border-radius:10px;padding:11px 16px;margin:0 8px 8px 0">✉️ Antworten</a>
${tel ? `<a href="tel:${esc(tel)}" style="display:inline-block;border:1.5px solid ${C.accent};color:${C.accent};text-decoration:none;font-weight:700;border-radius:10px;padding:10px 16px;margin:0 0 8px">📞 ${esc(d.telefon)}</a>` : ''}
</td></tr>
<tr><td style="padding:6px 24px 22px;font-size:12px;color:${C.muted}">${esc(d.email)} · Eingangsbestätigung wurde automatisch verschickt ✓</td></tr>`);
}

function clientMail(d) {
  return wrap(`<tr><td style="padding:28px 26px;font-size:15px;line-height:1.6">
<p style="margin:0 0 14px">Hallo ${esc(firstName(d.name))},</p>
<p style="margin:0 0 14px">danke für deine Nachricht! Deine Anfrage ist gut bei mir angekommen. Ich schau sie mir in Ruhe an und melde mich innerhalb von 1–2 Werktagen mit Terminvorschlägen bei dir.</p>
<div style="background:${C.paper};border-radius:12px;padding:16px 18px;margin:18px 0">
<div style="font-size:14px;font-weight:800;color:${C.deep};margin-bottom:8px">So geht's weiter</div>
<ol style="margin:0;padding-left:20px;font-size:14.5px">
<li style="margin-bottom:6px">Du bekommst von mir ein paar Termine zur Auswahl – in der Praxis Revisalut (Billrothstraße 2/82, 1190 Wien) oder gerne auch online.</li>
<li style="margin-bottom:6px">Vor Ort können wir uns auch deine Körperzusammensetzung mittels BIA-Messung anschauen.</li>
<li>Zur Vorbereitung lade dir bitte auf meiner <a href="https://prinz-healthcoach.com/danke-anfrage/" style="color:${C.accent}">Website</a> den Anamnesebogen und das Ernährungsprotokoll herunter und bring beides ausgefüllt zum Termin mit. Wenn du eine BIA-Messung möchtest, findest du dort auch die BIA-Checkliste.</li>
</ol></div>
<p style="margin:0 0 14px">Falls dir noch etwas einfällt, antworte einfach auf diese Mail.</p>
<p style="margin:0">Ganz liebe Grüße<br>Fabian</p>${SIGNATURE}</td></tr>`);
}

async function send(apiKey, payload) {
  const r = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': apiKey, 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!r.ok) throw new Error(`Brevo ${r.status}: ${await r.text()}`);
}

exports.handler = async (event) => {
  try {
    const { payload } = JSON.parse(event.body || '{}');
    if (!payload || payload.form_name !== 'kontakt') return { statusCode: 200, body: 'ignoriert' };
    const d = payload.data || {};
    const apiKey = process.env.BREVO_API_KEY;
    if (!apiKey) { console.warn('BREVO_API_KEY fehlt – keine Mails verschickt'); return { statusCode: 200, body: 'kein API-Key' }; }
    if (!d.email || !d.name) return { statusCode: 200, body: 'unvollständig' };

    const when = new Date(payload.created_at || Date.now()).toLocaleString('de-AT', { timeZone: 'Europe/Vienna', weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) + ' Uhr';
    const interesse = String(d.interesse || 'Anfrage').replace(/\s*\(.*\)\s*$/, '');

    await send(apiKey, {
      sender: SENDER, to: [{ email: OWNER, name: 'Fabian Prinz' }], replyTo: { email: d.email, name: d.name },
      subject: `🌱 Neue Anfrage: ${interesse} – ${d.name}`, htmlContent: ownerMail(d, when),
    });
    await send(apiKey, {
      sender: SENDER, to: [{ email: d.email, name: d.name }], replyTo: { email: OWNER, name: 'Fabian Prinz' },
      subject: `Danke für deine Anfrage, ${firstName(d.name)}! 🌱`, htmlContent: clientMail(d),
    });
    return { statusCode: 200, body: 'ok' };
  } catch (e) {
    console.error(e);
    return { statusCode: 200, body: 'Fehler beim Mailversand' };
  }
};
