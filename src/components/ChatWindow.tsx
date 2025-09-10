import { useState, useRef, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Send, Bot, User, Zap, AlertTriangle } from "lucide-react";

interface Message {
  id: string;
  type: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const mockResponses = [
  "Based on the current threat analysis, I've detected elevated brute force activity from IP 192.168.1.105. This appears to be an automated attack targeting your admin accounts.",
  "The unusual network traffic spike from SRV-001 could indicate data exfiltration. I recommend immediately isolating this server and reviewing outbound connections.",
  "Geographic anomaly detected: The login from Russia for admin@company.com shows a 95% probability of being malicious. I suggest implementing additional MFA for this account.",
  "Current security posture shows 15,621 threats detected today. The AI confidence score is 87% for critical alerts. Would you like me to prioritize the top 5 threats?",
  "Port scanning activity from 45.123.78.90 suggests reconnaissance phase of an attack. I recommend blocking this IP range and monitoring for similar patterns."
];

export function ChatWindow() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "assistant",
      content: "Hello! I'm your Wazuh AI Security Assistant. I can help you analyze threats, investigate suspicious activities, and provide security recommendations based on your log data. How can I assist you today?",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    // Simulate AI response delay
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: mockResponses[Math.floor(Math.random() * mockResponses.length)],
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsLoading(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <Card className="p-6 shadow-card border-border/50 bg-card/95 backdrop-blur-sm flex flex-col h-[800px]">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-primary/20">
          <Bot className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-foreground">Security AI Assistant</h3>
          <p className="text-sm text-muted-foreground">Ask questions about threats, get AI-powered analysis</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge className="bg-success/20 text-success border-success/30">
            <Zap className="w-3 h-3 mr-1" />
            Online
          </Badge>
        </div>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4 min-h-0 max-h-[700px]">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-3 ${message.type === "user" ? "justify-end" : "justify-start"}`}
          >
            {message.type === "assistant" && (
              <div className="p-2 rounded-lg bg-primary/20 flex-shrink-0 mt-1">
                <Bot className="w-4 h-4 text-primary" />
              </div>
            )}
            
            <div
              className={`max-w-[80%] p-4 rounded-lg ${
                message.type === "user"
                  ? "bg-primary/10 border border-primary/20 text-foreground"
                  : "bg-secondary/50 border border-border/30 text-foreground"
              }`}
            >
              <p className="text-sm leading-relaxed">{message.content}</p>
              <span className="text-xs text-muted-foreground mt-2 block">
                {message.timestamp.toLocaleTimeString()}
              </span>
            </div>

            {message.type === "user" && (
              <div className="p-2 rounded-lg bg-accent/20 flex-shrink-0 mt-1">
                <User className="w-4 h-4 text-accent" />
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex gap-3 justify-start">
            <div className="p-2 rounded-lg bg-primary/20 flex-shrink-0 mt-1">
              <Bot className="w-4 h-4 text-primary" />
            </div>
            <div className="bg-secondary/50 border border-border/30 p-4 rounded-lg">
              <div className="flex items-center gap-2">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                </div>
                <span className="text-sm text-muted-foreground">AI is analyzing...</span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t border-border/30 pt-4 mt-auto">
        <div className="flex gap-3">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about security threats, suspicious IPs, or request analysis..."
            className="flex-1 bg-secondary/30 border-border/30 focus:border-primary/50"
            disabled={isLoading}
          />
          <Button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isLoading}
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
            size="icon"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
        
        <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
          <AlertTriangle className="w-3 h-3" />
          <span>AI responses are based on current security data and may require verification</span>
        </div>
      </div>
    </Card>
  );
}