#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
