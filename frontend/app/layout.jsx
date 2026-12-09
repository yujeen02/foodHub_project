import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "FoodHub | 나만의 맛집",
  description: "좋아하는 맛집을 찾아보세요.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <header className="mx-auto flex h-[74px] max-w-[1200px] items-center justify-between px-7 max-sm:px-[18px]"><Link className="text-[23px] font-extrabold tracking-[-1px]" href="/">🍽 FoodHub</Link><nav className="flex gap-7 text-sm text-[#53635f] max-sm:gap-4"><Link href="/">맛집 찾기</Link><Link href="/admin">관리</Link></nav></header>
        <main className="min-h-[calc(100vh-154px)]">{children}</main>
        <footer className="border-t border-[#e4e9e2] p-[30px] text-center text-[13px] text-[#84908a]">FoodHub · 나만의 맛집을 찾아서</footer>
      </body>
    </html>
  );
}
