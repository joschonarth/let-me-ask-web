import { useQuery } from "@tanstack/react-query"
import type { GetRoomResponse } from "./types/get-room-response"

export function useRoom(roomId: string) {
  return useQuery({
    queryKey: ["get-room", roomId],
    queryFn: async () => {
      const response = await fetch(`http://localhost:3333/rooms/${roomId}`)

      const result: GetRoomResponse = await response.json()

      return result
    },
  })
}
