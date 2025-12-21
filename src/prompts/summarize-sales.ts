import { z } from "zod";
import { type InferSchema, type PromptMetadata } from "xmcp";

// Define the schema for prompt parameters
export const schema = {
  includeRecommendations: z
    .boolean()
    .default(true)
    .describe("ต้องการวิเคราะห์และให้คำแนะนำเพิ่มเติมหรือไม่"),
};

// Define prompt metadata
export const metadata: PromptMetadata = {
  name: "summarize-sales",
  title: "สรุปยอดขายประจำวัน",
  description:
    "สรุปยอดขายประจำวันจากข้อมูลจริง พร้อมการวิเคราะห์แนวโน้ม และคำแนะนำ (ถ้าระบุ)",
  role: "user",
};

// Prompt implementation
export default function summarizeSales(
  { includeRecommendations }: InferSchema<typeof schema>
) {
  return {
    type: "text",
    text: `
          คุณมีหน้าที่สรุปยอดขายประจำวันจากข้อมูลจริงเท่านั้น
          ห้ามเดาหรือสร้างข้อมูลขึ้นเองโดยเด็ดขาด

          ขั้นตอนการทำงาน (ต้องทำตามลำดับ):

          1. อ่านคู่มือ "รายงานการขายประจำวัน"
            จาก Resources: docs://sales-report-guid
            เพื่อเข้าใจนิยามของ รายได้ ต้นทุน และกำไร

          2. เรียกใช้เครื่องมือ get_today_sales
            เพื่อดึงข้อมูล:
            - จำนวนออเดอร์
            - รายได้รวม
            - ต้นทุนรวม
            - กำไรสุทธิ

          3. แสดงผลลัพธ์ในรูปแบบต่อไปนี้เท่านั้น:

          สรุปยอดขายประจำวันนี้
          วันที่: <วัน/เดือน/ปี>

          - จำนวนออเดอร์: <number> รายการ
          - รายได้รวม: <number> บาท
          - ต้นทุนรวม: <number> บาท
          - กำไรสุทธิ: <number> บาท
          - อัตรากำไร: <เปอร์เซ็นต์>

          4. วิเคราะห์ผลลัพธ์จากตัวเลขที่ได้
          ${includeRecommendations
                  ? "- พร้อมให้ข้อเสนอแนะเชิงธุรกิจที่สอดคล้องกับข้อมูล"
                  : "- โดยไม่ต้องให้ข้อเสนอแนะเพิ่มเติม"}

          เงื่อนไขสำคัญ:
          - หากข้อมูลจากเครื่องมือไม่ครบ ให้ระบุว่า “ข้อมูลไม่เพียงพอ”
          - ใช้ภาษาไทยทั้งหมด
          - เขียนให้กระชับ ชัดเจน และอ่านง่าย
    `.trim(),
  };
}
