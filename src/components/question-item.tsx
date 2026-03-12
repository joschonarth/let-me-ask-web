import { Bot, Loader2, MessageSquare } from "lucide-react"
import { dayjs } from "@/lib/dayjs"

interface Question {
  answer?: string | null
  createdAt: string
  id: string
  isGeneratingAnswer?: boolean
  question: string
}

interface QuestionItemProps {
  question: Question
}

export function QuestionItem({ question }: QuestionItemProps) {
  return (
    <div className="space-y-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      {/* Question */}
      <div className="flex items-start gap-3">
        <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#7C3AED]/10">
          <MessageSquare className="text-[#7C3AED]" size={15} />
        </div>
        <div className="flex-1 space-y-1">
          <p className="font-semibold text-gray-900 text-sm">Pergunta</p>
          <p className="whitespace-pre-line text-gray-500 text-sm leading-relaxed">
            {question.question}
          </p>
        </div>
      </div>

      {(!!question.answer || question.isGeneratingAnswer) && (
        <div className="h-px bg-gray-100" />
      )}

      {(!!question.answer || question.isGeneratingAnswer) && (
        <div className="flex items-start gap-3">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#7C3AED]/10">
            <Bot className="text-[#7C3AED]" size={15} />
          </div>
          <div className="flex-1 space-y-1">
            <p className="font-semibold text-gray-900 text-sm">
              Resposta da IA
            </p>

            {question.isGeneratingAnswer ? (
              <div className="flex items-center gap-2">
                <Loader2 className="animate-spin text-[#7C3AED]" size={14} />
                <span className="text-[#7C3AED] text-sm italic">
                  Gerando resposta...
                </span>
              </div>
            ) : (
              <p className="whitespace-pre-line text-gray-500 text-sm leading-relaxed">
                {question.answer}
              </p>
            )}
          </div>
        </div>
      )}

      <div className="flex justify-end">
        <span className="text-gray-300 text-xs">
          {dayjs(question.createdAt).toNow()}
        </span>
      </div>
    </div>
  )
}
