/**
 * 墨笺 · 复古黑金信笺主题 (TauriTavern / SillyTavern Extension)
 * 零构建原生 ES Module，直接上传 GitHub 即可在 TT 酒馆通过链接安装。
 */

const STORAGE_KEY = 'tt_ink_letter_theme_v1';

const DEFAULT_SETTINGS = {
  enabled: true,
  systemFont: true,
  hideReasoning: true,
  autoCollapseOnSelect: true,
  grainIntensity: 48, // 0 - 100
};

/* 纯手绘复古黑金线性 SVG 图标库（零 AI 生图、零外部依赖） */
const SVG_ICONS = {
  sliders: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M5 20v-6M5 10V4M12 20v-8M12 8V4M19 20v-4M19 12V4"/><circle cx="5" cy="12" r="2"/><circle cx="12" cy="10" r="2"/><circle cx="19" cy="14" r="2"/></svg>',
  plug: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21v-4M9 8V3M15 8V3M17.5 8v4.5a5.5 5.5 0 0 1-11 0V8h11Z"/><path d="M8.5 11h7"/></svg>',
  quill: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M20.2 3.8c-4.4 0-9.6 3.5-12.7 8.4L5 19l6.8-2.5c4.9-3.1 8.4-8.3 8.4-12.7Z"/><path d="M15 9 4 20"/><path d="M12.5 15.5H8"/></svg>',
  book: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19V5.5A2.5 2.5 0 0 1 7.5 3H19v18H7.5A2.5 2.5 0 0 1 5 18.5v0A2.5 2.5 0 0 1 7.5 16H19"/><path d="M9 7h6"/></svg>',
  palette: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.8 1.8-1.7 0-.5-.2-.9-.5-1.2-.3-.3-.4-.7-.4-1.1 0-.9.7-1.6 1.6-1.6h1.9a4.6 4.6 0 0 0 4.6-4.6C21 6.7 16.9 3 12 3Z"/><circle cx="8" cy="11" r=".8" fill="currentColor"/><circle cx="11" cy="7.5" r=".8" fill="currentColor"/><circle cx="15.5" cy="8.5" r=".8" fill="currentColor"/></svg>',
  envelope: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="m3 7 9 6 9-6"/></svg>',
  sparkle: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.2 4.8L19 10l-4.8 2.2L12 17l-2.2-4.8L5 10l4.8-2.2Z"/><path d="M18 16l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8Z"/></svg>',
  stamp: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M5 20h14"/><path d="M18.8 14A2.2 2.2 0 0 0 17 13H7a2.2 2.2 0 0 0-1.8 1L4.5 15.5A1.2 1.2 0 0 0 5.6 17h12.8a1.2 1.2 0 0 0 1.1-1.5Z"/><path d="M13.8 13V9c0-1.1 1-1.6 1-3a2.8 2.8 0 0 0-5.6 0c0 1.4 1 1.9 1 3v4"/></svg>',
  users: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="1.5"/><circle cx="12" cy="10" r="2.6"/><path d="M8 17.5c.8-2 2.2-3 4-3s3.2 1 4 3"/></svg>',
  chevron: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
  back: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
};

/* 按原生抽屉 ID 映射对应复古 SVG 图标与中文保底名称 */
const DRAWER_ICON_MAP = {
  'ai-config-button': { icon: SVG_ICONS.sliders, fallback: 'AI 响应配置' },
  'sys-settings-button': { icon: SVG_ICONS.plug, fallback: 'API 连接' },
  'advanced-formatting-button': { icon: SVG_ICONS.quill, fallback: '高级格式与提示词' },
  'WI-SP-button': { icon: SVG_ICONS.book, fallback: '世界书 (World Info)' },
  'user-settings-button': { icon: SVG_ICONS.palette, fallback: '用户界面与主题' },
  'logo_block': { icon: SVG_ICONS.envelope, fallback: '背景设置' },
  'extensions-settings-button': { icon: SVG_ICONS.sparkle, fallback: '扩展管理' },
  'persona-management-button': { icon: SVG_ICONS.stamp, fallback: '用户人设 (Persona)' },
  'rightNavHolder': { icon: SVG_ICONS.users, fallback: '角色与群组管理' },
};

function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

function saveSettings(settings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // 忽略存储受限异常
  }
}

let settings = loadSettings();
let sheetOpen = false;
let touchStartY = 0;

