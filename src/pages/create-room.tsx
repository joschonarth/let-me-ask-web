import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import z from "zod"
import { AuthLayout } from "@/components/auth-layout"
import { useCreateRoom } from "@/http/use-create-room"
import logo from "../assets/logo.svg"

const createRoomSchema = z.object({
  name: z.string().min(3, { message: "Inclua no mínimo 3 caracteres" }),
})

type CreateRoomFormData = z.infer<typeof createRoomSchema>

export function CreateRoom() {
  const navigate = useNavigate()
  const { mutateAsync: createRoom } = useCreateRoom()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreateRoomFormData>({
    resolver: zodResolver(createRoomSchema),
    defaultValues: { name: "" },
  })

  async function handleCreateRoom({ name }: CreateRoomFormData) {
    const { roomId } = await createRoom({ name, description: "" })
    navigate(`/room/${roomId}`)
  }

  return (
    <AuthLayout>
      <div className="flex w-full max-w-[400px] flex-col items-center gap-8">
        <img
          alt="letme ask"
          className="h-10"
          height={40}
          src={logo}
          width={160}
        />

        <div className="flex w-full flex-col gap-5">
          <h2 className="text-center font-bold text-2xl text-gray-900">
            Crie uma nova sala
          </h2>

          <form
            className="flex flex-col gap-3"
            onSubmit={handleSubmit(handleCreateRoom)}
          >
            <div className="flex flex-col gap-1">
              <input
                {...register("name")}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-gray-700 text-sm placeholder-gray-400 outline-none transition-all focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20"
                placeholder="Nome da sala"
              />
              {errors.name && (
                <span className="px-1 text-red-500 text-xs">
                  {errors.name.message}
                </span>
              )}
            </div>

            <button
              className="w-full rounded-xl bg-[#7C3AED] py-3.5 font-semibold text-sm text-white transition-colors hover:bg-[#6D28D9] active:bg-[#5B21B6] disabled:cursor-not-allowed disabled:opacity-60"
              disabled={isSubmitting}
              type="submit"
            >
              {isSubmitting ? "Criando..." : "Criar sala"}
            </button>
          </form>

          <p className="text-center text-gray-500 text-sm">
            Quer entrar em uma sala já existente?{" "}
            <button
              className="font-medium text-[#7C3AED] hover:underline"
              onClick={() => navigate("/rooms")}
              type="button"
            >
              Clique aqui
            </button>
          </p>
        </div>
      </div>
    </AuthLayout>
  )
}
