import { Link } from "@heroui/link";

import { Navbar } from "@/components/navbar";

export default function DefaultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex flex-col h-screen">
      <Navbar />
      <main className="container mx-auto max-w-7xl px-6 flex-grow pt-16">
        {children}
      </main>
      <footer className="w-full flex items-center justify-center py-3">
        <Link
          isExternal
          className="flex items-center gap-1 text-current"
<<<<<<< HEAD
          href="https://www.linkedin.com/in/widla-muhammad-zidni-mufti-b41677284/"
=======
          href="https://www.instagram.com/zidni_mufti/"
>>>>>>> origin/main
          title="My Instagram"
        >
          <span className="text-default-600">Dibuat oleh</span>
          <p className="text-primary">Manusia Hina</p>
        </Link>
      </footer>
    </div>
  );
}
