import { MessageSquare } from "lucide-react"
import { useRoomQuestions } from "@/http/use-room-questions"
import { QuestionItem } from "./question-item"

interface QuestionListProps {
  roomId: string
}

export function QuestionList(props: QuestionListProps) {
  const { data } = useRoomQuestions(props.roomId)

  const hasQuestions = data && data.length > 0

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-2xl text-gray-900">
          Perguntas & Respostas
        </h2>

        {hasQuestions && (
          <span className="flex items-center gap-1.5 rounded-full bg-[#7C3AED]/10 px-3 py-1 font-semibold text-[#7C3AED] text-xs">
            <MessageSquare size={12} />
            {data.length} {data.length === 1 ? "pergunta" : "perguntas"}
          </span>
        )}
      </div>

      <div className="h-px w-full bg-gray-200" />

      {!hasQuestions && (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-gray-200 border-dashed bg-[#F8F8F8] py-14 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#7C3AED]/10">
            <MessageSquare className="text-[#7C3AED]" size={22} />
          </div>
          <div className="space-y-1">
            <p className="font-semibold text-gray-700 text-sm">
              Nenhuma pergunta ainda
            </p>
            <p className="text-gray-400 text-xs">
              Seja o primeiro a fazer uma pergunta nesta sala
            </p>
          </div>
        </div>
      )}

      {hasQuestions && (
        <ul className="space-y-3">
          {data.map((question) => (
            <li key={question.id}>
              <QuestionItem question={question} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
