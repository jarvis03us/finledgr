import book from "@/assets/images/book.png";
import home from "@/assets/images/home.png";
import user from "@/assets/images/user.png";

export const icons = {
  home,
  user,
  book,
} as const;

export type IconKey = keyof typeof icons;
