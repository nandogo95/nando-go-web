// Recuadro «Escríbenos» de las entradas del blog y de las páginas de servicio: el
// lector escribe su mensaje y llega por correo a `estudio.email` (src/data/estudio.js).
//
// Dónde sale en el blog: justo antes del título «Fuentes» («Sources» en inglés, «Fonti» en italiano, «Kaynaklar» en turco) de cada
// entrada. Lo coloca src/plugins/escribenos-antes-de-fuentes.mjs al convertir el
// .md en página; si una entrada no tiene «Fuentes», sale al final del texto.
// En los servicios sale al final del texto (src/pages/servicios/[slug].astro).
// El envío sin salir de la página está en src/components/Escribenos.astro.
//
// El envío lo hace FormSubmit (https://formsubmit.co), gratis y sin cuenta ni clave.
// La primera vez que alguien escribe, FormSubmit manda a ese correo un aviso con el
// botón «Activate Form»: hay que pulsarlo una vez y desde entonces llegan todos.
// Si cambia el correo de `estudio.email`, hay que volver a activarlo.
// Si el envío falla, el recuadro muestra el correo para escribir directamente.
import { estudio } from './estudio.js';

export const textosEscribenos = {
  es: {
    titulo: 'Escríbenos',
    intro: '¿Tienes una duda sobre este artículo o quieres contarnos tu proyecto? Escríbenos aquí y te contestaremos por correo.',
    nombre: 'Nombre',
    email: 'Correo electrónico',
    telefono: 'Teléfono (opcional)',
    mensaje: 'Mensaje',
    acepto: 'Acepto que NANDO-GO use estos datos para responderme.',
    legal: `Tus datos solo se usan para contestar a tu mensaje. Con él nos llega la página desde la que escribes y si has llegado por un anuncio. Responsable: ${estudio.nombre} (NANDO-GO). El mensaje llega a nuestro correo a través del servicio FormSubmit. Para que lo borremos o ejercer tus demás derechos, escribe a `,
    enviar: 'Enviar mensaje',
    enviando: 'Enviando…',
    gracias: 'Mensaje enviado. Gracias: te contestaremos pronto por correo.',
    error: 'No se ha podido enviar el mensaje. Escríbenos directamente a ',
    asunto: 'Mensaje desde el blog',
    introServicio: 'Escríbenos aquí y te contestaremos por correo.',
    asuntoServicio: 'Mensaje desde la web',
  },
  en: {
    titulo: 'Write to us',
    intro: 'Have a question about this article or a project in mind? Write to us here and we will reply by email.',
    nombre: 'Name',
    email: 'Email',
    telefono: 'Phone (optional)',
    mensaje: 'Message',
    acepto: 'I agree that NANDO-GO may use these details to reply to me.',
    legal: `Your details are only used to reply to your message. With it we receive the page you are writing from and whether you came from an ad. Data controller: ${estudio.nombre} (NANDO-GO). Your message reaches our inbox through the FormSubmit service. To have it deleted or to exercise your other rights, write to `,
    enviar: 'Send message',
    enviando: 'Sending…',
    gracias: 'Message sent. Thank you: we will reply by email soon.',
    error: 'The message could not be sent. Please write to us directly at ',
    asunto: 'Message from the blog',
    introServicio: 'Write to us here and we will reply by email.',
    asuntoServicio: 'Message from the website',
  },
  it: {
    titulo: 'Scrivici',
    intro: 'Hai una domanda su questo articolo o un progetto in mente? Scrivici qui e ti risponderemo via email.',
    nombre: 'Nome',
    email: 'Email',
    telefono: 'Telefono (facoltativo)',
    mensaje: 'Messaggio',
    acepto: 'Accetto che NANDO-GO usi questi dati per rispondermi.',
    legal: `I tuoi dati vengono usati solo per rispondere al tuo messaggio. Insieme a esso riceviamo la pagina da cui scrivi e se sei arrivato da un annuncio. Titolare del trattamento: ${estudio.nombre} (NANDO-GO). Il messaggio arriva alla nostra casella di posta tramite il servizio FormSubmit. Per chiederne la cancellazione o esercitare gli altri tuoi diritti, scrivi a `,
    enviar: 'Invia messaggio',
    enviando: 'Invio in corso…',
    gracias: 'Messaggio inviato. Grazie: ti risponderemo presto via email.',
    error: 'Non è stato possibile inviare il messaggio. Scrivici direttamente a ',
    asunto: 'Messaggio dal blog',
    introServicio: 'Scrivici qui e ti risponderemo via email.',
    asuntoServicio: 'Messaggio dal sito',
  },
  tr: {
    titulo: 'Bize yazın',
    intro: 'Bu yazıyla ilgili bir sorunuz ya da aklınızda bir proje mi var? Buradan yazın, size e-postayla cevap verelim.',
    nombre: 'Ad soyad',
    email: 'E-posta',
    telefono: 'Telefon (isteğe bağlı)',
    mensaje: 'Mesajınız',
    acepto: 'NANDO-GO’nun bana cevap vermek için bu bilgileri kullanmasını kabul ediyorum.',
    legal: `Bilgileriniz yalnızca mesajınıza cevap vermek için kullanılır. Mesajla birlikte hangi sayfadan yazdığınızı ve bir reklamdan gelip gelmediğinizi de görürüz. Veri sorumlusu: ${estudio.nombre} (NANDO-GO). Mesajınız FormSubmit hizmeti aracılığıyla e-posta kutumuza ulaşır. Silinmesini istemek veya diğer haklarınızı kullanmak için şu adrese yazın: `,
    enviar: 'Mesajı gönder',
    enviando: 'Gönderiliyor…',
    gracias: 'Mesajınız gönderildi. Teşekkürler: en kısa sürede e-postayla cevap vereceğiz.',
    error: 'Mesaj gönderilemedi. Lütfen doğrudan şu adrese yazın: ',
    asunto: 'Blogdan mesaj',
    introServicio: 'Buradan yazın, size e-postayla cevap verelim.',
    asuntoServicio: 'Web sitesinden mesaj',
  },
};

