import type { NoticeText } from "../types";

export const thanks: NoticeText = {
  title: "Your message has been sent",
  text: "We will reply to the email address you gave us. If it is urgent, continue on WhatsApp.",
  primary: { label: "Open WhatsApp", href: "https://api.whatsapp.com/send?phone=6281299851170&text=Hello, is this the Braincore.id admin? I just sent a message through the form on your site." },
  secondary: { label: "Back to the homepage", href: "/" },
};