function applyBodyFlags() {
  const body = document.body;
  if (!body) return;
  body.classList.toggle('il-theme-enabled', Boolean(settings.enabled));
  body.classList.toggle('il-system-font', Boolean(settings.systemFont));
  body.classList.toggle('il-hide-reasoning', Boolean(settings.hideReasoning));
  const opacity = Math.max(0, Math.min(1, (Number(settings.grainIntensity) || 0) / 100));
  document.documentElement.style.setProperty('--il-grain-opacity', String((opacity * 0.85).toFixed(2)));
}

function getDrawerLabel(drawer) {
  const toggle = drawer.querySelector(':scope > .drawer-toggle');
  const icon = toggle?.querySelector('.drawer-icon');
  const raw =
    icon?.getAttribute('title') ||
    icon?.getAttribute('data-i18n') ||
    toggle?.getAttribute('title') ||
    drawer.getAttribute('title') ||
    '';
  const cleaned = String(raw).trim();
  if (cleaned) return cleaned;
  const mapped = DRAWER_ICON_MAP[drawer.id];
  if (mapped) return mapped.fallback;
  return drawer.id || '设置项';
}

function getDrawerIcon(drawer) {
  const mapped = DRAWER_ICON_MAP[drawer.id];
  return mapped ? mapped.icon : SVG_ICONS.sparkle;
}

function getOpenDrawerContents() {
  return Array.from(
    document.querySelectorAll('#top-settings-holder > .drawer > .drawer-content.openDrawer'),
  );
}

function closeAllNativeDrawers() {
  const openContents = getOpenDrawerContents();
  openContents.forEach((content) => {
    const drawer = content.closest('.drawer');
    const toggle = drawer?.querySelector(':scope > .drawer-toggle');
    if (toggle instanceof HTMLElement) {
      toggle.click();
    } else {
      content.classList.remove('openDrawer');
      content.classList.add('closedDrawer');
    }
  });
  syncDetailHeaderState();
}

function updateCurrentPageTitle() {
  const labelEl = document.getElementById('il-current-page-label');
  if (!labelEl) return;

  try {
    const ctx = window.SillyTavern?.getContext?.();
    if (ctx) {
      if (ctx.groupId && Array.isArray(ctx.groups)) {
        const group = ctx.groups.find((g) => String(g.id) === String(ctx.groupId));
        if (group?.name) {
          labelEl.textContent = group.name;
          return;
        }
      }
      if (ctx.characterId !== undefined && ctx.characterId !== null && Array.isArray(ctx.characters)) {
        const ch = ctx.characters[ctx.characterId];
        if (ch?.name) {
          labelEl.textContent = ch.name;
          return;
        }
      }
    }
  } catch {
    // 降级读取 DOM
  }

  const hasChatMes = Boolean(document.querySelector('#chat .mes'));
  labelEl.textContent = hasChatMes ? '对话' : '主页';
}

function syncDetailHeaderState() {
  const openContents = getOpenDrawerContents();
  const hasOpen = openContents.length > 0;
  document.body.classList.toggle('il-detail-open', hasOpen);

  const titleEl = document.getElementById('il-detail-title');
  if (titleEl && hasOpen) {
    const activeDrawer = openContents[openContents.length - 1].closest('.drawer');
    titleEl.textContent = activeDrawer ? getDrawerLabel(activeDrawer) : '设置';
  }
}

function renderDirectoryItems() {
  const listEl = document.getElementById('il-menu-list');
  const holder = document.getElementById('top-settings-holder');
  if (!listEl || !holder) return;

  const drawers = Array.from(holder.querySelectorAll(':scope > .drawer')).filter((drawer) => {
    if (drawer.classList.contains('displayNone') || drawer.classList.contains('mc3-hidden') || drawer.hidden) {
      return false;
    }
    const style = window.getComputedStyle(drawer);
    if (style.display === 'none' || style.visibility === 'hidden') return false;
    return Boolean(drawer.querySelector(':scope > .drawer-toggle'));
  });

  listEl.innerHTML = '';

  drawers.forEach((drawer) => {
    const label = getDrawerLabel(drawer);
    const iconSvg = getDrawerIcon(drawer);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'il-menu-item';
    btn.innerHTML = `
      <span class="il-menu-left">
        <span class="il-menu-icon">${iconSvg}</span>
        <span class="il-menu-name"></span>
      </span>
      <span class="il-menu-dots"></span>
      <span class="il-menu-arrow">${SVG_ICONS.chevron}</span>
    `;
    btn.querySelector('.il-menu-name').textContent = label;

    btn.addEventListener('click', () => {
      closeAllNativeDrawers();
      const toggle = drawer.querySelector(':scope > .drawer-toggle');
      if (toggle instanceof HTMLElement) {
        toggle.click();
      }
      setTimeout(() => {
        syncDetailHeaderState();
      }, 30);
    });

    listEl.appendChild(btn);
  });
}

