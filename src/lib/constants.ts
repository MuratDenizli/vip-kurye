export const SITE_CONFIG = {
  name: "VIP Motorlu Kurye",
  baseUrl: "https://www.anindago.com",
  phone: "+90 530 154 8425",
  whatsappNumber: "905301548425",
  email: "berkekarali34@gmail.com",
  address: {
    street:
      "İstiklal Mah. Alemdağ Cad. No:186 Solakoğlu-2 İş Merkezi Kat:7 Daire:27",
    district: "Ümraniye",
    city: "Istanbul",
    postalCode: "34762",
  },
  coordinates: {
    lat: 41.0602,
    lng: 28.9877,
  },
  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
  },
  workingHours: "7/24",
} as const;

export function getWhatsAppUrl(message?: string): string {
  const baseUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}`;
  if (message) {
    return `${baseUrl}?text=${encodeURIComponent(message)}`;
  }
  return baseUrl;
}

export const WHATSAPP_MESSAGES = {
  default: "Merhaba, kurye hizmeti hakkinda bilgi almak istiyorum.",
  vipKurye: "Merhaba, VIP kurye hizmeti icin fiyat bilgisi almak istiyorum.",
  acilKurye:
    "Merhaba, acil kurye gondermek istiyorum. Detaylari paylasabilir miyim?",
  geceKurye: "Merhaba, gece kurye hizmetiniz hakkinda bilgi almak istiyorum.",
  motoKurye: "Merhaba, moto kurye hizmeti icin fiyat bilgisi almak istiyorum.",
  sehirlerArasi: "Merhaba, sehirler arasi kurye gondermek istiyorum.",
} as const;
