
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { MessageSquare } from "lucide-react";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { db } from "@/lib/db";
import { DataFrame } from "danfojs";

export default function AskPage() {
  const [apiKey, setApiKey] = useState("");
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState("");
  const [data, setData] = useState<DataFrame | null>(null);

  useEffect(() => {
    const loadData = async () => {
      const file = await db.files.toCollection().last();
      if (file) {
        const df = new DataFrame(file.data);
        setData(df);
      }
    };
    loadData();
  }, []);

  const handleSendMessage = async () => {
    if (!input || !apiKey || !data) return;

    const newMessages = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    setInput("");

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const chat = model.startChat({
      history: [
        {
          role: "user",
          parts: [{ text: `Here is my business data in JSON format: ${data.toJSON()}` }],
        },
        {
          role: "model",
          parts: [{ text: "I understand. I am ready to answer your questions about your business." }],
        },
      ],
      generationConfig: {
        maxOutputTokens: 1000,
      },
    });

    const result = await chat.sendMessage(input);
    const response = await result.response;
    const text = response.text();

    setMessages([...newMessages, { role: "model", content: text }]);
  };

  return (
    <div className="flex min-h-screen w-full bg-muted/40">
      <aside className="fixed inset-y-0 left-0 z-10 hidden w-60 flex-col border-r bg-background sm:flex">
        <div className="flex h-16 items-center border-b px-6">
          <a className="flex items-center gap-2 font-semibold" href="#">
            <span className="">LynqIQ</span>
          </a>
        </div>
        <nav className="flex-1 overflow-auto py-4">
          <ul className="grid items-start px-4 text-sm font-medium">
            <li>
              <Link
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
                href="/"
              >
                Dashboard
              </Link>
            </li>
            <li>
              <Link
                className="flex items-center gap-3 rounded-lg bg-muted px-3 py-2 text-primary transition-all hover:text-primary"
                href="/ask"
              >
                <MessageSquare className="h-4 w-4" />
                Ask My Business
              </Link>
            </li>
          </ul>
        </nav>
      </aside>
      <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-60">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
          <h1 className="text-lg font-semibold">Ask My Business</h1>
        </header>
        <main className="flex-1 p-4 sm:px-6 sm:py-0">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card className="col-span-1">
              <CardHeader>
                <CardTitle>API Key</CardTitle>
              </CardHeader>
              <CardContent>
                <Input
                  type="password"
                  placeholder="Enter your API key"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                />
              </CardContent>
            </Card>
            <Card className="col-span-2">
              <CardHeader>
                <CardTitle>Chat</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex h-[400px] flex-col justify-between rounded-lg border p-4">
                  <div className="flex-1 space-y-4 overflow-y-auto">
                    {messages.map((msg, i) => (
                      <div
                        key={i}
                        className={`flex ${msg.role === "user" ? "justify-end" : ""}`}>
                        <div
                          className={`max-w-xs rounded-lg p-3 ${msg.role === "user"
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted"
                            }`}>
                          {msg.content}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    <Input
                      placeholder="Type your message..."
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                    />
                    <Button onClick={handleSendMessage}>Send</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
