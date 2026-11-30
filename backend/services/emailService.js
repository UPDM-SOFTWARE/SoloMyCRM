const { resend } = require('../lib/resend');
const ics = require('ics');

/**
 * Envia un correo de bienvenida a un usuario nuevo con sus credenciales.
 * @param {string} emailUsuario El correo del usuario.
 * @param {string} nombre El nombre completo del usuario.
 * @param {string} usuario El nombre de usuario en el CRM.
 * @param {string} plan El plan adquirido.
 */
const enviarCorreoBienvenida = async (emailUsuario, nombre = 'Usuario', usuario = '', password = '', plan = 'Básico') => {
  try {
    const senderEmail = process.env.RESEND_FROM_EMAIL || 'notificaciones@solomycrm.com';
    const loginUrl = process.env.CRM_URL || 'https://app.solomycrm.com/login';
    
    const htmlTemplate = `
      <!DOCTYPE html>
      <html>
      <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f4f4f5; margin: 0; padding: 40px 0;">
        <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #f4f4f5;">
          <tr>
            <td align="center">
              <table width="100%" max-width="600" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px; background-color: #ffffff; border-radius: 12px; overflow: hidden; margin: 0 auto; border: 1px solid #e4e4e7; box-shadow: 0 4px 20px rgba(0,0,0,0.04);">
                
                <!-- Header -->
                <tr>
                  <td align="center" style="background-color: #ffffff; padding: 40px 40px 20px 40px; border-bottom: 1px solid #e4e4e7;">
                    <div style="display: inline-block; text-align: center;">
                      <img src="https://solomycrm.com/ISOTIPO%20SOLOMYCRM.png" alt="" height="52" style="vertical-align: middle; margin-right: 12px; border: 0;" />
                      <span style="color: #09090b; font-size: 32px; font-weight: 800; letter-spacing: -0.04em; vertical-align: middle;">SoloMyCRM</span>
                    </div>
                  </td>
                </tr>

                <!-- Content -->
                <tr>
                  <td style="padding: 40px; color: #3f3f46;">
                    <h2 style="font-size: 20px; font-weight: 600; color: #09090b; margin-top: 0; margin-bottom: 24px; letter-spacing: -0.02em;">¡Bienvenido/a, ${nombre.split(' ')[0]}!</h2>
                    
                    <p style="font-size: 16px; line-height: 1.6; margin: 0 0 24px 0; color: #52525b;">Tu pago fue procesado exitosamente y tu cuenta ya se encuentra activa con el plan <strong>${plan}</strong>.</p>
                    
                    <p style="font-size: 16px; line-height: 1.6; margin: 0 0 32px 0; color: #52525b;">Aquí tienes tus datos de acceso oficiales. Te recomendamos guardar este correo para futuras referencias:</p>
                    
                    <!-- Credentials Box -->
                    <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #fafafa; border: 1px solid #e4e4e7; border-radius: 8px; margin-bottom: 32px;">
                      <tr>
                        <td style="padding: 24px;">
                          <p style="margin: 0 0 16px 0; font-size: 15px; color: #27272a;"><span style="color: #71717a; display: inline-block; width: 90px;">Usuario:</span> <strong style="color: #09090b;">${usuario}</strong></p>
                          <p style="margin: 0 0 16px 0; font-size: 15px; color: #27272a;"><span style="color: #71717a; display: inline-block; width: 90px;">Correo:</span> <strong style="color: #09090b;">${emailUsuario}</strong></p>
                          <p style="margin: 0; font-size: 15px; color: #27272a;"><span style="color: #71717a; display: inline-block; width: 90px;">Contraseña:</span> <strong style="color: #09090b;">${password}</strong></p>
                        </td>
                      </tr>
                    </table>

                    <!-- Action Button -->
                    <table width="100%" border="0" cellspacing="0" cellpadding="0">
                      <tr>
                        <td align="center">
                          <a href="${loginUrl}" style="display: inline-block; background-color: #09090b; color: #ffffff; text-decoration: none; padding: 14px 32px; border-radius: 6px; font-weight: 500; font-size: 16px; border: 1px solid #09090b;">Acceder a mi cuenta</a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Help Section -->
                <tr>
                  <td style="background-color: #fafafa; padding: 32px 40px; border-top: 1px solid #e4e4e7;">
                    <p style="margin: 0 0 12px 0; font-size: 14px; font-weight: 600; color: #09090b;">¿Necesitas ayuda?</p>
                    <p style="margin: 0; font-size: 14px; line-height: 1.5; color: #71717a;">
                      Si olvidaste tu contraseña o tienes problemas para entrar, puedes restablecerla directamente desde la pantalla de inicio de sesión o responder a este correo.
                    </p>
                  </td>
                </tr>

                <!-- Footer -->
                <tr>
                  <td align="center" style="background-color: #ffffff; padding: 24px; border-top: 1px solid #e4e4e7;">
                    <p style="margin: 0; font-size: 13px; color: #a1a1aa;">© ${new Date().getFullYear()} SoloMyCRM. Todos los derechos reservados.</p>
                  </td>
                </tr>

              </table>
            </td>
          </tr>
        </table>
      </body>
      </html>
    `;

    const data = await resend.emails.send({
      from: `SoloMyCRM <${senderEmail}>`,
      to: [emailUsuario],
      subject: '¡Tu cuenta ha sido creada con éxito! 🚀',
      html: htmlTemplate,
    });

    console.log('Correo de bienvenida enviado:', data);
    return data;
  } catch (error) {
    console.error('Error al enviar el correo de bienvenida:', error);
    throw error;
  }
};

