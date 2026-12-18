#!/usr/bin/env python3
"""Python runner and input validator for vn-hop-dong-cong-chung-uy-quyen-tai-san."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
