#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="510"
SKILL_SLUG="vn-hop-dong-cong-chung-uy-quyen-tai-san"
REPO_URL="https://github.com/vbc-official/vn-hop-dong-cong-chung-uy-quyen-tai-san.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Loại giao dịch công chứng" "Hợp đồng ủy quyền, mua bán, cho thuê, thế chấp hoặc di chúc/thừa kế."
  printf '  - %s: %s\n' "Giấy tờ nhân thân & Tài sản" "CCCD/VNeID, đăng ký kết hôn/xác nhận độc thân, Giấy chứng nhận quyền sở hữu."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Checklist đầy đủ giấy tờ gốc mang đi công chứng"
  printf '%s\n' "2. [ ] Bản dự thảo hợp đồng ủy quyền/giao dịch rõ ràng, đúng pháp luật"
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
