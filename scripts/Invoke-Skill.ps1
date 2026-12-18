<#
.SYNOPSIS
PowerShell runner for standalone skill repository vn-hop-dong-cong-chung-uy-quyen-tai-san.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal', 'Playbook')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/vn-hop-dong-cong-chung-uy-quyen-tai-san'
)

$ErrorActionPreference = 'Stop'
$SkillId = '510'
$SkillSlug = 'vn-hop-dong-cong-chung-uy-quyen-tai-san'
$RepoUrl = 'https://github.com/vbc-official/vn-hop-dong-cong-chung-uy-quyen-tai-san.git'

$RequiredInputs = @(
    @{ Field = 'Loại giao dịch công chứng'; Detail = 'Hợp đồng ủy quyền, mua bán, cho thuê, thế chấp hoặc di chúc/thừa kế.' },
    @{ Field = 'Giấy tờ nhân thân & Tài sản'; Detail = 'CCCD/VNeID, đăng ký kết hôn/xác nhận độc thân, Giấy chứng nhận quyền sở hữu.' }
)
$Checklist = @(
    'Checklist đầy đủ giấy tờ gốc mang đi công chứng',
    'Bản dự thảo hợp đồng ủy quyền/giao dịch rõ ràng, đúng pháp luật'
)

$WorkflowSteps = @(
    @{ Step = 'Kiểm tra thành phần hồ sơ nhân thân và tài sản'; Actions = @('Xác minh tình trạng hôn nhân để xác định tài sản chung hay tài sản riêng.', 'Kiểm tra tài sản có đang bị thế chấp, kê biên hay tranh chấp hay không.') },
    @{ Step = 'Soạn dự thảo hợp đồng và thực hiện công chứng'; Actions = @('Soạn rõ phạm vi ủy quyền, thời hạn ủy quyền, quyền và nghĩa vụ các bên theo khổ A4 chuẩn.', 'Nộp hồ sơ tại tổ chức hành nghề công chứng và ký trực tiếp trước mặt công chứng viên.') }
)
$Rules = @(
    'Hợp đồng chuyển nhượng quyền sử dụng đất, nhà ở bắt buộc phải công chứng/chứng thực theo luật định.',
    'Người được ủy quyền không được vượt quá phạm vi ghi trong hợp đồng ủy quyền.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Chuẩn bị Hồ sơ và Dự thảo Hợp đồng Công chứng Ủy quyền, Mua bán, Thuê Tài sản'
            Category = 'Văn bản Hành chính NĐ 30/2020, Hợp đồng & Thủ tục Hành chính'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Playbook' {
        Write-Output "Playbook for $SkillSlug ($SkillId)"
        for ($i = 0; $i -lt $WorkflowSteps.Count; $i++) {
            Write-Output ("{0}. {1}" -f ($i + 1), $WorkflowSteps[$i].Step)
            foreach ($act in $WorkflowSteps[$i].Actions) { Write-Output "   - $act" }
        }
        Write-Output "Rules:"
        foreach ($r in $Rules) { Write-Output "  * $r" }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
