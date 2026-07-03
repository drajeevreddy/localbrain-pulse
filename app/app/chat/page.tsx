import { ChatWindow } from "@/components/chat/ChatWindow";

export default function ChatPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">AI Coach Chat</h1>
      <ChatWindow />
    </div>
  );
}
