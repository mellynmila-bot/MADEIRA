// Constante única de contacto — editar com os dados reais antes de publicar
export const CONTACT = {
  whatsapp: "351912345678", // Trocar pelo número real com indicativo (ex: 351912345678)
  whatsappText:
    "Olá! Vi o site da Glow Sites e gostava de saber mais sobre um site para o meu negócio na Madeira.",
  email: "[[email@dominio.pt]]", // Trocar pelo e-mail real
  instagram: "https://instagram.com/glow.websites",
  domain: "[[dominio.pt]]", // Trocar pelo domínio real
};

const cleanPhone = CONTACT.whatsapp.replace(/\D/g, "");

export const waLink = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(CONTACT.whatsappText)}`;

export const hasRealEmail = !CONTACT.email.includes("[[") && CONTACT.email.includes("@");
export const hasRealDomain = !CONTACT.domain.includes("[[") && CONTACT.domain.trim().length > 0;
