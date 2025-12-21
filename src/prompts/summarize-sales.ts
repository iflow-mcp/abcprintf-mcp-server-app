import { z } from "zod";
import { type InferSchema, type PromptMetadata } from "xmcp";

// Define the schema for prompt parameters
export const schema = {
  includeRecommendations: z.boolean().describe("ต้องการวิเคราะห์และให้คำแนะนำหรือไม่ (default: true)"),
};

// Define prompt metadata
export const metadata: PromptMetadata = {
  name: "summarize-sales",
  title: "สรุปยอดขาย",
  description: "สร้างสรุปยอดขาย พร้อมทั้งวิเคราะห์แนวโน้มและให้คำแนะนำ",
  role: "user",
};

// Prompt implementation
export default function summarizeSales({ includeRecommendations = true }: InferSchema<typeof schema>) {
  return {
    type: "text",
    text: `คุณมีหน้าที่สรุปยอดขาย พร้อมทั้งวิเคราะห์แนวโน้มและให้คำแนะนำ
    
        1. ให้อ่านคู่มือรายงานการขายประจำวัน (docs://sales-report-guid) จาก Resources ก่อนเสมอ เพื่อเข้าใจเกณฑ์การประเมิน

        2. ให้เรียกใช้เครื่องมือ get_today_sales เพื่ีอดึงยอดขาย จำนวน order กำไร
        
        3. สรุปยอดขายประจำวันนี้
            วันที่: [วัน/เดือน/ปี]
            จำนวนออเดอร์: xx รายการ
            รายได้รวม: xx บาท
            ต้นทุนรวม: xx บาท
            กำไรสุทธิ: xx บาท
            อัตรากำไร: xx
        
        4. ให้วิเคราะห์ ${includeRecommendations ? "และให้คำแนะนำ" : ""}
    `
  }
}
