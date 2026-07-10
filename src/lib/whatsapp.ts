import type { CartLine, OrderType } from "@/types";
import { naira } from "./format";

interface BuildArgs {
  orderRef: string;
  lines: CartLine[];
  subtotal: number;
  orderType: OrderType;
  customer: { name: string; phone: string; address?: string; table?: string; time?: string; notes?: string };
}

export function buildOrderMessage({ orderRef, lines, subtotal, orderType, customer }: BuildArgs) {
  const typeLabel = orderType === "delivery" ? "Delivery" : orderType === "dinein" ? "Dine-In" : "Pickup";
  const itemLines = lines
    .map((l, i) => {
      const base = `${i + 1}. ${l.name} (${l.size}) x${l.qty} — ${naira(l.unitPrice * l.qty)}`;
      return l.notes ? `${base}\n   📝 ${l.notes}` : base;
    })
    .join("\n");

  const details: string[] = [`👤 Name: ${customer.name}`, `📞 Phone: ${customer.phone}`];
  if (orderType === "delivery" && customer.address) details.push(`📍 Address: ${customer.address}`);
  if (orderType === "dinein" && customer.table) details.push(`🍽️ Table pref: ${customer.table}`);
  if (orderType === "pickup" && customer.time) details.push(`🕐 Pickup: ${customer.time}`);
  if (customer.notes) details.push(`📝 Note: ${customer.notes}`);

  const time = new Date().toLocaleTimeString("en-NG", { hour: "2-digit", minute: "2-digit" });

  return `Hello QuickBite! 👋

🔖 Order Ref: ${orderRef}

📋 MY ORDER:
${itemLines}

💰 Subtotal: ${naira(subtotal)}
🚚 Order Type: ${typeLabel}
${details.join("\n")}
🕐 Time: ${time}

Please confirm my order. Thank you! 😊`;
}

export function buildReservationMessage(data: {
  ref: string; name: string; phone: string; email?: string;
  date: string; time: string; guests: number; requests?: string;
}) {
  return `Hello QuickBite! 📅

I'd like to reserve a table.

🔖 Ref: ${data.ref}
👤 Name: ${data.name}
📞 Phone: ${data.phone}${data.email ? `\n📧 Email: ${data.email}` : ""}
📅 Date: ${data.date}
🕐 Time: ${data.time}
👥 Guests: ${data.guests}${data.requests ? `\n📝 Requests: ${data.requests}` : ""}

Please confirm. Thank you!`;
}

export function buildCateringMessage(data: {
  ref: string; name: string; phone: string; email?: string;
  eventType: string; date: string; guests: number; budget: string;
  menu: string; address: string; notes?: string;
}) {
  return `Hello QuickBite! 🍱

Catering request:

🔖 Ref: ${data.ref}
👤 ${data.name} · 📞 ${data.phone}${data.email ? ` · 📧 ${data.email}` : ""}
🎉 Event: ${data.eventType}
📅 Date: ${data.date}
👥 Guests: ${data.guests}
💰 Budget: ${data.budget}
📍 ${data.address}

🍽️ Preferred menu:
${data.menu}${data.notes ? `\n\n📝 ${data.notes}` : ""}

Please get back to me. Thanks!`;
}
