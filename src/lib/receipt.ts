import jsPDF from "jspdf";
import type { CartLine, OrderType } from "@/types";
import { naira } from "./format";

interface ReceiptArgs {
  orderRef: string;
  lines: CartLine[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  orderType: OrderType;
  customer: { name: string; phone: string; address?: string };
}

export function generateReceiptPDF(a: ReceiptArgs) {
  const doc = new jsPDF({ unit: "pt", format: "a5" });
  const w = doc.internal.pageSize.getWidth();
  let y = 40;

  doc.setFont("helvetica", "bold");
  doc.setTextColor(255, 107, 0);
  doc.setFontSize(24);
  doc.text("QuickBite", w / 2, y, { align: "center" });
  y += 18;

  doc.setFont("helvetica", "normal");
  doc.setTextColor(80, 80, 80);
  doc.setFontSize(9);
  doc.text("Lagos, Nigeria · +234 801 234 5678", w / 2, y, { align: "center" });
  y += 24;

  doc.setDrawColor(240, 230, 223);
  doc.line(30, y, w - 30, y);
  y += 20;

  doc.setTextColor(26, 10, 0);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text(`Receipt ${a.orderRef}`, 30, y);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text(new Date().toLocaleString("en-NG"), w - 30, y, { align: "right" });
  y += 18;

  doc.text(`${a.customer.name} · ${a.customer.phone}`, 30, y);
  y += 12;
  if (a.customer.address) {
    doc.text(a.customer.address, 30, y, { maxWidth: w - 60 });
    y += 14;
  }
  doc.text(`Type: ${a.orderType.toUpperCase()}`, 30, y);
  y += 16;

  doc.line(30, y, w - 30, y);
  y += 14;

  doc.setFont("helvetica", "bold");
  doc.text("Item", 30, y);
  doc.text("Qty", w - 130, y);
  doc.text("Total", w - 30, y, { align: "right" });
  y += 12;
  doc.setFont("helvetica", "normal");

  a.lines.forEach((l) => {
    doc.text(`${l.name} (${l.size})`, 30, y, { maxWidth: w - 180 });
    doc.text(String(l.qty), w - 130, y);
    doc.text(naira(l.unitPrice * l.qty), w - 30, y, { align: "right" });
    y += 14;
  });

  y += 4;
  doc.line(30, y, w - 30, y);
  y += 14;

  doc.text("Subtotal", 30, y);
  doc.text(naira(a.subtotal), w - 30, y, { align: "right" });
  y += 12;
  doc.text("Delivery fee", 30, y);
  doc.text(naira(a.deliveryFee), w - 30, y, { align: "right" });
  y += 14;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("Total", 30, y);
  doc.text(naira(a.total), w - 30, y, { align: "right" });
  y += 24;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(120, 120, 120);
  doc.text("Payment method: WhatsApp Order", 30, y);
  y += 24;

  doc.setTextColor(255, 107, 0);
  doc.setFont("helvetica", "bold");
  doc.text("Thank you for ordering with QuickBite! 🧡", w / 2, y, { align: "center" });
  y += 12;
  doc.setTextColor(120, 120, 120);
  doc.setFont("helvetica", "normal");
  doc.text("Reorder anytime at our website.", w / 2, y, { align: "center" });

  doc.save(`${a.orderRef}.pdf`);
}
