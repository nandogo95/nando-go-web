// Google Ads: etiqueta, conversiones y aviso de cookies.
//
// Mientras `id` esté vacío, la web no carga nada de Google, no enseña el aviso de
// cookies y la página /cookies/ dice que la web no usa cookies.
//
// Para activarlo: en Google Ads › Objetivos › Conversiones, crear tres acciones de tipo
// «Sitio web» con la etiqueta puesta a mano (Formulario enviado, Clic en teléfono y
// Clic en correo). Cada una da un «send_to» del tipo 'AW-123456789/AbC-dEfGhIjK':
// lo de antes de la barra va en `id` y lo de después en su conversión.
//
// Cómo funciona (src/components/Anuncios.astro):
// - La etiqueta de Google solo se carga si el visitante pulsa «Aceptar» en el aviso.
//   Si rechaza o no contesta, no se carga nada de Google.
// - La respuesta se guarda en el navegador (localStorage, clave 'nando-go-cookies')
//   para no volver a preguntar. En /cookies/ se puede cambiar.
// - La personalización de anuncios queda desactivada: solo se mide.
// - Cuenta como conversión: el formulario «Escríbenos» enviado y los clics en
//   enlaces tel: y mailto:.
export const anuncios = {
  id: '',
  conversiones: {
    formulario: '',
    telefono: '',
    correo: '',
  },
};

export const anunciosActivos = /^AW-\d+$/.test(anuncios.id);

export const textosAviso = {
  es: {
    etiqueta: 'Aviso de cookies',
    texto: 'Si aceptas, usamos cookies de Google Ads para saber si has llegado por un anuncio y contar los contactos.',
    mas: 'Más información',
    aceptar: 'Aceptar',
    rechazar: 'Rechazar',
  },
  en: {
    etiqueta: 'Cookie notice',
    texto: 'If you accept, we use Google Ads cookies to know whether you came from an ad and to count enquiries.',
    mas: 'More information',
    aceptar: 'Accept',
    rechazar: 'Reject',
  },
  it: {
    etiqueta: 'Avviso sui cookie',
    texto: 'Se accetti, usiamo i cookie di Google Ads per sapere se sei arrivato da un annuncio e contare i contatti.',
    mas: 'Maggiori informazioni',
    aceptar: 'Accetta',
    rechazar: 'Rifiuta',
  },
  tr: {
    etiqueta: 'Çerez bildirimi',
    texto: 'Kabul ederseniz, bir reklamdan gelip gelmediğinizi öğrenmek ve iletişim taleplerini saymak için Google Ads çerezlerini kullanırız.',
    mas: 'Daha fazla bilgi',
    aceptar: 'Kabul et',
    rechazar: 'Reddet',
  },
};