function openSheet() {
  if (!settings.enabled) return;
  sheetOpen = true;
  renderDirectoryItems();
  const overlay = document.getElementById('il-sheet-overlay');
  if (overlay) {
    overlay.classList.add('il-open');
    overlay.setAttribute('aria-hidden', 'false');
  }
}

function closeSheet(alsoCloseDrawers = true) {
  sheetOpen = false;
  const overlay = document.getElementById('il-sheet-overlay');
  if (overlay) {
    overlay.classList.remove('il-open');
    overlay.setAttribute('aria-hidden', 'true');
  }
  if (alsoCloseDrawers) {
    closeAllNativeDrawers();
  }
}

function mountUI() {
  if (!document.getElementById('il-paper-backdrop')) {
    const backdrop = document.createElement('div');
    backdrop.id = 'il-paper-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.prepend(backdrop);
  }

  if (!document.getElementById('il-envelope-topbar')) {
    const topbar = document.createElement('button');
    topbar.id = 'il-envelope-topbar';
    topbar.type = 'button';
    topbar.setAttribute('aria-label', '轻触火漆展开设置目录');
    topbar.innerHTML = `
      <svg class="il-flap-svg" viewBox="0 0 400 44" preserveAspectRatio="none">
        <path d="M0,0 L400,0 L400,14 L200,36 L0,14 Z" fill="#1c1c1c" />
        <path d="M0,14 L200,36 L400,14" fill="none" stroke="#c8b08a" stroke-opacity="0.34" stroke-width="0.9" />
        <path d="M0,16 L200,38 L400,16" fill="none" stroke="#000000" stroke-opacity="0.55" stroke-width="1" />
      </svg>
      <div class="il-envelope-meta">
        <span class="il-meta-left">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#c8b08a" stroke-width="1.4">
            <path d="M12 3l1.6 7.4L21 12l-7.4 1.6L12 21l-1.6-7.4L3 12l7.4-1.6Z"/>
          </svg>
          <span id="il-current-page-label">主页</span>
        </span>
        <span class="il-meta-right">启封</span>
      </div>
      <span class="il-wax-seal">
        <svg width="26" height="26" viewBox="0 0 40 40">
          <path d="M20 3.5c2.7-.2 5.1 1.3 7.5 2.1 2.4.8 5 .9 6.3 3 1.3 2 .8 4.7 1.6 7.1.8 2.4 2.4 4.7 1.7 7.2-.7 2.4-2.9 4-4 6.2-1.2 2.2-1.6 4.8-3.9 5.9-2.3 1-4.9-.1-7.5.2-2.5.3-5 1.7-7.4 1-2.4-.8-3.8-3.2-5.8-4.7-2-1.5-4.7-2.1-5.5-4.5-.8-2.4.7-4.9.7-7.4 0-2.5-1.6-4.9-.8-7.3.9-2.3 3.5-3 5.6-4.5 2-1.5 3.4-3.9 5.8-4.5 1.9-.5 3.8.4 5.7.2Z" fill="#2a2620" stroke="#c8b08a" stroke-width="1.2"/>
          <circle cx="20" cy="20" r="10.2" fill="none" stroke="#c8b08a" stroke-opacity="0.55" stroke-width="0.8" stroke-dasharray="1.8 1.5"/>
          <path d="M20 13.8l1.2 5L26.2 20l-5 1.2L20 26.2l-1.2-5L13.8 20l5-1.2Z" fill="#c8b08a" fill-opacity="0.9"/>
        </svg>
      </span>
    `;
    topbar.addEventListener('click', () => {
      if (sheetOpen) {
        closeSheet(true);
      } else {
        openSheet();
      }
    });
    document.body.appendChild(topbar);
  }

  if (!document.getElementById('il-sheet-overlay')) {
    const overlay = document.createElement('section');
    overlay.id = 'il-sheet-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.setAttribute('data-tt-mobile-surface', 'fullscreen-window');
    overlay.innerHTML = `
      <div class="il-stationery-sheet">
        <svg class="il-corner il-corner-tl" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1"><path d="M1 14V1h13M1 6c3 0 5-2 5-5"/><circle cx="3.5" cy="3.5" r="0.8" fill="currentColor"/></svg>
        <svg class="il-corner il-corner-tr" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1"><path d="M1 14V1h13M1 6c3 0 5-2 5-5"/><circle cx="3.5" cy="3.5" r="0.8" fill="currentColor"/></svg>
        <svg class="il-corner il-corner-bl" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1"><path d="M1 14V1h13M1 6c3 0 5-2 5-5"/><circle cx="3.5" cy="3.5" r="0.8" fill="currentColor"/></svg>
        <svg class="il-corner il-corner-br" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1"><path d="M1 14V1h13M1 6c3 0 5-2 5-5"/><circle cx="3.5" cy="3.5" r="0.8" fill="currentColor"/></svg>
        <svg class="il-botanical-wm" viewBox="0 0 120 150" fill="none" stroke="currentColor" stroke-width="0.9" stroke-linecap="round">
          <path d="M98 145C88 118 82 92 86 62c3-22 12-38 22-52"/>
          <path d="M84 106c-14-4-26-13-32-24 12-1 24 4 32 14"/>
          <path d="M84 78c11-7 21-10 31-9-6 11-16 17-29 19"/>
          <path d="M89 50c-12-5-20-14-23-25 11 1 20 8 24 18"/>
          <path d="M98 28c7-6 14-8 20-8-4 8-10 13-18 15"/>
          <path d="M40 34l1 5 5 1-5 1-1 5-1-5-5-1 5-1Z" stroke-width="0.7"/>
        </svg>
        <header class="il-sheet-header">
          <div class="il-sheet-title-wrap">
            <span class="il-sheet-title">笺匣 · 目录</span>
            <span class="il-sheet-subtitle">STATIONERY INDEX</span>
          </div>
          <button id="il-sheet-close-btn" class="il-stamp-btn" type="button">合笺</button>
        </header>
        <div class="il-sheet-body">
          <div id="il-menu-list" class="il-menu-list"></div>
        </div>
        <footer class="il-sheet-footer">
          <span>墨笺 · 黑金手工纸</span>
          <span>上滑或点合笺收起</span>
        </footer>
      </div>
    `;

    overlay.querySelector('#il-sheet-close-btn').addEventListener('click', () => closeSheet(true));

    // 移动端手势优化：在目录顶部上滑可快捷合笺
    overlay.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) touchStartY = e.touches[0].clientY;
    }, { passive: true });
    overlay.addEventListener('touchend', (e) => {
      if (e.changedTouches.length === 1) {
        const deltaY = e.changedTouches[0].clientY - touchStartY;
        const body = overlay.querySelector('.il-sheet-body');
        const atBottomOrTop = !body || body.scrollTop <= 0;
        if (deltaY < -80 && atBottomOrTop && getOpenDrawerContents().length === 0) {
          closeSheet(true);
        }
      }
    }, { passive: true });

    document.body.appendChild(overlay);
  }

  if (!document.getElementById('il-detail-header')) {
    const detailHeader = document.createElement('header');
    detailHeader.id = 'il-detail-header';
    detailHeader.innerHTML = `
      <div class="il-detail-left">
        <button id="il-detail-back-btn" class="il-back-btn" type="button">
          ${SVG_ICONS.back}
          <span>目录</span>
        </button>
        <span id="il-detail-title" class="il-detail-title">设置</span>
      </div>
      <button id="il-detail-close-btn" class="il-stamp-btn" type="button">合笺</button>
    `;

    detailHeader.querySelector('#il-detail-back-btn').addEventListener('click', () => {
      closeAllNativeDrawers();
      openSheet();
    });
    detailHeader.querySelector('#il-detail-close-btn').addEventListener('click', () => {
      closeSheet(true);
    });

    document.body.appendChild(detailHeader);
  }
}

