import type { NoticeText } from "../types";

export const sendFailed: NoticeText = {
  title: "Your message was not sent",
  text: "Go back to the form, check what you entered, and try again. If it still fails, contact us on WhatsApp.",
  primary: { label: "Open WhatsApp", href: "https://api.whatsapp.com/send?phone=6281299851170&text=Hello, is this the Braincore.id admin? The contact form on your site failed to send my message." },
  secondary: { label: "Back to the form", href: "/#contact" },
};
