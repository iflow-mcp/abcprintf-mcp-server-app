import { type ResourceMetadata } from "xmcp";

export const metadata: ResourceMetadata = {
  name: "employee-manual",
  title: "คู่มือพนักงาน",
  description: "เอกสารคู่มือสำหรับพนักงาน",
  mimeType: "text/markdown"
};

export default function handler() {
  return `
  # คู่มือรายงานการขายประจำวัน ระบบ e-Office

  ## เข้าสู่ระบบไม่ได้ ทำอย่างไหร่
  **แก้ไข**
  1. ตรวจสอบรหัสผู้ใช้งานและรหัสผ่านใหม่อีกครั้ง
  2. ติดต่อฝ่าย IT เพื่อรีเซ็ตรหัสผ่าน
  `;
}