function mountExtensionSettingsPanel() {
  const container = document.getElementById('extensions_settings');
  if (!container || document.getElementById('il-extension-settings-block')) return;

  const wrapper = document.createElement('div');
  wrapper.id = 'il-extension-settings-block';
  wrapper.className = 'inline-drawer';
  wrapper.innerHTML = `
    <div class="inline-drawer-toggle inline-drawer-header">
      <b>墨笺 · 复古黑金信笺主题</b>
      <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
    </div>
    <div class="inline-drawer-content">
      <div class="il-ext-settings">
        <label class="il-ext-row">
          <span>启用黑金信笺主题与收纳顶栏</span>
          <input id="il-opt-enabled" type="checkbox" ${settings.enabled ? 'checked' : ''} />
        </label>
        <label class="il-ext-row">
          <span>强制自适应手机系统字体（行距 1.4）</span>
          <input id="il-opt-font" type="checkbox" ${settings.systemFont ? 'checked' : ''} />
        </label>
        <label class="il-ext-row">
          <span>隐藏原生“思考了一会”折叠块</span>
          <input id="il-opt-reasoning" type="checkbox" ${settings.hideReasoning ? 'checked' : ''} />
        </label>
        <label class="il-ext-row">
          <span>切换角色/进入对话时自动合笺</span>
          <input id="il-opt-autocollapse" type="checkbox" ${settings.autoCollapseOnSelect ? 'checked' : ''} />
        </label>
        <div class="il-ext-range-wrap">
          <div class="il-ext-row">
            <span>哑光纸纤维纹理浓度</span>
            <span id="il-opt-grain-val" style="color:var(--il-gold);">${settings.grainIntensity}%</span>
          </div>
          <input id="il-opt-grain" class="il-ext-range" type="range" min="0" max="100" step="5" value="${settings.grainIntensity}" />
        </div>
        <p class="il-ext-note">提示：取消勾选第一项即可随时恢复酒馆原版顶部图标栏。</p>
      </div>
    </div>
  `;

  wrapper.querySelector('#il-opt-enabled').addEventListener('change', (e) => {
    settings.enabled = e.target.checked;
    saveSettings(settings);
    applyBodyFlags();
    if (!settings.enabled) closeSheet(false);
  });

  wrapper.querySelector('#il-opt-font').addEventListener('change', (e) => {
    settings.systemFont = e.target.checked;
    saveSettings(settings);
    applyBodyFlags();
  });

  wrapper.querySelector('#il-opt-reasoning').addEventListener('change', (e) => {
    settings.hideReasoning = e.target.checked;
    saveSettings(settings);
    applyBodyFlags();
  });

  wrapper.querySelector('#il-opt-autocollapse').addEventListener('change', (e) => {
    settings.autoCollapseOnSelect = e.target.checked;
    saveSettings(settings);
  });

  wrapper.querySelector('#il-opt-grain').addEventListener('input', (e) => {
    settings.grainIntensity = Number(e.target.value);
    wrapper.querySelector('#il-opt-grain-val').textContent = `${settings.grainIntensity}%`;
    saveSettings(settings);
    applyBodyFlags();
  });

  container.appendChild(wrapper);
}

