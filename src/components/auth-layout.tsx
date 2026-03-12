import illustration from "../assets/illustration.svg"

export function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-[#7C3AED] px-14 py-16 lg:flex lg:w-[47%]">
        <div className="flex flex-1 items-center justify-center">
          <img
            alt="Ilustração"
            className="w-full max-w-xs"
            height={280}
            src={illustration}
            width={300}
          />
        </div>

        <div className="space-y-3">
          <h1 className="font-extrabold text-4xl text-white leading-tight">
            Toda pergunta tem
            <br />
            uma resposta.
          </h1>
          <p className="text-base text-white/60 leading-relaxed">
            Aprenda e compartilhe conhecimento
            <br />
            com outras pessoas
          </p>
        </div>
      </aside>

      <main className="flex flex-1 flex-col items-center justify-center bg-[#F8F8F8] px-6">
        {children}
      </main>
    </div>
  )
}
