import { ArrowLeft, Mic, MicOff, Radio } from "lucide-react"
import { useRef, useState } from "react"
import { Link, Navigate, useParams } from "react-router-dom"
import logo from "../assets/logo.svg"

const isRecordingSupported =
  !!navigator.mediaDevices &&
  typeof navigator.mediaDevices.getUserMedia === "function" &&
  typeof window.MediaRecorder === "function"

type RoomParams = {
  roomId: string
}

export function RecordRoomAudio() {
  const params = useParams<RoomParams>()
  const [isRecording, setIsRecording] = useState(false)
  const recorder = useRef<MediaRecorder | null>(null)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  function stopRecording() {
    setIsRecording(false)
    if (recorder.current && recorder.current.state !== "inactive") {
      recorder.current.stop()
    }
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }
  }

  async function uploadAudio(audio: Blob) {
    const formData = new FormData()
    formData.append("file", audio, "audio.webm")
    const response = await fetch(
      `http://localhost:3333/rooms/${params.roomId}/audio`,
      { method: "POST", body: formData }
    )
    const result = await response.json()
    console.log(result)
  }

  function createRecorder(audio: MediaStream) {
    recorder.current = new MediaRecorder(audio, {
      mimeType: "audio/webm",
      audioBitsPerSecond: 64_000,
    })
    recorder.current.ondataavailable = (event) => {
      if (event.data.size > 0) {
        uploadAudio(event.data)
      }
    }
    recorder.current.start()
  }

  async function startRecording() {
    if (!isRecordingSupported) {
      // biome-ignore lint/suspicious/noAlert: <explanation: simple user feedback>
      alert("O seu navegador não suporta gravação!")
      return
    }
    setIsRecording(true)
    const audio = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        sampleRate: 44_100,
      },
    })
    createRecorder(audio)
    intervalRef.current = setInterval(() => {
      recorder.current?.stop()
      createRecorder(audio)
    }, 5000)
  }

  if (!params.roomId) {
    return <Navigate replace to="/" />
  }

  return (
    <div className="min-h-screen bg-[#F8F8F8]">
      <header className="border-gray-200 border-b bg-white px-6 py-4">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <Link
            className="flex items-center gap-2 font-medium text-gray-500 text-sm transition-colors hover:text-[#7C3AED]"
            to={`/room/${params.roomId}`}
          >
            <ArrowLeft size={16} />
            Voltar
          </Link>

          <img alt="letme ask" height={24} src={logo} width={96} />

          <div className="w-16" />
        </div>
      </header>

      <main className="mx-auto flex max-w-3xl flex-col items-center justify-center gap-10 px-6 py-24">
        <div className="space-y-2 text-center">
          <h1 className="font-extrabold text-3xl text-gray-900">
            Gravação de áudio
          </h1>
          <p className="text-gray-400 text-sm">
            Grave sua voz para gerar perguntas automaticamente com IA
          </p>
        </div>

        <div className="relative flex items-center justify-center">
          {isRecording && (
            <>
              <span className="absolute inline-flex h-36 w-36 animate-ping rounded-full bg-[#7C3AED]/20" />
              <span className="absolute inline-flex h-28 w-28 rounded-full bg-[#7C3AED]/10" />
            </>
          )}

          <button
            className={`relative z-10 flex h-24 w-24 items-center justify-center rounded-full shadow-lg transition-all duration-300 ${
              isRecording
                ? "bg-red-500 hover:bg-red-600 active:bg-red-700"
                : "bg-[#7C3AED] hover:bg-[#6D28D9] active:bg-[#5B21B6]"
            }
            `}
            onClick={isRecording ? stopRecording : startRecording}
            type="button"
          >
            {isRecording ? (
              <MicOff className="text-white" size={32} />
            ) : (
              <Mic className="text-white" size={32} />
            )}
          </button>
        </div>

        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-2">
            <span
              className={`h-2 w-2 rounded-full ${isRecording ? "animate-pulse bg-red-500" : "bg-gray-300"}`}
            />
            <span
              className={`font-medium text-sm ${isRecording ? "text-red-500" : "text-gray-400"}`}
            >
              {isRecording ? "Gravando..." : "Pausado"}
            </span>
          </div>

          <p className="max-w-xs text-center text-gray-300 text-xs">
            {isRecording
              ? "O áudio está sendo capturado e enviado a cada 5 segundos"
              : "Clique no botão acima para iniciar a gravação"}
          </p>
        </div>

        {!isRecordingSupported && (
          <div className="rounded-xl border border-red-100 bg-red-50 px-5 py-4 text-center">
            <p className="font-medium text-red-500 text-sm">
              Seu navegador não suporta gravação de áudio
            </p>
          </div>
        )}

        {isRecordingSupported && (
          <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-gray-400 text-xs">
            <Radio className="text-[#7C3AED]" size={13} />
            Áudio enviado com qualidade de 64kbps · webm
          </div>
        )}
      </main>
    </div>
  )
}
