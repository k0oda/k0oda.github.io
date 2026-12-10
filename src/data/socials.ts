import { FaGithub, FaStackOverflow, FaTelegramPlane, FaLinkedinIn } from "react-icons/fa";

export const SOCIALS = [
  { href: "https://github.com/k0oda", label: "GitHub", icon: FaGithub },
  { href: "https://t.me/dak0oda", label: "Telegram", icon: FaTelegramPlane },
  { href: "https://www.linkedin.com/in/k0oda/", label: "LinkedIn", icon: FaLinkedinIn },
  { href: "https://stackoverflow.com/users/10961991/k0oda", label: "Stack Overflow", icon: FaStackOverflow },
] as const;