function observeHostChanges() {
  const holder = document.getElementById('top-settings-holder');
  if (holder) {
    const drawerObserver = new MutationObserver(() => {
      syncDetailHeaderState();
      if (sheetOpen && getOpenDrawerContents().length === 0) {
        renderDirectoryItems();
      }
    });
    drawerObserver.observe(holder, {
      subtree: true,
      attributes: true,
      attributeFilter: ['class'],
      childList: true,
    });
  }

  // 监听角色/聊天切换：自动更新顶栏角色名并在需要时自动合笺
  try {
    const ctx = window.SillyTavern?.getContext?.();
    if (ctx?.eventSource && ctx?.event_types) {
      const onChatChange = () => {
        updateCurrentPageTitle();
        if (settings.autoCollapseOnSelect && (sheetOpen || getOpenDrawerContents().length > 0)) {
          closeSheet(true);
        }
      };
      if (ctx.event_types.CHAT_CHANGED) {
        ctx.eventSource.on(ctx.event_types.CHAT_CHANGED, onChatChange);
      }
      if (ctx.event_types.APP_READY) {
        ctx.eventSource.on(ctx.event_types.APP_READY, () => {
          updateCurrentPageTitle();
          mountExtensionSettingsPanel();
        });
      }
    }
  } catch {
    // 兼容非事件总线环境
  }

  // 监听扩展设置容器延迟挂载
  const bodyObserver = new MutationObserver(() => {
    if (document.getElementById('extensions_settings') && !document.getElementById('il-extension-settings-block')) {
      mountExtensionSettingsPanel();
    }
  });
  bodyObserver.observe(document.body, { childList: true, subtree: true });

  // ESC 键快捷返回目录 / 合笺
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !settings.enabled) return;
    if (getOpenDrawerContents().length > 0) {
      closeAllNativeDrawers();
      openSheet();
    } else if (sheetOpen) {
      closeSheet(true);
    }
  });
}

async function init() {
  try {
    await (window.__TAURITAVERN__?.ready ?? window.__TAURITAVERN_MAIN_READY__ ?? Promise.resolve());
  } catch {
    // 忽略宿主就绪检查错误，保持 SillyTavern 通用兼容
  }

  applyBodyFlags();
  mountUI();
  mountExtensionSettingsPanel();
  updateCurrentPageTitle();
  syncDetailHeaderState();
  observeHostChanges();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
