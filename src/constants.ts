export const CLINIC_PHONE = "+917869333957";
export const WHATSAPP_MESSAGE = "Hi Supreme Dental Care & Implant Centre, I would like to book an appointment for a dental consultation.";

export const getWhatsAppLink = (message = WHATSAPP_MESSAGE) => {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${CLINIC_PHONE.replace('+', '')}?text=${encodedMessage}`;
};
