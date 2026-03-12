import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { useCreateQuestion } from "@/http/use-create-question"

const createQuestionSchema = z.object({
  question: z
    .string()
    .min(1, "Pergunta é obrigatória")
    .min(10, "Pergunta deve ter pelo menos 10 caracteres")
    .max(500, "Pergunta deve ter menos de 500 caracteres"),
})

type CreateQuestionFormData = z.infer<typeof createQuestionSchema>

interface QuestionFormProps {
  roomId: string
}

export function QuestionForm({ roomId }: QuestionFormProps) {
  const { mutateAsync: createQuestion } = useCreateQuestion(roomId)

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CreateQuestionFormData>({
    resolver: zodResolver(createQuestionSchema),
    defaultValues: { question: "" },
  })

  async function handleCreateQuestion(data: CreateQuestionFormData) {
    await createQuestion(data)
    reset()
  }

  const questionValue = watch("question")
  const charCount = questionValue?.length ?? 0

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-4 space-y-0.5">
        <h3 className="font-bold text-base text-gray-900">
          Fazer uma pergunta
        </h3>
        <p className="text-gray-400 text-xs">
          Digite sua pergunta abaixo para receber uma resposta gerada por I.A.
        </p>
      </div>

      <form
        className="flex flex-col gap-3"
        onSubmit={handleSubmit(handleCreateQuestion)}
      >
        <div className="flex flex-col gap-1">
          <div className="relative">
            <textarea
              {...register("question")}
              className="w-full resize-none rounded-xl border border-gray-200 bg-[#F8F8F8] px-4 py-3 text-gray-700 text-sm placeholder-gray-400 outline-none transition-all focus:border-[#7C3AED] focus:bg-white focus:ring-2 focus:ring-[#7C3AED]/20 disabled:cursor-not-allowed disabled:opacity-60"
              disabled={isSubmitting}
              placeholder="O que você gostaria de saber?"
              rows={4}
            />
            <span className="absolute right-3 bottom-3 select-none text-[11px] text-gray-300">
              {charCount}/500
            </span>
          </div>

          {errors.question && (
            <span className="px-1 text-red-500 text-xs">
              {errors.question.message}
            </span>
          )}
        </div>

        <button
          className="w-full rounded-xl bg-[#7C3AED] py-3 font-semibold text-sm text-white transition-colors hover:bg-[#6D28D9] active:bg-[#5B21B6] disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? "Enviando..." : "Enviar pergunta"}
        </button>
      </form>
    </div>
  )
}
