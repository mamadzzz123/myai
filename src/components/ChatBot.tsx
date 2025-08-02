import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, AlertCircle, CheckCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Message {
  id: string;
  type: "user" | "bot";
  content: string;
  timestamp: Date;
  diagnosis?: {
    disease: string;
    confidence: number;
    symptoms: string[];
    recommendations: string[];
  };
}

export const ChatBot = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "bot",
      content: "سلام! من دکتر هوشمند هستم. لطفاً علائم خود را توضیح دهید تا بتوانم کمکتان کنم.",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const diseaseDatabase = {
    "سرماخوردگی": {
      symptoms: ["سرفه", "تب", "گلودرد", "آبریزش بینی", "خستگی"],
      recommendations: [
        "استراحت کافی داشته باشید",
        "مایعات زیادی بنوشید",
        "از داروهای ضد درد استفاده کنید",
        "در صورت تداوم علائم به پزشک مراجعه کنید"
      ]
    },
    "آنفولانزا": {
      symptoms: ["تب بالا", "لرز", "درد عضلات", "سردرد", "خستگی شدید"],
      recommendations: [
        "استراحت مطلق",
        "مصرف مایعات فراوان",
        "داروهای ضد تب",
        "مراجعه فوری به پزشک در صورت تشدید علائم"
      ]
    },
    "میگرن": {
      symptoms: ["سردرد شدید", "حساسیت به نور", "تهوع", "استفراغ"],
      recommendations: [
        "استراحت در مکانی تاریک و ساکت",
        "کمپرس سرد روی پیشانی",
        "مصرف داروهای ضد درد",
        "اجتناب از محرک‌های مؤثر"
      ]
    }
  };

  const analyzeSymptoms = (userInput: string): Message["diagnosis"] => {
    const input = userInput.toLowerCase();
    const scores: { [key: string]: number } = {};

    Object.entries(diseaseDatabase).forEach(([disease, data]) => {
      let score = 0;
      data.symptoms.forEach(symptom => {
        if (input.includes(symptom) || input.includes(symptom.toLowerCase())) {
          score += 1;
        }
      });
      
      if (score > 0) {
        scores[disease] = (score / data.symptoms.length) * 100;
      }
    });

    const topMatch = Object.entries(scores).sort((a, b) => b[1] - a[1])[0];
    
    if (topMatch && topMatch[1] > 30) {
      const disease = topMatch[0];
      return {
        disease,
        confidence: Math.round(topMatch[1]),
        symptoms: diseaseDatabase[disease as keyof typeof diseaseDatabase].symptoms,
        recommendations: diseaseDatabase[disease as keyof typeof diseaseDatabase].recommendations
      };
    }

    return undefined;
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate AI processing
    setTimeout(() => {
      const diagnosis = analyzeSymptoms(inputValue);
      
      let botResponse = "";
      if (diagnosis) {
        botResponse = `بر اساس علائم شما، احتمال ${diagnosis.disease} وجود دارد (اطمینان: ${diagnosis.confidence}%). لطفاً توصیه‌های زیر را دنبال کنید و در صورت تداوم علائم به پزشک مراجعه نمایید.`;
      } else {
        botResponse = "علائم شما به وضوح مشخص نیست. لطفاً علائم خود را دقیق‌تر توضیح دهید یا به پزشک مراجعه کنید.";
      }

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "bot",
        content: botResponse,
        timestamp: new Date(),
        diagnosis,
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 2000);
  };

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, isTyping]);

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] max-w-4xl mx-auto">
      <Card className="flex-1 flex flex-col">
        <CardHeader className="border-b">
          <CardTitle className="flex items-center gap-2">
            <Bot className="w-5 h-5 text-primary" />
            چت تشخیص پزشکی
          </CardTitle>
        </CardHeader>
        
        <CardContent className="flex-1 p-0">
          <ScrollArea className="h-full p-4" ref={scrollAreaRef}>
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${
                    message.type === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {message.type === "bot" && (
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-primary-foreground" />
                    </div>
                  )}
                  
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      message.type === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{message.content}</p>
                    
                    {message.diagnosis && (
                      <div className="mt-4 space-y-3 border-t pt-3">
                        <div className="flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 text-warning" />
                          <span className="font-medium">تشخیص احتمالی:</span>
                          <Badge variant="secondary">
                            {message.diagnosis.disease} - {message.diagnosis.confidence}%
                          </Badge>
                        </div>
                        
                        <div>
                          <p className="font-medium text-sm mb-2">علائم مرتبط:</p>
                          <div className="flex flex-wrap gap-1">
                            {message.diagnosis.symptoms.map((symptom, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {symptom}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <p className="font-medium text-sm mb-2 flex items-center gap-1">
                            <CheckCircle className="w-4 h-4 text-success" />
                            توصیه‌ها:
                          </p>
                          <ul className="text-xs space-y-1">
                            {message.diagnosis.recommendations.map((rec, index) => (
                              <li key={index} className="flex items-start gap-2">
                                <span className="text-accent">•</span>
                                {rec}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                    
                    <p className="text-xs opacity-70 mt-2">
                      {message.timestamp.toLocaleTimeString("fa-IR")}
                    </p>
                  </div>
                  
                  {message.type === "user" && (
                    <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-accent-foreground" />
                    </div>
                  )}
                </div>
              ))}
              
              {isTyping && (
                <div className="flex gap-3 justify-start">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <div className="bg-muted rounded-lg p-3">
                    <div className="flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span className="text-sm">در حال تحلیل علائم...</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
        </CardContent>
        
        <div className="border-t p-4">
          <div className="flex gap-2">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="علائم خود را توضیح دهید..."
              className="flex-1"
              onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
              disabled={isTyping}
            />
            <Button 
              onClick={handleSendMessage} 
              disabled={isTyping || !inputValue.trim()}
              size="icon"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};