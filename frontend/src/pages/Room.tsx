import { useEffect, useState } from "react";

const Room = () => {
  const [users, setUsers] = useState<string[]>([]);
  const roomId = 4;
  const username = "jai mata di lets rock";

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:3000");

    ws.onopen = () => {
      console.log("Connected to server, joining room", roomId);
      ws.send(JSON.stringify({ type: "join", roomId, username }));
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === "roomUpdate") {
        setUsers(data.users);
      }
    };
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === "texting") {
        setUsers(data.users);
      }
    };

    ws.onclose = () => {
      console.log("Disconnected from server");
    };

    return () => {
      ws.close();
    };
  }, []);

  return (
    <div className="m-10 p-10 flex flex-col">
      <h2 className="text-lg font-bold mb-4">Users in Room {roomId}</h2>

      {users.length === 0 ? (
        <p>No users yet...</p>
      ) : (
        <ul className="list-disc pl-6">
          {users.map((u, i) => (
            <li key={i}>{u}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Room;
