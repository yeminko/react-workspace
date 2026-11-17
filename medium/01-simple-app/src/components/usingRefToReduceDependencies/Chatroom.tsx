import { useEffect, useEffectEvent } from "react";

interface Props {
  roomId: string;
  nightTheme: boolean;
}

export default function Chatroom({ roomId, nightTheme }: Props) {
  const isNightTheme = useEffectEvent(() => nightTheme);

  useEffect(() => {
    if (isNightTheme()) {
      console.log(`Good night from room ${roomId}`);
    } else {
      console.log(`Good day from room ${roomId}.`);
    }
  }, [roomId]);

  return <div>You are in room {roomId}</div>;
}
