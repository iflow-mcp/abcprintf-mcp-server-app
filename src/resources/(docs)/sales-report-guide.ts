import { type ResourceMetadata } from "xmcp";

export const metadata: ResourceMetadata = {
  name: "sales-report-guide",
  title: "คู่มือรายงานการขายประจำวัน",
  description: "เอกสารคู่มือสำหรับการรายงานการขายประจำวัน",
  mimeType: "text/markdown"
};

export default function handler() {
  return `
  # คู่มือพนักงาน ระบบ e-Office

  ## เกณฑ์ประเมินผลประกอบการ
  ถ้า อัตรากำไร มากกว่า 40% ให้ประเมินว่า "ดีมาก"
  `;
}