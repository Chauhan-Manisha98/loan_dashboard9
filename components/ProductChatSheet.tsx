'use client';
//import { Sheet, SheetContent, SheetHeader, SheetTitle } from '.@/components/ui';

//import { Sheet, SheetContent, SheetHeader, SheetTitle, Button , Textarea } from '@/components/ui';
import { Sheet } from './ui/sheet';
import { SheetContent } from './ui/sheet';
import { SheetHeader } from './ui/sheet';
import { Button } from './ui/button';
import { SheetTitle } from './ui/sheet';
import { Textarea } from './ui/textarea';
import { useState } from 'react';


export default function ProductChatSheet({ open, setOpen, product }: any) {
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState("");

  async function sendMessage() {
    if (!input.trim()) return;

    const userMessage = { role: "user", content: input };

    // Add user's message immediately
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product.id,
          message: input,
          history: messages,
        }),
      });

      const data = await res.json();

      const botMessage = {
        role: "assistant",
        content: data.answer || "Sorry, no answer available.",
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Error connecting to AI." },
      ]);
    }

    setLoading(false);
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent className="w-[400px] sm:w-[450px] flex flex-col">
        <SheetHeader>
          <SheetTitle className="text-xl font-bold">
            {product.name}
          </SheetTitle>
          <p className="text-sm text-gray-600">{product.bank}</p>
          <p className="text-sm font-medium">{product.rate_apr}% APR</p>
        </SheetHeader>

        {/* CHAT BOX */}
        <div className="flex-1 mt-4 space-y-3 overflow-y-auto pr-2">
          {messages.map((m, index) => (
            <div
              key={index}
              className={`p-2 rounded-lg text-sm max-w-[80%] ${
                m.role === "user"
                  ? "bg-blue-600 text-white ml-auto"
                  : "bg-gray-200 text-gray-900"
              }`}
            >
              {m.content}
            </div>
          ))}

          {loading && (
            <div className="p-2 rounded-lg bg-gray-300 text-gray-800 text-sm w-fit">
              Typing...
            </div>
          )}
        </div>

        {/* INPUT BOX */}
        <div className="mt-4 flex gap-2">
          <Textarea
            placeholder="Ask something about this loan..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1"
          />

          <Button onClick={sendMessage} disabled={loading}>
            Send
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
