export function formatPhone(value = "") {
  let v = value.replace(/\D/g, "").slice(0, 11);

  v = v.replace(/^(\d{2})(\d)/g, "($1) $2");
  v = v.replace(/(\d)(\d{4})$/, "$1-$2");

  return v;
}