const escapar = (texto) =>
  String(texto)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

// HTML del recuadro. `titulo` va en el asunto del correo; `pagina`, la dirección
// de la página, en el cuerpo (el envío con JavaScript pone la de la página abierta).
// En las páginas de servicio (`servicio: true`) cambian la entradilla y el asunto, y
// `encabezado` sustituye a «Escríbenos». El campo «Origen» lo rellena el envío con
// JavaScript: dice si el visitante llegó por un anuncio (src/components/Escribenos.astro).
export function htmlEscribenos({ titulo = '', lang = 'es', pagina = '', servicio = false, encabezado = '' }) {
  const t = textosEscribenos[lang] ?? textosEscribenos.es;
  const e = escapar;
  const correo = e(estudio.email);
  const intro = servicio ? t.introServicio : t.intro;
  const asunto = servicio ? t.asuntoServicio : t.asunto;
  return `<section id="escribenos" class="escribenos" aria-labelledby="titulo-escribenos" lang="${e(lang)}">
<h2 id="titulo-escribenos">${e(encabezado || t.titulo)}</h2>
<p class="escribenos-intro">${e(intro)}</p>
<form class="escribenos-form" action="https://formsubmit.co/${correo}" method="POST" data-ajax="https://formsubmit.co/ajax/${correo}" data-enviando="${e(t.enviando)}" data-error="${e(t.error)}" data-email="${correo}">
<input type="hidden" name="_subject" value="${e(`${asunto}: ${titulo}`)}">
<input type="hidden" name="_template" value="table">
<input type="hidden" name="Página" value="${e(pagina)}">
<input type="hidden" name="Origen" value="">
<input type="text" name="_honey" class="escribenos-trampa" autocomplete="off">
<label><span>${e(t.nombre)}</span><input type="text" name="Nombre" required autocomplete="name" maxlength="120"></label>
<label><span>${e(t.email)}</span><input type="email" name="email" required autocomplete="email" maxlength="200"></label>
<label><span>${e(t.telefono)}</span><input type="tel" name="Teléfono" autocomplete="tel" maxlength="40"></label>
<label class="escribenos-mensaje"><span>${e(t.mensaje)}</span><textarea name="Mensaje" rows="7" required maxlength="5000"></textarea></label>
<label class="escribenos-acepto"><input type="checkbox" name="Privacidad" value="Aceptada" required><span>${e(t.acepto)}</span></label>
<p class="escribenos-legal">${e(t.legal)}<a href="mailto:${correo}">${correo}</a>.</p>
<button type="submit">${e(t.enviar)}</button>
<p class="escribenos-estado" role="status" aria-live="polite"></p>
</form>
<p class="escribenos-gracias" tabindex="-1" hidden>${e(t.gracias)}</p>
</section>`;
}
