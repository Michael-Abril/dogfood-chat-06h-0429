export const dynamic = 'force-dynamic';

export default function ChatPage() {
  return (
    <main className="flex flex-col h-screen p-4">
      <h1 className="text-2xl font-bold mb-4">Live Chat</h1>
      <div className="flex-1 border rounded-lg p-4 bg-gray-50 overflow-y-auto mb-4">
        <p className="text-gray-500 text-center mt-8">Connect to start chatting</p>
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Type a message..."
          className="flex-1 border rounded px-3 py-2"
          disabled
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded" disabled>
          Send
        </button>
      </div>
      <p className="text-xs text-gray-400 mt-2">WebSocket: ws://[server]/api/ws</p>
    </main>
  );
}
