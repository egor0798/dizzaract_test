import React from 'react'
import { useChatStore } from './store'
import { MessageList } from './components/MessageList'
import { ChatInput } from './components/ChatInput'
import {ChatHeader} from "./components/ChatHeader.tsx";

export const ChatPage: React.FC = () => {
  const { messages, isThinking, selectedModelId, setSelectedModelId, sendMessage, stopGenerating } =
    useChatStore()

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <ChatHeader selectedModel={selectedModelId} isThinking={isThinking} />

      {/* Messages */}
      <MessageList messages={messages} isThinking={isThinking} />

      {/* Input */}
      <ChatInput
        isThinking={isThinking}
        selectedModelId={selectedModelId}
        onModelChange={setSelectedModelId}
        onSend={sendMessage}
        onStop={stopGenerating}
      />
    </div>
  )
}