/**
 * Envia una invitación de calendario (archivo .ics) por correo electrónico.
 */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const detectarPlataforma = (url = '') => {
  const lower = String(url).toLowerCase();
  if (lower.includes('meet.google.com')) return 'Google Meet';
  if (lower.includes('mirotalk.com')) return 'MiroTalk';
  if (lower.includes('zoom.us')) return 'Zoom';
  if (lower.includes('teams.microsoft.com')) return 'Microsoft Teams';
  return 'Videollamada';
};

const enviarInvitacionCalendario = async ({
  fechaInicioISO, // formato ISO (ej. '2023-10-15T10:00:00Z')
  duracionMinutos = 45,
  titulo,
  descripcion = '',
  jitsiLink,
  emailsAsistentes,
  organizadorNombre = '',
  clienteNombre = '',
  clienteEmpresa = '',
  notas = '',
}) => {
  try {
    const cleanEmails = Array.from(
      new Set(
        (Array.isArray(emailsAsistentes) ? emailsAsistentes : [])
          .map((e) => (typeof e === 'string' ? e.trim().toLowerCase() : ''))
          .filter((e) => EMAIL_REGEX.test(e))
      )
    );

    if (cleanEmails.length === 0) {
      throw new Error('No hay correos válidos para enviar la invitación');
    }

    const senderEmail = process.env.RESEND_FROM_EMAIL || 'notificaciones@solomycrm.com';

    // 1. Preparar la fecha en UTC para la librería ics (espera [YYYY, M, D, H, m])
    const startDate = new Date(fechaInicioISO);
    const endDate = new Date(startDate.getTime() + duracionMinutos * 60000);
    const dateArray = [
      startDate.getUTCFullYear(),
      startDate.getUTCMonth() + 1,
      startDate.getUTCDate(),
      startDate.getUTCHours(),
      startDate.getUTCMinutes()
    ];

    // 2. Crear el evento ICS con método REQUEST
    const event = {
      method: 'REQUEST',
      start: dateArray,
      startInputType: 'utc',
      startOutputType: 'utc',
      duration: { minutes: duracionMinutos },
      title: titulo,
      description: `${descripcion}\n\nEnlace de la videollamada: ${jitsiLink}`,
      location: jitsiLink,
      url: jitsiLink,
      status: 'CONFIRMED',
      busyStatus: 'BUSY',
      organizer: { name: 'SoloMyCRM', email: senderEmail },
      attendees: cleanEmails.map(email => ({
        name: email.split('@')[0],
        email: email,
        rsvp: true,
        partstat: 'NEEDS-ACTION',
        role: 'REQ-PARTICIPANT'
      }))
    };

    const { error, value } = ics.createEvent(event);

    if (error) {
      console.error('Error creando el archivo ICS:', error);
      throw error;
    }

    const icsContent = value;
    const base64Ics = Buffer.from(icsContent).toString('base64');

    // Preparar datos formateados para la plantilla de correo
    const tz = 'America/Mexico_City';
    const mesCorto = startDate
      .toLocaleDateString('es-MX', { timeZone: tz, month: 'short' })
      .replace(/\./g, '')
      .toUpperCase();
    const diaNumero = startDate.toLocaleDateString('es-MX', { timeZone: tz, day: '2-digit' });
    const fechaLargaRaw = startDate.toLocaleDateString('es-MX', {
      timeZone: tz,
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
    const fechaLarga = fechaLargaRaw.charAt(0).toUpperCase() + fechaLargaRaw.slice(1);
    const horaInicio = startDate.toLocaleTimeString('es-MX', {
      timeZone: tz,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    const horaFin = endDate.toLocaleTimeString('es-MX', {
      timeZone: tz,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    const fechaAsunto = startDate.toLocaleString('es-MX', {
      timeZone: tz,
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });

    const tituloLimpio = String(titulo || 'Reunión').replace(/^\[CITA\]\s*-\s*/i, '').trim() || 'Reunión';
    const encabezadoReunion = clienteNombre ? `Reunión con ${clienteNombre}` : tituloLimpio;
    const plataforma = detectarPlataforma(jitsiLink);
    const notasLimpias = String(notas || '').trim()
      || (!organizadorNombre && !clienteEmpresa && !clienteNombre && descripcion ? String(descripcion).trim() : '');
    const linkSeguro = escapeHtml(jitsiLink || '');

    const filasDetalle = [];
    if (organizadorNombre) {
      filasDetalle.push(`
        <tr>
          <td valign="top" style="padding: 7px 12px 7px 0; font-size: 13px; color: #71717a; width: 110px; font-weight: 500;">Organizador</td>
          <td valign="top" style="padding: 7px 0; font-size: 13px; color: #09090b; font-weight: 600;">${escapeHtml(organizadorNombre)}</td>
        </tr>
      `);
    }
    if (clienteEmpresa) {
      filasDetalle.push(`
        <tr>
          <td valign="top" style="padding: 7px 12px 7px 0; font-size: 13px; color: #71717a; width: 110px; font-weight: 500;">Empresa</td>
          <td valign="top" style="padding: 7px 0; font-size: 13px; color: #09090b; font-weight: 600;">${escapeHtml(clienteEmpresa)}</td>
        </tr>
      `);
    }
    filasDetalle.push(`
      <tr>
        <td valign="top" style="padding: 7px 12px 7px 0; font-size: 13px; color: #71717a; width: 110px; font-weight: 500;">Plataforma</td>
        <td valign="top" style="padding: 7px 0; font-size: 13px; color: #09090b; font-weight: 600;">${escapeHtml(plataforma)}</td>
      </tr>
    `);
    const asistentesHtml = cleanEmails
      .map(
        (email) =>
          `<span style="display: inline-block; background-color: #ffffff; border: 1px solid #e4e4e7; border-radius: 999px; padding: 4px 10px; font-size: 12px; color: #27272a; font-weight: 500; margin: 0 6px 6px 0;">${escapeHtml(email)}</span>`
      )
      .join('');
    filasDetalle.push(`
      <tr>
        <td valign="top" style="padding: 7px 12px 2px 0; font-size: 13px; color: #71717a; width: 110px; font-weight: 500;">Asistentes</td>
        <td valign="top" style="padding: 5px 0 2px 0;">${asistentesHtml}</td>
      </tr>
    `);
    if (notasLimpias) {
      filasDetalle.push(`
        <tr>
          <td valign="top" style="padding: 9px 12px 2px 0; font-size: 13px; color: #71717a; width: 110px; font-weight: 500;">Notas</td>
          <td valign="top" style="padding: 9px 0 2px 0; font-size: 13px; line-height: 1.5; color: #3f3f46;">${escapeHtml(notasLimpias).replace(/\n/g, '<br/>')}</td>
        </tr>
      `);
    }

    // 3. Enviar el correo con Resend incluyendo el adjunto
    const data = await resend.emails.send({
      from: `SoloMyCRM Calendario <${senderEmail}>`,
      to: cleanEmails,
      subject: `Invitación a reunión: ${tituloLimpio} (${fechaAsunto})`,
      html: `
        <!DOCTYPE html>
        <html lang="es">
        <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f4f4f5; margin: 0; padding: 36px 12px; -webkit-font-smoothing: antialiased;">
          <div style="display: none; max-height: 0; overflow: hidden; opacity: 0; color: transparent;">
            ${escapeHtml(fechaLarga)} · ${escapeHtml(horaInicio)} – ${escapeHtml(horaFin)} hrs (CDMX) · ${escapeHtml(plataforma)}
          </div>
          <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #f4f4f5;">
            <tr>
              <td align="center">
                <table width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px; background-color: #ffffff; border-radius: 14px; overflow: hidden; margin: 0 auto; border: 1px solid #e4e4e7; box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);">
                  
                  <!-- Header -->
                  <tr>
                    <td align="center" style="background-color: #ffffff; padding: 32px 40px 20px 40px; border-bottom: 1px solid #e4e4e7;">
                      <div style="display: inline-block; text-align: center;">
                        <img src="https://solomycrm.com/ISOTIPO%20SOLOMYCRM.png" alt="SoloMyCRM" height="40" style="vertical-align: middle; margin-right: 10px; border: 0;" />
                        <span style="color: #09090b; font-size: 24px; font-weight: 800; letter-spacing: -0.04em; vertical-align: middle;">SoloMyCRM</span>
                      </div>
                    </td>
                  </tr>

                  <!-- Content -->
                  <tr>
                    <td style="padding: 36px 40px; color: #3f3f46;">
                      <div style="margin-bottom: 14px;">
                        <span style="display: inline-block; background-color: #f4f4f5; color: #18181b; border: 1px solid #e4e4e7; border-radius: 999px; padding: 4px 12px; font-size: 11px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase;">Invitación a reunión</span>
                      </div>
                      <h2 style="font-size: 22px; font-weight: 700; color: #09090b; margin: 0 0 10px 0; letter-spacing: -0.02em; line-height: 1.3;">${escapeHtml(encabezadoReunion)}</h2>
                      <p style="font-size: 15px; line-height: 1.6; margin: 0 0 28px 0; color: #52525b;">Tienes una videollamada agendada. Aquí tienes el horario, la lista de participantes y el enlace directo para conectarte.</p>

                      <!-- Structured Meeting Card -->
                      <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #fafafa; border: 1px solid #e4e4e7; border-radius: 12px; margin-bottom: 28px;">
                        <tr>
                          <td style="padding: 22px 24px;">
                            <!-- Date Header Row -->
                            <table width="100%" border="0" cellspacing="0" cellpadding="0">
                              <tr>
                                <td width="58" valign="top" style="padding-right: 16px;">
                                  <table width="54" border="0" cellspacing="0" cellpadding="0" style="border: 1px solid #e4e4e7; border-radius: 10px; overflow: hidden; background-color: #ffffff; text-align: center;">
                                    <tr>
                                      <td style="background-color: #09090b; color: #ffffff; font-size: 10px; font-weight: 700; letter-spacing: 0.08em; padding: 4px 0; text-transform: uppercase;">${escapeHtml(mesCorto)}</td>
                                    </tr>
                                    <tr>
                                      <td style="padding: 7px 0; color: #09090b; font-size: 22px; font-weight: 800; line-height: 1;">${escapeHtml(diaNumero)}</td>
                                    </tr>
                                  </table>
                                </td>
                                <td valign="middle">
                                  <p style="margin: 0 0 4px 0; font-size: 16px; font-weight: 700; color: #09090b; line-height: 1.3;">${escapeHtml(fechaLarga)}</p>
                                  <p style="margin: 0; font-size: 14px; color: #52525b; font-weight: 500;">${escapeHtml(horaInicio)} – ${escapeHtml(horaFin)} hrs (CDMX) &middot; ${duracionMinutos} min</p>
                                </td>
                              </tr>
                            </table>

                            <!-- Divider -->
                            <table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin: 18px 0 12px 0;">
                              <tr>
                                <td style="border-top: 1px solid #e4e4e7; font-size: 0; line-height: 0;">&nbsp;</td>
                              </tr>
                            </table>

                            <!-- Detail Rows -->
                            <table width="100%" border="0" cellspacing="0" cellpadding="0">
                              ${filasDetalle.join('')}
                            </table>
                          </td>
                        </tr>
                      </table>

                      <!-- Action Button -->
                      <table width="100%" border="0" cellspacing="0" cellpadding="0">
                        <tr>
                          <td align="center">
                            <a href="${linkSeguro}" style="display: inline-block; background-color: #09090b; color: #ffffff; text-decoration: none; padding: 14px 32px; border-radius: 8px; font-weight: 600; font-size: 15px; border: 1px solid #09090b;">Unirse a la videollamada</a>
                            <p style="font-size: 12px; color: #71717a; margin: 16px 0 0 0; line-height: 1.5;">
                              Si el botón no funciona, copia y pega este enlace:<br/>
                              <a href="${linkSeguro}" style="color: #09090b; text-decoration: underline; word-break: break-all;">${linkSeguro}</a>
                            </p>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>

                  <!-- Calendar Attachment Tip Band -->
                  <tr>
                    <td style="background-color: #fafafa; padding: 22px 40px; border-top: 1px solid #e4e4e7;">
                      <p style="margin: 0 0 4px 0; font-size: 13px; font-weight: 600; color: #09090b;">Agregar a tu calendario</p>
                      <p style="margin: 0; font-size: 13px; line-height: 1.5; color: #71717a;">
                        Adjuntamos el archivo <code style="background-color: #e4e4e7; color: #18181b; padding: 1px 5px; border-radius: 4px; font-size: 12px;">invite.ics</code> para que confirmes y guardes esta cita en Google Calendar, Outlook o Apple Calendar.
                      </p>
                    </td>
                  </tr>

                  <!-- Footer -->
                  <tr>
                    <td align="center" style="background-color: #ffffff; padding: 22px 40px; border-top: 1px solid #e4e4e7;">
                      <p style="margin: 0 0 4px 0; font-size: 12px; color: #a1a1aa;">&copy; ${new Date().getFullYear()} SoloMyCRM. Todos los derechos reservados.</p>
                      <p style="margin: 0; font-size: 11px; color: #a1a1aa;">Mensaje automático de calendario &middot; No respondas a este correo.</p>
                    </td>
                  </tr>

                </table>
              </td>
            </tr>
          </table>
        </body>
        </html>
      `,
      attachments: [
        {
          filename: 'invite.ics',
          content: base64Ics,
          contentType: 'text/calendar; method=REQUEST; charset=UTF-8'
        }
      ]
    });

    if (data?.error) {
      const errMsg = data.error.message || JSON.stringify(data.error);
      console.error('❌ Resend rechazó la invitación de calendario:', data.error);
      throw new Error(`Error de Resend al enviar invitación: ${errMsg}`);
    }

    console.log('Invitación de calendario enviada:', data);
    return data;
  } catch (err) {
    console.error('Error al enviar invitación de calendario:', err);
    throw err;
  }
};

/**
 * Envia un correo cuando el usuario renueva su suscripción o se actualiza.
 */
const enviarCorreoRenovacion = async (emailUsuario, nombre, plan) => {
  try {
    const senderEmail = process.env.RESEND_FROM_EMAIL || 'notificaciones@solomycrm.com';
    const loginUrl = process.env.CRM_URL || 'https://app.solomycrm.com/login';
    
    const htmlTemplate = `
      <!DOCTYPE html>
      <html>
      <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f4f4f5; margin: 0; padding: 40px 0;">
        <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #f4f4f5;">
          <tr>
            <td align="center">
              <table width="100%" max-width="600" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px; background-color: #ffffff; border-radius: 12px; overflow: hidden; margin: 0 auto; border: 1px solid #e4e4e7; box-shadow: 0 4px 20px rgba(0,0,0,0.04);">
                
                <tr>
                  <td align="center" style="background-color: #ffffff; padding: 40px 40px 20px 40px; border-bottom: 1px solid #e4e4e7;">
                    <div style="display: inline-block; text-align: center;">
                      <img src="https://solomycrm.com/ISOTIPO%20SOLOMYCRM.png" alt="" height="52" style="vertical-align: middle; margin-right: 12px; border: 0;" />
                      <span style="color: #09090b; font-size: 32px; font-weight: 800; letter-spacing: -0.04em; vertical-align: middle;">SoloMyCRM</span>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td style="padding: 40px; color: #3f3f46;">
                    <h2 style="font-size: 20px; font-weight: 600; color: #09090b; margin-top: 0; margin-bottom: 24px; letter-spacing: -0.02em;">¡Gracias por renovar, ${nombre.split(' ')[0]}!</h2>
                    
                    <p style="font-size: 16px; line-height: 1.6; margin: 0 0 24px 0; color: #52525b;">Tu suscripción ha sido reactivada/renovada exitosamente con el plan <strong>${plan}</strong>.</p>
                    
                    <p style="font-size: 16px; line-height: 1.6; margin: 0 0 32px 0; color: #52525b;">Ya puedes volver a acceder a todas tus herramientas y continuar gestionando tus ventas sin interrupciones.</p>
                    
                    <table width="100%" border="0" cellspacing="0" cellpadding="0">
                      <tr>
                        <td align="center">
                          <a href="${loginUrl}" style="display: inline-block; background-color: #09090b; color: #ffffff; text-decoration: none; padding: 14px 32px; border-radius: 6px; font-weight: 500; font-size: 16px; border: 1px solid #09090b;">Ir al Dashboard</a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <tr>
                  <td align="center" style="background-color: #ffffff; padding: 24px; border-top: 1px solid #e4e4e7;">
                    <p style="margin: 0; font-size: 13px; color: #a1a1aa;">© ${new Date().getFullYear()} SoloMyCRM. Todos los derechos reservados.</p>
                  </td>
                </tr>

              </table>
            </td>
          </tr>
        </table>
      </body>
      </html>
    `;

    const data = await resend.emails.send({
      from: `SoloMyCRM <${senderEmail}>`,
      to: [emailUsuario],
      subject: '¡Tu suscripción ha sido renovada! 🚀',
      html: htmlTemplate,
    });

    console.log('Correo de renovación enviado:', data);
    return data;
  } catch (error) {
    console.error('Error al enviar el correo de renovación:', error);
    throw error;
  }
};

/**
 * Envia un correo cuando la suscripción expira o hay problema de pago, iniciando el periodo de gracia.
 */
const enviarCorreoCancelacion = async (emailUsuario, nombre, gracia = true) => {
  try {
    const senderEmail = process.env.RESEND_FROM_EMAIL || 'notificaciones@solomycrm.com';
    const loginUrl = process.env.CRM_URL || 'https://app.solomycrm.com/login';
    
    let mensajePrincipal = gracia 
      ? 'Hemos detectado que tu suscripción fue cancelada o hubo un problema con el pago. Hemos iniciado un <strong>periodo de gracia de 3 días</strong> para que no pierdas acceso inmediato a tus datos.'
      : 'Tu suscripción ha expirado o fue cancelada completamente. Ya no tienes acceso a la plataforma.';

    let accion = gracia
      ? 'Renovar Suscripción'
      : 'Reactivar Cuenta';

    const htmlTemplate = `
      <!DOCTYPE html>
      <html>
      <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f4f4f5; margin: 0; padding: 40px 0;">
        <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #f4f4f5;">
          <tr>
            <td align="center">
              <table width="100%" max-width="600" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px; background-color: #ffffff; border-radius: 12px; overflow: hidden; margin: 0 auto; border: 1px solid #e4e4e7; box-shadow: 0 4px 20px rgba(0,0,0,0.04);">
                
                <tr>
                  <td align="center" style="background-color: #ffffff; padding: 40px 40px 20px 40px; border-bottom: 1px solid #e4e4e7;">
                    <div style="display: inline-block; text-align: center;">
                      <img src="https://solomycrm.com/ISOTIPO%20SOLOMYCRM.png" alt="" height="52" style="vertical-align: middle; margin-right: 12px; border: 0;" />
                      <span style="color: #09090b; font-size: 32px; font-weight: 800; letter-spacing: -0.04em; vertical-align: middle;">SoloMyCRM</span>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td style="padding: 40px; color: #3f3f46;">
                    <h2 style="font-size: 20px; font-weight: 600; color: #09090b; margin-top: 0; margin-bottom: 24px; letter-spacing: -0.02em;">Aviso sobre tu suscripción, ${nombre.split(' ')[0]}</h2>
                    
                    <p style="font-size: 16px; line-height: 1.6; margin: 0 0 24px 0; color: #52525b;">${mensajePrincipal}</p>
                    
                    ${gracia ? '<p style="font-size: 16px; line-height: 1.6; margin: 0 0 32px 0; color: #52525b;">Para evitar interrupciones en tu servicio, por favor actualiza tu método de pago o reactiva tu suscripción ingresando a tu cuenta.</p>' : ''}
                    
                    <table width="100%" border="0" cellspacing="0" cellpadding="0">
                      <tr>
                        <td align="center">
                          <a href="${loginUrl}" style="display: inline-block; background-color: #09090b; color: #ffffff; text-decoration: none; padding: 14px 32px; border-radius: 6px; font-weight: 500; font-size: 16px; border: 1px solid #09090b;">${accion}</a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <tr>
                  <td align="center" style="background-color: #ffffff; padding: 24px; border-top: 1px solid #e4e4e7;">
                    <p style="margin: 0; font-size: 13px; color: #a1a1aa;">© ${new Date().getFullYear()} SoloMyCRM. Todos los derechos reservados.</p>
                  </td>
                </tr>

              </table>
            </td>
          </tr>
        </table>
      </body>
      </html>
    `;

    const data = await resend.emails.send({
      from: `SoloMyCRM <${senderEmail}>`,
      to: [emailUsuario],
      subject: gracia ? 'Acción Requerida: Problema con tu Suscripción' : 'Tu suscripción ha finalizado',
      html: htmlTemplate,
    });

    console.log('Correo de cancelación enviado:', data);
    return data;
  } catch (error) {
    console.error('Error al enviar el correo de cancelación:', error);
    throw error;
  }
};

module.exports = {
  enviarCorreoBienvenida,
  enviarInvitacionCalendario,
  enviarCorreoRenovacion,
  enviarCorreoCancelacion
};
