/*!
 * Geika Soft — 共通スクリプト
 * - テーマ（ライト/ダーク）切り替え
 * - モバイル用メニュー
 * - ヘッダーのスクロール状態
 * - コピーボタン
 * - デモ動画（表示中だけ再生・一時停止ボタン）
 */
(() => {
  "use strict";

  const root = document.documentElement;
  const THEME_KEY = "gs-theme";
  const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  /* ---------- テーマ ---------- */
  const readStoredTheme = () => {
    try {
      return localStorage.getItem(THEME_KEY);
    } catch {
      return null;
    }
  };

  const storeTheme = (theme) => {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* プライベートモード等では保存しない */
    }
  };

  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    const label = theme === "dark" ? "ライトモードに切り替え" : "ダークモードに切り替え";
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
    });
  };

  applyTheme(root.getAttribute("data-theme") === "dark" ? "dark" : "light");

  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      storeTheme(next);
    });
  });

  // ユーザーが明示的に選んでいない場合は OS の設定変更に追従
  darkQuery.addEventListener("change", (e) => {
    const stored = readStoredTheme();
    if (stored !== "light" && stored !== "dark") {
      applyTheme(e.matches ? "dark" : "light");
    }
  });

  /* ---------- モバイルメニュー ---------- */
  const navToggle = document.querySelector("[data-nav-toggle]");
  const nav = navToggle && document.getElementById(navToggle.getAttribute("aria-controls"));

  if (navToggle && nav) {
    const setOpen = (open) => {
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
      nav.classList.toggle("is-open", open);
    };

    navToggle.addEventListener("click", () => {
      setOpen(navToggle.getAttribute("aria-expanded") !== "true");
    });

    nav.addEventListener("click", (e) => {
      if (e.target.closest("a")) setOpen(false);
    });

    document.addEventListener("click", (e) => {
      if (!nav.contains(e.target) && !navToggle.contains(e.target)) setOpen(false);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        navToggle.focus();
      }
    });

    window.matchMedia("(min-width: 861px)").addEventListener("change", (e) => {
      if (e.matches) setOpen(false);
    });
  }

  /* ---------- ヘッダーのスクロール状態 ---------- */
  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- コピーボタン ---------- */
  const copyText = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    // フォールバック（非セキュアコンテキスト用）
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    if (!ok) throw new Error("copy failed");
  };

  document.querySelectorAll("[data-copy-target]").forEach((btn) => {
    const original = btn.textContent;
    let timer;
    btn.addEventListener("click", async () => {
      const target = document.getElementById(btn.getAttribute("data-copy-target"));
      if (!target) return;
      try {
        await copyText(target.textContent.trim());
        btn.textContent = "コピーしました";
        btn.classList.add("is-copied");
      } catch {
        btn.textContent = "コピーできませんでした";
      }
      clearTimeout(timer);
      timer = setTimeout(() => {
        btn.textContent = original;
        btn.classList.remove("is-copied");
      }, 2000);
    });
  });

  /* ---------- デモ動画 ---------- */
  // 画面に入っている間だけ再生する。「視差効果を減らす」設定では自動再生しない
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  document.querySelectorAll("[data-demo]").forEach((demo) => {
    const video = demo.querySelector("video");
    const toggle = demo.querySelector("[data-demo-toggle]");
    if (!video || !toggle) return;

    let wanted = !reduceMotion.matches;
    let visible = false;

    const sync = () => {
      if (wanted && visible) video.play().catch(() => {});
      else video.pause();
    };
    const label = () => {
      toggle.textContent = video.paused ? "再生" : "一時停止";
      toggle.classList.toggle("is-playing", !video.paused);
    };

    video.muted = true;
    video.removeAttribute("controls");
    toggle.hidden = false;
    video.addEventListener("play", label);
    video.addEventListener("pause", label);
    toggle.addEventListener("click", () => {
      wanted = video.paused;
      visible = true;
      sync();
    });

    new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting;
      sync();
    }, { threshold: 0.35 }).observe(demo);
  });
})();
