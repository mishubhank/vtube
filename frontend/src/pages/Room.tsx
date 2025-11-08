import { useEffect, useState, useRef, use } from "react";
import { useLocation, useParams } from "react-router-dom";
import YouTube from "react-youtube";

const Room = () => {
  const [videoId, setVideoId] = useState("");
  const [inputId, setInputId] = useState("");
  const handleVideoEvent = (data: any) => {
    const player = playerRef.current;
    if (!player) return;

    switch (data.action) {
      case "play":
        player.play();
        break;
      case "pause":
        player.pause();
        break;
      case "seek":
        const seekTime = Number(data.time ?? data.currentTime);
        if (!isNaN(seekTime)) {
          player.currentTime = seekTime;
        }
        break;
      case "changeVideo":
        setVideoId(data.videoId);
        break;
    }
  };
  const Broadcast = (action: any, videoId: string) => {
    wsRef.current?.send(
      JSON.stringify({
        type: "videoEvent",
        roomId,
        event: { action, videoId },
      })
    );
  };

  const [users, setUsers] = useState<string[]>([]);
  const { roomId } = useParams();
  const wsRef = useRef<WebSocket | null>(null);
  const playerRef = useRef<HTMLVideoElement | null>(null);

  const username = localStorage.getItem("username") || " jake";

  console.log(roomId, "room id extracted");
  console.log(videoId, "video Id is ");
  const onReady = (e: any) => (playerRef.current = e.target);
  const onPlay = () => handleVideoEvent("play");
  const onPause = () => handleVideoEvent("pause");
  const onStateChange = (e: any) => {
    if (e.data === 2) handleVideoEvent("pause");
    if (e.data === 1) handleVideoEvent("play");
  };
  const onSeek = () => {};
  useEffect(() => {
    const ws = new WebSocket("ws://localhost:3000");
    wsRef.current = ws;
    ws.onopen = () => {
      console.log("Connected to server, joining room", roomId);
      ws.send(JSON.stringify({ type: "join", roomId, username }));
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === "roomUpdate") {
        setUsers(data.users);
      } else if (data.type == "message") {
      } else if (data.type === "videoEvent") {
        handleVideoEvent(data.event);
      }
    };

    ws.onclose = () => {
      console.log("Disconnected from server");
    };

    return () => {
      ws.close();
    };
  }, [roomId, username]);

  return (
    <div className="m-10 p-10 flex flex-col">
      <h2 className="text-lg font-bold mb-4">Users in Room {roomId}</h2>
      <div className="mb-4 flex gap-2">
        <input
          type="text"
          placeholder="Enter YouTube video ID"
          className="px-3 py-2 border rounded-md flex-1"
          value={inputId}
          onChange={(e) => setInputId(e.target.value.trim())}
        />
        <button
          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
          onClick={() => {
            if (inputId) {
              setVideoId(inputId);
              Broadcast("changeVideo", inputId);
            }
          }}
        >
          Share Video
        </button>
      </div>

      {users.length === 0 ? (
        <p>No users yet...</p>
      ) : (
        <ul className="list-disc pl-6">
          {users.map((u, i) => (
            <li key={i}>{u}</li>
          ))}
        </ul>
      )}
      <YouTube
        videoId={videoId}
        opts={{ width: "640", height: "360" }}
        onReady={onReady}
        onPlay={onPlay}
        onPause={onPause}
        onStateChange={onStateChange}
        onPlaybackRateChange={onSeek}
      />
    </div>
  );
};

export default Room;
