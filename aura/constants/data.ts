import { BookA, BookOpenText, House, Mic, User } from "lucide-react-native";

export const tabs = [
  { name: "index", title: "Home", icon: House },
  { name: "lessons", title: "Lessons", icon: BookOpenText },
  { name: "practice", title: "Practice", icon: Mic },
  { name: "vocabulary", title: "Vocabulary", icon: BookA },
  { name: "profile", title: "Profile", icon: User },
];

export const HOME_USER = [{ name: "Phát" }];

export const QUOTES = [
  {
    text_en: "The secret of getting ahead is getting started.",
    text_vi: "Bí quyết để tiến lên phía trước là bắt đầu.",
    attribution: "Mark Twain",
  },
];
