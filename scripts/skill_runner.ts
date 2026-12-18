import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "510",
  "slug": "vn-hop-dong-cong-chung-uy-quyen-tai-san",
  "title": "Chuẩn bị Hồ sơ và Dự thảo Hợp đồng Công chứng Ủy quyền, Mua bán, Thuê Tài sản",
  "description": "Hướng dẫn lập bộ hồ sơ và dự thảo hợp đồng công chứng (ủy quyền cá nhân/doanh nghiệp, mua bán, thuê dài hạn, chuyển nhượng tài sản) đúng quy định Luật Công chứng.",
  "category": "Văn bản Hành chính NĐ 30/2020, Hợp đồng & Thủ tục Hành chính",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Loại giao dịch công chứng",
      "detail": "Hợp đồng ủy quyền, mua bán, cho thuê, thế chấp hoặc di chúc/thừa kế."
    },
    {
      "field": "Giấy tờ nhân thân & Tài sản",
      "detail": "CCCD/VNeID, đăng ký kết hôn/xác nhận độc thân, Giấy chứng nhận quyền sở hữu."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Kiểm tra thành phần hồ sơ nhân thân và tài sản",
      "actions": [
        "Xác minh tình trạng hôn nhân để xác định tài sản chung hay tài sản riêng.",
        "Kiểm tra tài sản có đang bị thế chấp, kê biên hay tranh chấp hay không."
      ]
    },
    {
      "stepTitle": "Soạn dự thảo hợp đồng và thực hiện công chứng",
      "actions": [
        "Soạn rõ phạm vi ủy quyền, thời hạn ủy quyền, quyền và nghĩa vụ các bên theo khổ A4 chuẩn.",
        "Nộp hồ sơ tại tổ chức hành nghề công chứng và ký trực tiếp trước mặt công chứng viên."
      ]
    }
  ],
  "rules": [
    "Hợp đồng chuyển nhượng quyền sử dụng đất, nhà ở bắt buộc phải công chứng/chứng thực theo luật định.",
    "Người được ủy quyền không được vượt quá phạm vi ghi trong hợp đồng ủy quyền."
  ],
  "pitfalls": [
    "Thiếu chữ ký đồng ý của vợ/chồng đối với tài sản chung trong thời kỳ hôn nhân.",
    "Ghi phạm vi ủy quyền chung chung khiến cơ quan tiếp nhận từ chối giải quyết."
  ],
  "checklist": [
    "Checklist đầy đủ giấy tờ gốc mang đi công chứng",
    "Bản dự thảo hợp đồng ủy quyền/giao dịch rõ ràng, đúng pháp luật"
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
