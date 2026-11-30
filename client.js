window.__ModuleLoader__.load({
  id: '@local/dsh-mc-skin',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    /* ── 配色 ────────────────────────────────────────────────────────────
     * light = 白天的 Overworld，dark = 夜间的 Overworld。
     * overrideTokens 只接受行内 token，不能覆盖 --dsw-static-*，所以这里全给字面色值。 */
    const PALETTE = {
      '--dsw-alias-bg-base': { light: '#c6c6c6', dark: '#1b1b1b' },
      '--dsw-alias-bg-layer-1': { light: '#d4d4d4', dark: '#2b2b2b' },
      '--dsw-alias-bg-layer-2': { light: '#c6c6c6', dark: '#232323' },
      '--dsw-alias-bg-layer-3': { light: '#d9d9d9', dark: '#303030' },
      '--dsw-alias-bg-overlay': { light: '#dadada', dark: '#3a3a3a' },
      '--dsw-alias-bg-module-platform': { light: '#bfbfbf', dark: '#333333' },
      '--dsw-alias-interactive-bg-hover': { light: '#a8b86a2e', dark: '#7fd44a1f' },
      '--dsw-alias-border-l1': { light: '#3a3a3a', dark: '#000000' },
      '--dsw-alias-border-l2': { light: '#3a3a3a', dark: '#000000' },
      '--dsw-alias-border-l3': { light: '#555555', dark: '#000000' },
      '--dsw-alias-border-l4': { light: '#555555', dark: '#111111' },
      '--dsw-alias-brand-primary': { light: '#3f7a1f', dark: '#6fbf3a' },
      '--dsw-alias-label-primary': { light: '#1d1d1d', dark: '#f0f0f0' },
      '--dsw-alias-label-secondary': { light: '#2f2f2f', dark: '#c4c4c4' },
      '--dsw-alias-label-tertiary': { light: '#4a4a4a', dark: '#a3a3a3' },
      '--dsw-alias-label-caption': { light: '#5c5c5c', dark: '#8d8d8d' },
      '--dsw-alias-link': { light: '#2f6fd0', dark: '#7cb0ff' },
      '--dsw-alias-markdown-code-block': { light: '#1b1b1b', dark: '#121212' },
      '--dsw-alias-state-success-primary': { light: '#3f7a1f', dark: '#6fbf3a' },
      '--dsw-alias-state-warn-primary': { light: '#a07000', dark: '#f5c542' },
      '--dsw-alias-state-error-primary': { light: '#a02b1f', dark: '#ff6a5a' },
      '--dsw-specific-sidebar-fill': { light: '#cfcfcf', dark: '#1a1a1a' },
    }

    /* ── 纹理：草方块 / 泥土 / 黑曜石面板（SVG 背景，避免大段 base64）──── */
    function svgUrl(markup) {
      return `url("data:image/svg+xml,${encodeURIComponent(markup).replace(/"/g, "'")}")`
    }

    const GRASS_TOP = svgUrl(
      `<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' shape-rendering='crispEdges'>` +
        `<rect width='32' height='32' fill='#5aa02c'/>` +
        `<g fill='#6fbf3a'><rect x='4' y='0' width='4' height='4'/><rect x='16' y='8' width='4' height='4'/>` +
        `<rect x='24' y='0' width='4' height='4'/><rect x='8' y='20' width='4' height='4'/><rect x='28' y='20' width='4' height='4'/></g>` +
        `<g fill='#3f7a1f'><rect x='0' y='12' width='4' height='4'/><rect x='12' y='4' width='4' height='4'/>` +
        `<rect x='20' y='16' width='4' height='4'/><rect x='0' y='28' width='4' height='4'/><rect x='20' y='28' width='4' height='4'/></g></svg>`,
    )

    const DIRT = svgUrl(
      `<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' shape-rendering='crispEdges'>` +
        `<rect width='32' height='32' fill='#7a5433'/>` +
        `<g fill='#6a4527'><rect x='4' y='4' width='4' height='4'/><rect x='16' y='12' width='4' height='4'/>` +
        `<rect x='24' y='4' width='4' height='4'/><rect x='8' y='20' width='4' height='4'/><rect x='20' y='24' width='4' height='4'/>` +
        `<rect x='0' y='28' width='4' height='4'/><rect x='28' y='20' width='4' height='4'/></g>` +
        `<g fill='#8d6440'><rect x='12' y='0' width='4' height='4'/><rect x='24' y='16' width='4' height='4'/>` +
        `<rect x='4' y='16' width='4' height='4'/><rect x='16' y='28' width='4' height='4'/></g></svg>`,
    )

    const OBSIDIAN = svgUrl(
      `<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' shape-rendering='crispEdges'>` +
        `<rect width='32' height='32' fill='#14101e'/>` +
        `<g fill='#1e1830'><rect x='4' y='4' width='8' height='4'/><rect x='20' y='12' width='8' height='4'/>` +
        `<rect x='8' y='22' width='8' height='4'/></g>` +
        `<g fill='#2a1f45'><rect x='24' y='0' width='4' height='4'/><rect x='0' y='16' width='4' height='4'/>` +
        `<rect x='28' y='24' width='4' height='4'/><rect x='12' y='12' width='4' height='4'/></g></svg>`,
    )

    const FONT = "'Minecraft', 'DotGothic16', 'Zpix', 'Fusion Pixel', ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace"

    const CSS = `
/* ── 像素字体与 MC 聊天阴影（全部继承 host 主题色 token）──────────────── */
body[data-dsh-mc-skin]{
  --dsh-mc-shadow: 2px 2px 0 rgba(0,0,0,.42);
  --dsh-mc-pixel: #3a3a3a;
  --dsh-mc-grass: #5aa02c;
  --dsh-mc-grass-light: #6fbf3a;
  --dsh-mc-grass-dark: #3f7a1f;
  --dsh-mc-dirt: #7a5433;
  --dsh-mc-stone: #8f8f8f;
  --dsh-mc-gold: #f5c542;
}
body[data-ds-dark-theme][data-dsh-mc-skin]{
  --dsh-mc-pixel: #000;
  --dsh-mc-stone: #5a5a5a;
}
body[data-dsh-mc-skin] *:not(svg):not(svg *):not([class*="icon"]):not([class*="Icon"]){
  font-family: ${FONT};
  letter-spacing: .02em;
}
body[data-dsh-mc-skin] h1,body[data-dsh-mc-skin] h2,body[data-dsh-mc-skin] h3,
body[data-dsh-mc-skin] h4,body[data-dsh-mc-skin] h5,body[data-dsh-mc-skin] h6{
  text-shadow: var(--dsh-mc-shadow);
}
body[data-dsh-mc-skin] button{ text-shadow: var(--dsh-mc-shadow); }

/* ── 方块化的滚动条：MC 聊天栏那种灰白格子 ───────────────────────────── */
body[data-dsh-mc-skin] *::-webkit-scrollbar{ width:10px; height:10px; }
body[data-dsh-mc-skin] *::-webkit-scrollbar-thumb{
  background: var(--dsw-alias-label-tertiary);
  border: 2px solid var(--dsw-alias-bg-base);
}
body[data-dsh-mc-skin] *::-webkit-scrollbar-track{ background: transparent; }

/* ── 侧边栏：草方块顶沿 + 泥土底纹 ────────────────────────────────────── */
body[data-dsh-mc-skin] .dsh-mc-skin-sidebar-edge{
  position: fixed; top: 0; left: 0; right: 0; height: 6px; z-index: 5;
  background: ${GRASS_TOP}; background-size: 24px 24px;
  box-shadow: inset 0 -2px 0 rgba(0,0,0,.35);
  pointer-events: none;
}

/* ── 输入框：Minecraft 聊天输入框 ──────────────────────────────────────── */
body[data-dsh-mc-skin] textarea,
body[data-dsh-mc-skin] [contenteditable="true"]{
  background-image: ${OBSIDIAN};
  background-size: 64px 64px;
  caret-color: var(--dsh-mc-grass-light);
}

/* ── 按钮：MC 原版石质按钮（上亮下暗的立体感）─────────────────────────── */
body[data-dsh-mc-skin] button:not([aria-haspopup="menu"]):not([data-dsh-mc-skin-raw]){
  border-width: 2px;
  border-style: solid;
  border-color:
    color-mix(in srgb, var(--dsw-alias-bg-layer-1) 70%, #ffffff) 
    color-mix(in srgb, var(--dsw-alias-bg-layer-1) 55%, #000000)
    color-mix(in srgb, var(--dsw-alias-bg-layer-1) 55%, #000000)
    color-mix(in srgb, var(--dsw-alias-bg-layer-1) 70%, #ffffff);
  border-radius: 0 !important;
}
body[data-dsh-mc-skin] button:not([aria-haspopup="menu"]):not([data-dsh-mc-skin-raw]):active:not(:disabled){
  transform: translateY(1px);
  border-color:
    color-mix(in srgb, var(--dsw-alias-bg-layer-1) 55%, #000000)
    color-mix(in srgb, var(--dsw-alias-bg-layer-1) 70%, #ffffff)
    color-mix(in srgb, var(--dsw-alias-bg-layer-1) 70%, #ffffff)
    color-mix(in srgb, var(--dsw-alias-bg-layer-1) 55%, #000000);
}

/* ── 代码块：黑曜石底 + 荧光绿字，像命令方块 ──────────────────────────── */
body[data-dsh-mc-skin] pre{
  background-image: ${OBSIDIAN} !important;
  background-size: 64px 64px;
  background-color: #14101e !important;
  border: 2px solid #000 !important;
  border-radius: 0 !important;
  box-shadow: inset 2px 2px 0 #ffffff14, inset -2px -2px 0 #00000066;
  color: #d8ffcf;
}
body[data-dsh-mc-skin] pre code{ color: #d8ffcf; text-shadow: var(--dsh-mc-shadow); }

/* ── 表格 / 卡片：干脆的方块边 ────────────────────────────────────────── */
body[data-dsh-mc-skin] hr{ border: 0; border-top: 2px dashed var(--dsw-alias-border-l2); }

/* ── 方块图腾：Hero 位的大草方块，点一下冒烟 ───────────────────────────── */
.dsh-mc-skin-totem{
  display: block; width: 128px; height: 128px; padding: 0;
  border: 0; background: none; cursor: pointer;
  filter: drop-shadow(4px 6px 0 rgba(0,0,0,.35));
  transition: transform .12s steps(2, end);
}
.dsh-mc-skin-totem:hover{ transform: translateY(-2px) scale(1.03); }
.dsh-mc-skin-totem:active{ transform: translateY(2px) scale(.98); }
.dsh-mc-skin-totem:focus-visible{ outline: 3px solid var(--dsw-alias-brand-primary); outline-offset: 4px; }
.dsh-mc-skin-particles{ position: absolute; inset: 0; pointer-events: none; overflow: visible; }
.dsh-mc-skin-particle{
  position: absolute; left: 50%; top: 60%; width: 8px; height: 8px;
  background: #6fbf3a; box-shadow: inset -2px -2px 0 #3f7a1f;
  animation: dsh-mc-skin-puff .75s steps(6, end) forwards;
}
@keyframes dsh-mc-skin-puff{
  0%{ opacity: 1; transform: translate(0,0) rotate(0deg); }
  100%{ opacity: 0; transform: translate(var(--dx), var(--dy)) rotate(90deg); }
}
.dsh-mc-skin-caption{
  display: block; margin-top: 6px; font-size: 12px; line-height: 16px;
  color: var(--dsw-alias-label-tertiary); text-align: center;
  text-shadow: 1px 1px 0 rgba(0,0,0,.25);
}

@media (prefers-reduced-motion: reduce){
  .dsh-mc-skin-totem{ transition: none; }
  .dsh-mc-skin-particle{ animation-duration: .01ms; }
}
`

    /* ── 草方块图腾 ───────────────────────────────────────────────────── */
    function GrassBlock() {
      return h(
        'svg',
        { viewBox: '0 0 64 64', width: 128, height: 128, shapeRendering: 'crispEdges', 'aria-hidden': true },
        // 泥土层
        h('rect', { width: 64, height: 64, fill: '#7a5433' }),
        h('rect', { x: 8, y: 24, width: 8, height: 8, fill: '#6a4527' }),
        h('rect', { x: 32, y: 32, width: 8, height: 8, fill: '#6a4527' }),
        h('rect', { x: 48, y: 24, width: 8, height: 8, fill: '#6a4527' }),
        h('rect', { x: 16, y: 40, width: 8, height: 8, fill: '#6a4527' }),
        h('rect', { x: 40, y: 48, width: 8, height: 8, fill: '#6a4527' }),
        h('rect', { x: 8, y: 48, width: 8, height: 8, fill: '#6a4527' }),
        h('rect', { x: 24, y: 24, width: 8, height: 8, fill: '#8d6440' }),
        h('rect', { x: 48, y: 40, width: 8, height: 8, fill: '#8d6440' }),
        h('rect', { x: 24, y: 48, width: 8, height: 8, fill: '#8d6440' }),
        // 草皮层
        h('rect', { width: 64, height: 24, fill: '#5aa02c' }),
        h('rect', { x: 8, y: 0, width: 8, height: 8, fill: '#6fbf3a' }),
        h('rect', { x: 32, y: 8, width: 8, height: 8, fill: '#6fbf3a' }),
        h('rect', { x: 48, y: 0, width: 8, height: 8, fill: '#6fbf3a' }),
        h('rect', { x: 16, y: 16, width: 8, height: 8, fill: '#6fbf3a' }),
        h('rect', { x: 40, y: 8, width: 8, height: 8, fill: '#6fbf3a' }),
        h('rect', { x: 0, y: 16, width: 8, height: 8, fill: '#3f7a1f' }),
        h('rect', { x: 24, y: 0, width: 8, height: 8, fill: '#3f7a1f' }),
        h('rect', { x: 56, y: 8, width: 8, height: 8, fill: '#3f7a1f' }),
        h('rect', { x: 48, y: 16, width: 8, height: 8, fill: '#3f7a1f' }),
        // 立体边
        h('rect', { width: 4, height: 64, fill: '#000', opacity: 0.18 }),
        h('rect', { x: 60, width: 4, height: 64, fill: '#fff', opacity: 0.12 }),
        h('rect', { y: 60, width: 64, height: 4, fill: '#000', opacity: 0.22 }),
      )
    }

    function BlockTotem({ t }) {
      const [puffs, setPuffs] = React.useState([])
      const seq = React.useRef(0)

      React.useEffect(() => {
        if (puffs.length === 0) return undefined
        const timer = setTimeout(() => setPuffs([]), 800)
        return () => clearTimeout(timer)
      }, [puffs])

      const onClick = () => {
        seq.current += 1
        const base = seq.current
        setPuffs(
          Array.from({ length: 10 }, (_, i) => ({
            key: base * 100 + i,
            dx: `${Math.round((Math.random() - 0.5) * 180)}px`,
            dy: `${Math.round(-40 - Math.random() * 90)}px`,
          })),
        )
      }

      return h(
        'span',
        { style: { position: 'relative', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' } },
        h(
          'button',
          {
            type: 'button',
            className: 'dsh-mc-skin-totem',
            'data-dsh-mc-skin-raw': '',
            onClick,
            title: t('totem.hint'),
            'aria-label': t('totem.hint'),
          },
          h(GrassBlock),
        ),
        puffs.length === 0
          ? null
          : h(
              'span',
              { className: 'dsh-mc-skin-particles', 'aria-hidden': true },
              ...puffs.map((p) =>
                h('i', { key: p.key, className: 'dsh-mc-skin-particle', style: { '--dx': p.dx, '--dy': p.dy } }),
              ),
            ),
        h('span', { className: 'dsh-mc-skin-caption' }, t('totem.caption')),
      )
    }

    function SidebarEdge() {
      return h('div', { className: 'dsh-mc-skin-sidebar-edge', 'aria-hidden': true })
    }

    return {
      inject: ['slots', 'locale', 'theme'],
      apply(ctx) {
        ctx.effect(
          () =>
            ctx.locale.register('dsh-mc-skin', {
              zh: {
                'totem.hint': '草方块——点一下试试',
                'totem.caption': '§DSH · 生存模式',
              },
              en: {
                'totem.hint': 'Grass block — try clicking it',
                'totem.caption': 'DSH · Survival',
              },
            }),
          'dsh-mc-skin: locale',
        )

        // 主题 token 覆盖层：卸载即还原，不改用户原来的明/暗偏好
        ctx.effect(() => ctx.theme.overrideTokens('dsh-mc-skin', PALETTE), 'dsh-mc-skin: palette')

        ctx.effect(() => {
          const style = document.createElement('style')
          style.setAttribute('data-plugin', 'dsh-mc-skin')
          style.textContent = CSS
          document.head.appendChild(style)
          document.body.setAttribute('data-dsh-mc-skin', '')
          return () => {
            style.remove()
            document.body.removeAttribute('data-dsh-mc-skin')
          }
        }, 'dsh-mc-skin: styles')

        ctx.slots.inject('conversation.hero.brand.mark', () =>
          ctx.slots.register({ name: 'conversation.hero.brand.mark' }, BlockTotem),
        )

        ctx.slots.inject('shell.overlay', () =>
          ctx.slots.register({ name: 'shell.overlay', id: 'dsh-mc-skin-edge', order: 90 }, SidebarEdge),
        )
      },
    }
  },
})