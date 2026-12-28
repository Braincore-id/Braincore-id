import { track } from "./pageEvents";

// Progressive enhancement only: every link and text stays reachable when this never runs.

function disclosure(button: HTMLElement, panel: HTMLElement, onToggle?: (open: boolean) => void) {
  const set = (open: boolean) => {
    button.setAttribute("aria-expanded", String(open));
    panel.toggleAttribute("data-open", open);
    onToggle?.(open);
  };
  button.addEventListener("click", () => set(button.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || button.getAttribute("aria-expanded") !== "true") return;
    set(false);
    button.focus();
  });
  return set;
}

const menuButton = document.querySelector<HTMLElement>("[data-menu-button]");
const menu = document.querySelector<HTMLElement>("[data-menu]");
if (menuButton && menu) {
  const setMenu = disclosure(menuButton, menu, (open) => document.body.classList.toggle("overflow-hidden", open));
  menu.addEventListener("click", (event) => {
    if ((event.target as HTMLElement).closest("a")) setMenu(false);
  });
  matchMedia("(width >= 64rem)").addEventListener("change", () => setMenu(false));
}

const moreButton = document.querySelector<HTMLElement>("[data-more-button]");
const moreMenu = document.querySelector<HTMLElement>("[data-more-menu]");
if (moreButton && moreMenu) {
  const setMore = disclosure(moreButton, moreMenu);
  document.addEventListener("click", (event) => {
    const target = event.target as Node;
    if (!moreButton.contains(target) && !moreMenu.contains(target)) setMore(false);
  });
  moreMenu.addEventListener("focusout", (event) => {
    const next = event.relatedTarget as Node | null;
    if (next && !moreMenu.contains(next) && next !== moreButton) setMore(false);
  });
}

// Photo viewer: each thumbnail is a link to the full image, upgraded to a <dialog> when supported.
const viewer = document.querySelector<HTMLDialogElement>("[data-viewer]");
if (viewer && typeof viewer.showModal === "function") {
  const image = viewer.querySelector("img")!;
  const caption = viewer.querySelector("[data-viewer-caption]")!;
  let opener: HTMLElement | null = null;
  document.querySelectorAll<HTMLAnchorElement>("[data-view]").forEach((link) =>
    link.addEventListener("click", (event) => {
      event.preventDefault();
      opener = link;
      const thumb = link.querySelector("img")!;
      image.src = link.href;
      image.alt = thumb.alt;
      image.width = thumb.width;
      image.height = thumb.height;
      caption.textContent = link.dataset.view ?? "";
      viewer.showModal();
    }),
  );
  viewer.addEventListener("click", (event) => {
    if (event.target === viewer || (event.target as HTMLElement).closest("[data-viewer-close]")) viewer.close();
  });
  viewer.addEventListener("close", () => opener?.focus());
}

// The two older event names stay because GTM triggers may use them; pageEvents.ts adds wa_click and cta_click.
document.addEventListener("click", (event) => {
  const link = (event.target as Element).closest<HTMLAnchorElement>('a[href*="api.whatsapp.com"]');
  if (link) track("whatsapp_click", { placement: link.closest("section[id]")?.id ?? "footer", link_text: link.textContent!.trim() });
});
const SENT_FROM = "contact-form-page";
document.querySelector("[data-contact-form]")?.addEventListener("submit", () => {
  track("contact_form_submit", { placement: "contact" });
  try {
    sessionStorage.setItem(SENT_FROM, location.pathname);
  } catch {}
});
try {
  const page_path = sessionStorage.getItem(SENT_FROM);
  if (page_path) {
    sessionStorage.removeItem(SENT_FROM);
    if (/^\/(?:terima-kasih|en\/thank-you)\/?$/.test(location.pathname)) track("form_submit", { page_path, form_name: "contact" });
  }
} catch {}
