import { ArrowRight, DoorOpen } from "lucide-react"
import { Link } from "react-router-dom"
import { AuthLayout } from "@/components/auth-layout"
import { useRooms } from "@/http/use-rooms"
import { dayjs } from "@/lib/dayjs"
import logo from "../assets/logo.svg"

export function RoomList() {
  const { data, isLoading } = useRooms()

  const hasRooms = data && data.length > 0

  return (
    <AuthLayout>
      <div className="flex w-full max-w-[440px] flex-col gap-8">
        <div className="flex justify-center">
          <img
            alt="letme ask"
            className="h-10"
            height={40}
            src={logo}
            width={160}
          />
        </div>

        <div className="flex flex-col gap-1">
          <h2 className="font-bold text-2xl text-gray-900">
            Salas disponíveis
          </h2>
          <p className="text-gray-400 text-sm">
            Entre em uma sala existente para participar
          </p>
        </div>

        {isLoading && (
          <div className="flex flex-col gap-3">
            {[1, 2, 3].map((i) => (
              <div
                className="h-[72px] animate-pulse rounded-xl bg-gray-200"
                key={i}
              />
            ))}
          </div>
        )}

        {!(isLoading || hasRooms) && (
          <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-gray-200 border-dashed bg-white py-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#7C3AED]/10">
              <DoorOpen className="text-[#7C3AED]" size={22} />
            </div>
            <div className="space-y-1">
              <p className="font-semibold text-gray-700 text-sm">
                Nenhuma sala criada ainda
              </p>
              <p className="text-gray-400 text-xs">
                Crie uma sala para começar
              </p>
            </div>
          </div>
        )}

        {hasRooms && (
          <div className="flex flex-col gap-3">
            {data.map((room) => (
              <Link
                className="group flex items-center justify-between rounded-xl border border-gray-200 bg-white px-5 py-4 transition-all hover:border-[#7C3AED]/40 hover:shadow-sm"
                key={room.id}
                to={`/room/${room.id}`}
              >
                <div className="flex flex-col gap-1.5">
                  <span className="font-semibold text-gray-900 text-sm leading-none transition-colors group-hover:text-[#7C3AED]">
                    {room.name}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[#7C3AED]/10 px-2.5 py-0.5 font-medium text-[#7C3AED] text-[11px]">
                      {dayjs(room.createdAt).toNow()}
                    </span>
                    <span className="rounded-full bg-gray-100 px-2.5 py-0.5 font-medium text-[11px] text-gray-500">
                      {room.questionsCount} pergunta(s)
                    </span>
                  </div>
                </div>

                <span className="flex items-center gap-1 font-medium text-gray-400 text-sm transition-all group-hover:translate-x-1 group-hover:text-[#7C3AED]">
                  Entrar
                  <ArrowRight
                    className="transition-transform group-hover:translate-x-1"
                    size={15}
                  />
                </span>
              </Link>
            ))}
          </div>
        )}

        <p className="text-center text-gray-500 text-sm">
          Quer criar uma nova sala?{" "}
          <Link className="font-medium text-[#7C3AED] hover:underline" to="/">
            Clique aqui
          </Link>
        </p>
      </div>
    </AuthLayout>
  )
}
