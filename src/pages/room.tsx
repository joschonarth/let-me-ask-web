import { ArrowLeft, Radio } from "lucide-react"
import { Link, Navigate, useParams } from "react-router-dom"
import { QuestionForm } from "@/components/question-form"
import { QuestionList } from "@/components/question-list"
import { useRoom } from "@/http/use-room"
import logo from "../assets/logo.svg"

type RoomParams = {
  roomId: string
}

export function Room() {
  const params = useParams<RoomParams>()
  const { data: room } = useRoom(params.roomId ?? "")

  if (!params.roomId) {
    return <Navigate replace to="/" />
  }

  return (
    <div className="min-h-screen bg-[#F8F8F8]">
      <header className="border-gray-200 border-b bg-white px-6 py-4">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <Link
            className="flex items-center gap-2 font-medium text-gray-500 text-sm transition-colors hover:text-[#7C3AED]"
            to="/rooms"
          >
            <ArrowLeft size={16} />
            Voltar
          </Link>

          <img alt="letme ask" height={24} src={logo} width={96} />

          <Link
            className="flex items-center gap-2 rounded-xl bg-[#7C3AED]/10 px-4 py-2 font-semibold text-[#7C3AED] text-sm transition-colors hover:bg-[#7C3AED]/20"
            to={`/room/${params.roomId}/audio`}
          >
            <Radio size={15} />
            Gravar áudio
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl space-y-6 px-6 py-10">
        <div className="space-y-1">
          <h1 className="font-extrabold text-3xl text-gray-900">
            {room?.name ?? "Sala de Perguntas"}
          </h1>
          <p className="text-gray-400 text-sm">
            Faça perguntas e receba respostas com IA
          </p>
        </div>

        <div className="h-px bg-gray-200" />

        <QuestionForm roomId={params.roomId} />

        <QuestionList roomId={params.roomId} />
      </main>
    </div>
  )
}
