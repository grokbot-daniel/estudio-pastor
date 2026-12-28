/** Convierte un teléfono visible en un enlace tel: con solo dígitos y el + inicial. */
export function enlaceTelefono(telefono) {
  const texto = String(telefono).trim();
  const digitos = texto.replace(/\D/g, '');
  return texto.startsWith('+') ? `tel:+${digitos}` : `tel:${digitos}`;
}
