import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { buildContactEmailHtml } from './emailTemplate';

const resend = new Resend(process.env.RESEND_API_KEY);

// Destination is fixed server-side so the route can't be used to relay mail.
const CONTACT_EMAIL = process.env.CONTACT_EMAIL || 'icaroddborges@gmail.com';

export async function POST(request: Request) {
  try {
    const { firstName, lastName, email, phone, message, projectType, scope, timeline } = await request.json();

    if (!firstName || !email || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const { error } = await resend.emails.send({
      // Resend's shared sender — swap for your own address after verifying a domain.
      from: 'Icarus Portfolio <onboarding@resend.dev>',
      to: CONTACT_EMAIL,
      replyTo: email,
      subject: `NOVO CONTATO — ${projectType || 'email direto'} — ${firstName} ${lastName ?? ''}`.trim(),
      html: buildContactEmailHtml({ firstName, lastName, email, phone, message, projectType, scope, timeline }),
      text: [
        projectType ? '— PROJETO —' : null,
        projectType ? `Tipo: ${projectType}` : null,
        scope ? `Escopo: ${scope}` : null,
        timeline ? `Prazo: ${timeline}` : null,
        projectType ? '' : null,
        '— CONTATO —',
        `Nome: ${firstName} ${lastName ?? ''}`.trim(),
        `Email: ${email}`,
        `Telefone: ${phone || 'não informado'}`,
        '',
        '— MENSAGEM —',
        message,
      ].filter((line) => line !== null).join('\n'),
    });

    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
  }
}
