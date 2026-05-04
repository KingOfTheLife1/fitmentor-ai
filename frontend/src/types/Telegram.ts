export type TelegramWebApp = {
  initData?: string;
  initDataUnsafe?: { user?: { id: number; username?: string; first_name?: string } };
  colorScheme?: "light" | "dark";
  expand: () => void;
  BackButton: { show: () => void; onClick: (cb: () => void) => void };
  MainButton: {
    show: () => void;
    hide: () => void;
    onClick: (cb: () => void) => void;
    setParams: (params: { text?: string; color?: string; text_color?: string }) => void;
  };
  HapticFeedback?: { impactOccurred: (type: "light" | "medium" | "heavy") => void };
};
