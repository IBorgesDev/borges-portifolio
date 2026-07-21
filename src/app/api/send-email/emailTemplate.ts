interface EmailTemplateArgs {
  firstName: string;
  lastName?: string;
  email: string;
  phone?: string;
  message: string;
  projectType?: string;
  scope?: string;
  timeline?: string;
}

const row = (label: string, value: string) => `
  <tr>
    <td style="padding:10px 0;border-bottom:1px solid #1c1c2b;color:#7d7d8c;font:11px 'Courier New',monospace;letter-spacing:.08em;text-transform:uppercase;width:140px;vertical-align:top;">${label}</td>
    <td style="padding:10px 0;border-bottom:1px solid #1c1c2b;color:#f4f4f6;font:14px -apple-system,Helvetica,Arial,sans-serif;vertical-align:top;">${value}</td>
  </tr>`;

export function buildContactEmailHtml(args: EmailTemplateArgs): string {
  const { firstName, lastName, email, phone, message, projectType, scope, timeline } = args;
  const fullName = `${firstName} ${lastName ?? ''}`.trim();
  const hasProject = Boolean(projectType || scope || timeline);

  return `
<!doctype html>
<html>
  <body style="margin:0;padding:0;background:#0a0a13;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0a0a13;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background:#10101c;border:1px solid #1c1c2b;">
            <tr>
              <td style="padding:24px 28px;border-bottom:1px solid #1c1c2b;">
                <span style="font:12px 'Courier New',monospace;letter-spacing:.15em;color:#5163ff;text-transform:uppercase;">ICARUS://NOVO CONTATO</span>
              </td>
            </tr>
            <tr>
              <td style="padding:28px;">
                <h1 style="margin:0 0 4px;font-family:-apple-system,Helvetica,Arial,sans-serif;font-size:26px;font-weight:800;color:#ffffff;">${fullName}</h1>
                <p style="margin:0 0 24px;font:12px 'Courier New',monospace;color:#5163ff;letter-spacing:.05em;">
                  ${hasProject ? (projectType || 'PROJETO') : 'CONTATO DIRETO POR EMAIL'}
                </p>

                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
                  ${row('Nome', fullName)}
                  ${row('Email', `<a href="mailto:${email}" style="color:#5163ff;text-decoration:none;">${email}</a>`)}
                  ${phone ? row('Telefone', phone) : ''}
                  ${projectType ? row('Tipo', projectType) : ''}
                  ${scope ? row('Escopo', scope) : ''}
                  ${timeline ? row('Prazo', timeline) : ''}
                </table>

                <p style="margin:0 0 8px;font:11px 'Courier New',monospace;letter-spacing:.08em;color:#7d7d8c;text-transform:uppercase;">Mensagem</p>
                <p style="margin:0;padding:16px;background:#0a0a13;border:1px solid #1c1c2b;color:#e4e4e9;font:14px -apple-system,Helvetica,Arial,sans-serif;line-height:1.6;white-space:pre-wrap;">${message}</p>
              </td>
            </tr>
            <tr>
              <td style="padding:16px 28px;border-top:1px solid #1c1c2b;">
                <span style="font:10px 'Courier New',monospace;color:#4a4a58;letter-spacing:.1em;">ICARUS™ — PORTFOLIO CONTACT FORM</span>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}
