// Pure handler with injected transport: tests never send real email.
export function webhookHandler({ secret, smtpUser, send }) {
  return async (request) => {
    const reply = (status, code) => Response.json({ code }, { status });
    if (request.method !== 'POST') return reply(405, 'METHOD_NOT_ALLOWED');
    const supplied=request.headers.get('x-webhook-secret') || '';
    if (!secret || secret.length < 32 || supplied.length !== secret.length) return reply(401, 'UNAUTHORIZED');
    let diff=0;for(let i=0;i<secret.length;i++)diff|=secret.charCodeAt(i)^supplied.charCodeAt(i);
    if(diff) return reply(401,'UNAUTHORIZED');
    if (!smtpUser || /[\r\n]/.test(smtpUser)) return reply(503, 'MAIL_NOT_CONFIGURED');
    try {
      if(Number(request.headers.get('content-length'))>16000)return reply(413,'PAYLOAD_TOO_LARGE');
      const raw=await request.text();if(raw.length>16000)return reply(413,'PAYLOAD_TOO_LARGE');
      const body = JSON.parse(raw), r=body.record;
      if(body.type!=='INSERT'||body.schema!=='public'||body.table!=='anfragen'||!r||
        !/^[1-9][0-9]*$/.test(String(r.id)) || !Number.isFinite(Date.parse(r.created_at)) ||
        !['firma','name','email'].every(k=>typeof r[k]==='string'&&r[k].trim().length>0&&r[k].length<=200)||
        !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(r.email)||
        (r.anzahl!==null&&(!Number.isInteger(r.anzahl)||r.anzahl<1||r.anzahl>10000))||
        (r.nachricht!==null&&(typeof r.nachricht!=='string'||r.nachricht.length>2000))) return reply(400,'INVALID_EVENT');
      await send({from:{name:'FleetSwiss',address:smtpUser},to:'info@fleetswiss.ch',replyTo:r.email,
        subject:'Neue Fuhrpark-Check-Anfrage',messageId:`<fuhrpark-check-${r.id}@fleetswiss.ch>`,
        text:`Neue Fuhrpark-Check-Anfrage\n\nFirma: ${r.firma}\nName: ${r.name}\nE-Mail: ${r.email}\nAnzahl Fahrzeuge: ${r.anzahl??'Nicht angegeben'}\nNachricht: ${r.nachricht??'–'}\nZeitpunkt: ${r.created_at}\n`});
      return reply(200,'SENT');
    } catch { return reply(502,'MAIL_DELIVERY_FAILED'); }
  };
}
