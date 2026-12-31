# AI 生成 / AI 辅助标注 · handdrawn 风格样 v1

日期：2026-12-30（America/Los_Angeles）
范围：`/workspace/game-studio/vfx-lib/assets/sprites/handdrawn/`

| 文件 | 标注 | 工具 | 处理步骤 |
|---|---|---|---|
| `_src/ai_lightning_key.jpg` | **AI 生成** | GenerateImage（图像生成） | 用文字提示生成一张竖向卡通锯齿闪电：水粉绘本风，粗细有变化，暖白芯，淡紫与天蓝柔和外缘，纯黑背景。没有使用任何参考图，没有人物、文字或 logo。 |
| `_src/ai_sparkle_stars.jpg` | **AI 生成** | GenerateImage（图像生成） | 用文字提示生成一张星星素材页：多个分开摆放的四角、八角卡通星，暖金、淡粉、白色，水粉笔触，另有小圆光点，纯黑背景。没有使用参考图。 |
| `_src/ai_lightning_keyed.png` | AI 辅助（由上图处理） | Python / Pillow / NumPy（`_src/extract.py`） | 按亮度从纯黑背景抠出透明通道，并把半透明边缘的颜色还原为直通 alpha（straight alpha），避免黑边。 |
| `_src/ai_sparkle_stars_keyed.png` | AI 辅助（由上图处理） | 同上 | 同上抠图；再用连通区域找出每颗星星和小光点，供合成时单独取用。 |
| `lightning.png` | **AI 辅助** | Python / Pillow / NumPy（`_src/build_lightning.py`） | 用抠好的 AI 闪电作为主体笔触，用 AI 星星页里的白色四角星、金色四角星和小光点做点缀。在 4 倍分辨率下逐帧合成 64 帧：预兆（顶部柔光 + 小星 + 光点）、从上往下揭示的劈下、亮度与粗细起伏加轻微抖动的闪烁、底部金色落点星、消散时闪电淡出并散成小星和光点。然后缩小到每帧 128×128，拼成 8×8 网格。四周加了软边距，保证不超出单帧边界。没有手工逐帧绘制。 |
| `sparkle_burst.png` | **AI 辅助** | Python / Pillow / NumPy（`_src/build_sparkle.py`） | 从 AI 星星页取出 9 颗四角/八角星和 3 种小光点，在 4 倍分辨率下逐帧合成 64 帧：中心小星起势、暖白中心闪光、星星放大爆开并带过冲、向外飞散成环、旋转与闪烁、逐个缩小淡出。然后缩小到每帧 128×128，拼成 8×8 网格，并加软边距。 |
| `lightning.json` / `sparkle_burst.json` | 说明文件 | 手写 | 记录帧信息、节奏分段和来源，`source` 为 `handdrawn-ai-assisted`。 |
| `lightning_preview.gif` / `sparkle_burst_preview.gif` | AI 辅助（由上面的精灵表导出） | Python / Pillow | 把 64 帧按 30 fps 播放，左边深色背景、右边浅色背景，结尾停顿约 0.6 秒后循环。GIF 只有 256 色，预览会有轻微色带，以 PNG 为准。 |
| `PREVIEW_HANDDRAWN_V1.png` | AI 辅助（由上面的精灵表导出） | Python / Pillow | 两张效果各取 6 个关键帧，分别放在深色和浅色背景上，每格左边是 vinish.dev 原版，右边是手绘版。vinish 原版只用于对比，没有被修改。 |

说明：
- 风格依据（只读）：`PROJECT.md`、`SERIES-BIBLE.md`、`sky-island-builder/art/concept/STYLE-BIBLE-v01.md`。只参考了文字描述的画风和配色，没有把任何参考图喂给生成工具。
- 这些图目前是风格样，尚未进入运行包。

---

## v2 更新（2026-12-30）

v1 版本的文件备份在 `_src/v1_backup/`。

