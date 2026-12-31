# vfx-lib 精灵表许可证清单（LICENSES）

核实日期：2026-12-30（America/Los_Angeles）
核实方式：逐个打开来源分类页，确认页面上的许可证标注和指向 Creative Commons 的链接；同时保存了页面快照，放在 `_source/pages/`。

## 来源 1：vinish-dev

| 项目 | 内容 |
|---|---|
| sourceId | `vinish-dev` |
| 素材库 | vinish.dev Free VFX Sprite Sheets |
| 作者 | vinish.dev（网站条款页写明网站内容归 Vinish Kapoor 所有） |
| 来源链接 | https://vinish.dev/free-vfx |
| 许可证 | Creative Commons Attribution 4.0 International（CC BY 4.0） |
| 许可证链接 | https://creativecommons.org/licenses/by/4.0/ |
| 可否商用 | 可以。分类页写明 “free for personal and commercial projects under CC BY 4.0”，并允许修改（“change them”） |
| 是否需要署名 | 需要 |
| 核实页面 | https://vinish.dev/free-vfx/magic-and-spells 、/cartoon-fx 、/fire-and-flames 、/lightning-and-electricity 、/hit-flashes-and-impacts 、/rain-and-snow-overlays 、/teleport-and-spawn （均在 https://vinish.dev/free-vfx/ 下）。每个页面都标有 “CC BY 4.0”，并链接到 creativecommons.org/licenses/by/4.0/ |

**署名文字（可直接复制到游戏 credits）：**

```
VFX by vinish.dev (https://vinish.dev/free-vfx), CC BY 4.0
```

如果以后修改了素材（改色、调速、裁切等），按 CC BY 的要求在署名后注明改动，例如 “VFX by vinish.dev (https://vinish.dev/free-vfx), CC BY 4.0 (modified)”。

### 采用的素材

| 交付文件 | 效果 | 原素材名 | 分类页 | 修改 |
|---|---|---|---|---|
| magic_aura.png | 魔法光环 | Magic Spell Circle Loop（spell_circle_loop） | magic-and-spells | 无，只改了文件名 |
| sparkle_burst.png | 闪光星芒爆发 | Magic Sparkle Burst（magic_sparkle_burst） | magic-and-spells | 无，只改了文件名 |
| heal_sparkles.png | 治愈光点 | Healing Aura Loop（heal_aura_loop） | magic-and-spells | 无，只改了文件名 |
| sakura_petals.png | 樱花花瓣 | Falling Petals Loop（falling_petals_loop） | rain-and-snow-overlays | 无，只改了文件名 |
| smoke_puff.png | 烟尘 | Cartoon Spawn Poof（cartoon_poof） | teleport-and-spawn | 无，只改了文件名 |
| water_splash.png | 水花 | Toon Water Splash（toon_water_splash） | cartoon-fx | 无，只改了文件名 |
| fire.png | 火焰 | Cartoon Fire Loop（cartoon_fire_loop） | fire-and-flames | 无，只改了文件名 |
| lightning.png | 雷电 | Lightning Strike（lightning_bolt） | lightning-and-electricity | 无，只改了文件名 |
| levelup_pillar.png | 升级光柱 | Level-Up Light Pillar（level_up_pillar） | magic-and-spells | 无，只改了文件名 |
| shockwave.png | 冲击波 | Hit Flash and Impact Ring（impact_ring） | hit-flashes-and-impacts | 无，只改了文件名 |

下载的是 1024 px 版本（每帧 128×128，8×8 网格，64 帧）。原始文件和原站的预设 JSON 保存在 `_source/vinish-dev/`，交付的 PNG 与原始文件逐字节一致（sha256 相同）。

### 需要注意的地方

1. **风格不是手绘。** vinish.dev 在总览页写明，所有效果都是 “rendered by vinish.dev's own code”，即用程序化噪声和粒子渲染生成，没有使用 AI 生成器。其中 Cartoon / Toon 系列（火焰、水花、烟尘）是平涂卡通风格，但并不是人工手绘。魔法光环、星芒、治愈、升级光柱、冲击波偏发光渲染风；雷电偏写实。
2. **网站通用条款与素材页的关系。** https://vinish.dev/terms 第 3 条写的是，除非另有说明，网站的图片和图形归 Vinish Kapoor 所有。VFX 分类页明确把这些精灵表标为 CC BY 4.0，属于“另有说明”，所以按 CC BY 4.0 处理。不过这一点依赖页面上的标注，建议保留 `_source/pages/` 里的快照作为凭证。
3. CC BY 4.0 不传染，不要求衍生作品使用相同许可证。

## 评估过但没有采用的来源

| 来源 | 许可证 | 结论 |
|---|---|---|
| KanaWorks SAKUGA VFX（https://github.com/kanaworksai-hue/kanaworks-sakuga-vfx ，许可证全文 LICENSE.md） | 自定义的 “KanaWorks_AI VFX Asset License 1.0”，不是 CC 或开源许可证 | **未采用。** 年总收入（含关联方）低于 100 万美元时可以免费商用，必须署名 `VFX: KanaWorks_AI (@KanaWorks_AI)`；达到 100 万美元后需要另行取得授权。另外禁止把素材本身当作素材包再分发。它有收入门槛，而且共用特效库本身接近“素材集合”，存在被认定为再分发的风险。风格是动漫手绘风，偏战斗向。如果 EON 或用户愿意接受这些条件，可以作为手绘风的备选。快照：`_source/pages/sakuga-LICENSE.md` |
| ParticleFX Studio（https://particlefx.studio ，有樱花、卡通系列） | 网站条款：可用于商业游戏，不需要署名，但不得把素材库本身作为特效包再分发 | **未采用。** 下载需要注册免费账号并登录，每月有下载数量限制，我没有注册账号。条款里还有“不得作为特效包再分发”的限制，放进共用特效库是否算违反，需要判断。快照：`_source/pages/particlefx-terms.html` |
| Kenney Particle Pack（https://kenney.nl/assets/particle-pack） | CC0 | 未采用。它是单张粒子贴图，不是逐帧动画精灵表 |
| OpenGameArt “Spell Animation Effects Pack 1” | CC BY-SA 3.0 | 未采用。SA 传染条款，而且是偏像素的早期作品 |
| OpenGameArt “2D Spell Effects”（Mikodrak） | CC0 | 未采用。作者说明是用 Blender 粒子加 After Effects 制作的，偏写实发光，不是卡通风格 |
| OpenGameArt “Fire Smoke Animations”（Reactorcore） | CC0 | 未采用。像素风 |
