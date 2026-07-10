export const naira = (n: number) =>
  "₦" + n.toLocaleString("en-NG", { maximumFractionDigits: 0 });

export const generateOrderRef = () => {
  const year = new Date().getFullYear();
  const n = Math.floor(1000 + Math.random() * 9000);
  return `QB-${year}-${n}`;
};

export const WHATSAPP_NUMBER = "2348012345678"; // configurable via admin later

export function openWhatsApp(text: string, number = WHATSAPP_NUMBER) {
  const url = `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}