| 文件 | 标注 | 工具 | 来源与修改内容 |
|---|---|---|---|
| `sparkle_burst.png` | AI 辅助 | Python / Pillow / NumPy（`_src/build_sparkle.py`） | 素材仍是 v1 的 AI 星星页 `_src/ai_sparkle_stars.jpg`，没有新生成。修改：① 中心大星缩小，所有帧中单颗星的最大外接尺寸降到最大 48px（第 7 帧；第 8 帧为 46px；上限 51px）。测量方法：每颗星单独渲染并旋转后缩到 128，取外接框较长边；② 周围星星提前出现，起始半径加大，从第 8 帧起继续向外散开，解决第 8–12 帧挤在中心的问题。 |
| `lightning.png` | AI 辅助 | Python / Pillow / NumPy（`_src/build_lightning.py`） | 素材仍是 v1 的 `_src/ai_lightning_key.jpg` 和星星页。修改：① 第 20–41 帧明暗起伏加大，暗帧整体不透明度和亮度降到约 30%（最暗的第 21 帧不透明度约 31%），落点金色星同步变暗；② 第 0–11 帧预兆的光团、小星和光点外围，加一圈约 2.5px（@128）的半透明深紫描边 #4a3a7a。没有加分叉。 |
| `_src/ai_magic_aura.jpg` | **AI 生成** | GenerateImage | 文字生成的水粉绘本风光环：圆环上有手绘星星、小光点、花瓣状光斑，颜色为淡紫、暖金、天蓝，纯黑背景。没有参考图，没有文字、人物或 logo。 |
| `_src/ai_magic_aura_keyed.png` | AI 辅助 | Python / NumPy（`_src/extract_v2.py`） | 从纯黑背景抠出透明通道，直通 alpha。 |
| `magic_aura.png` | **AI 辅助** | Python / Pillow / NumPy（`_src/build_aura.py`） | 把 AI 光环先在圆形状态下旋转（每 64 帧转一整圈），再纵向压到 62% 成为固定朝向的椭圆；叠加呼吸（大小 ±3.5%、透明度起伏，每循环两次）、淡紫柔和外光，以及 6 个跟随旋转闪烁的小光点（取自星星页）。循环首尾无缝。 |
| `_src/ai_shockwave_parts.jpg` | **AI 生成** | GenerateImage | 文字生成的素材：一颗水粉五角星、一个水粉笔触圆环、几颗小星和小圆点，纯黑背景。没有参考图，没有文字、人物或 logo。 |
| `_src/ai_shockwave_parts_keyed.png` | AI 辅助 | Python / NumPy（`_src/extract_v2.py`） | 同上抠图。 |
| `shockwave.png` | **AI 辅助** | Python / Pillow / NumPy（`_src/build_shockwave.py`） | 中心用 AI 五角星做闪光（放大后缩小淡出）；冲击环用 AI 笔触圆环放大扩散，并叠一圈较淡、旋转过的副环；随扩散用腐蚀让环变细、透明度降低；环边放 AI 小星、星星页里的白色四角星和小光点作为碎屑。最大扩散范围限制在单帧内。 |
| 4 份 JSON、4 个 GIF、`PREVIEW_HANDDRAWN_V2.png` | AI 辅助（导出） | Python / Pillow（`_src/export_meta.py`） | 由上述精灵表导出。GIF 左深右浅两种背景。对比图中每格左边是 vinish 原版，只作对照，没有修改。 |

---

## v2.1 修正（2026-12-30）

本轮没有新生成 AI 图像，全部沿用之前的 AI 素材，用 Python / Pillow / NumPy 重新合成。v2 的文件备份在 `_src/v2_backup/`。

| 文件 | 标注 | 工具与修改内容 |
|---|---|---|
| `lightning.png` | AI 辅助 | `_src/build_lightning.py`：取消闪烁时压暗 RGB 的处理。先按完整颜色合成闪电与外发光，再只降低 alpha，暗帧 alpha 为 31%，颜色保持暖白、淡紫、天蓝。总帧数仍为 64，第 20 帧保持全亮，第 21、22 帧为过渡（约 77%、54%），第 23 帧降到 31%。三次闪烁的暗帧现为第 23、30、36 帧。消散阶段同样只降低 alpha。 |
| `shockwave.png` | AI 辅助 | `_src/build_shockwave.py`：中心五角星换成 `_src/ai_sparkle_stars.jpg` 中的金色八角星，实测最大外接框 46px。环边原有的五角星碎屑也统一换成同一素材页的四角星和八角星。冲击环仍来自 `_src/ai_shockwave_parts.jpg`。 |
| `magic_aura.png` | AI 辅助 | `_src/build_aura.py`：增加固定在画面空间中的透视变形，前沿（下）稍亮、稍粗、稍宽，后沿（上）稍淡、稍细、稍窄。变形不随时间变化，循环仍无缝。 |
| 上述 3 张的 JSON 和 GIF、`PREVIEW_HANDDRAWN_V2.png` | AI 辅助（导出） | `_src/export_v21.py` 更新说明并重新导出。对比图覆盖原文件。 `_src/export_meta.py` 是 v2 时期的导出脚本，不要再直接运行，否则会覆盖 v2.1 的 JSON 说明。 |
| `sparkle_burst` 相关文件 | 未改动 | 本轮保持 v2 原样。 |
