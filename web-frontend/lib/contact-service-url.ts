type ContactServiceLinkFields = {
  waNumber: string;
  waMessage: string;
};

export function getContactServiceUrl(service: ContactServiceLinkFields) {
  if (/^(https?:|mailto:|tel:)/i.test(service.waMessage)) {
    return service.waMessage;
  }

  if (service.waNumber) {
    return `https://wa.me/${encodeURIComponent(service.waNumber)}?text=${encodeURIComponent(service.waMessage)}`;
  }

  return "";
}
