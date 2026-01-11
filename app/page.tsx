import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen w-full items-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex items-center pb-24 h-screen w-full flex-col justify-center bg-white dark:bg-black sm:items-start">
        <div className="text-center w-full">
          <h1 className="w-full text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50 text-center">
            Selamat Datang di IWallet by Lemonsprites!
          </h1>
          <p className="">
            Silahkan melakukan autentikasi untuk melanjutkan
            </p>
        </div>
        <div className="flex items-center text-center justify-center mx-auto mt-5">
          <Link
            className="bg-primary text-white flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-black hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px] hover:text-black hover:border-2"
            href="/admin"
            rel="noopener noreferrer"
          >
            Masuk
          </Link>
        </div>
      </main>
    </div>
  );
}
