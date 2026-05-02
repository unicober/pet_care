import "./globals.css";

export const metadata = {
  title: "PawSpa 萌爪洗护 | 宠物洗护店",
  description: "PawSpa 萌爪洗护提供宠物洗浴、造型、皮毛护理与接送预约服务。",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
