import { ArrowLeft, Brain, Shield, Zap, Users, TrendingUp, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import heroImage from "@/assets/medical-hero.jpg";

interface HomePageProps {
  onSectionChange: (section: string) => void;
}

export const HomePage = ({ onSectionChange }: HomePageProps) => {
  const features = [
    {
      icon: Brain,
      title: "هوش مصنوعی پیشرفته",
      description: "سیستم تشخیص مبتنی بر الگوریتم‌های پیشرفته یادگیری ماشین",
      color: "text-primary"
    },
    {
      icon: Shield,
      title: "امنیت بالا",
      description: "حفظ حریم خصوصی و امنیت کامل اطلاعات پزشکی شما",
      color: "text-accent"
    },
    {
      icon: Zap,
      title: "تشخیص سریع",
      description: "دریافت نتایج تشخیص در کمتر از 30 ثانیه",
      color: "text-warning"
    },
    {
      icon: Users,
      title: "مشاوره تخصصی",
      description: "دسترسی به پزشکان متخصص برای مشاوره تکمیلی",
      color: "text-success"
    }
  ];

  const stats = [
    { value: "94.2%", label: "دقت تشخیص" },
    { value: "156+", label: "نوع بیماری" },
    { value: "2.3s", label: "سرعت پردازش" },
    { value: "50k+", label: "کاربر راضی" }
  ];

  const benefits = [
    "تشخیص ۲۴ ساعته و ۷ روز هفته",
    "پایگاه داده جامع بیماری‌ها",
    "راهنمایی‌های درمانی تخصصی",
    "پیگیری وضعیت سلامت",
    "ارجاع به متخصصین مناسب",
    "گزارش‌های تحلیلی دقیق"
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-6 text-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 to-background/70" />
        
        <div className="relative max-w-4xl mx-auto space-y-8">
          <div className="space-y-4">
            <Badge variant="secondary" className="text-primary">
              سیستم تشخیص پزشکی هوشمند
            </Badge>
            
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              دکتر{" "}
              <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                هوشمند
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              اولین سیستم تشخیص پزشکی مبتنی بر هوش مصنوعی که با دقت بالا و سرعت فوق‌العاده 
              علائم شما را تحلیل کرده و راهکارهای درمانی ارائه می‌دهد
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="text-lg px-8 py-6"
              onClick={() => onSectionChange("chat")}
            >
              شروع تشخیص
              <ArrowLeft className="mr-2 h-5 w-5" />
            </Button>
            
            <Button 
              variant="outline" 
              size="lg" 
              className="text-lg px-8 py-6"
              onClick={() => onSectionChange("diseases")}
            >
              مطالعه بیماری‌ها
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">ویژگی‌های منحصر به فرد</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              تکنولوژی پیشرفته و خدمات تخصصی برای ارائه بهترین تجربه تشخیص پزشکی
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="group hover:shadow-elegant transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6 text-center">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/10 to-primary-glow/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className={`w-8 h-8 ${feature.color}`} />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">چرا دکتر هوشمند؟</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                سیستم ما با استفاده از جدیدترین تکنولوژی‌های هوش مصنوعی و پایگاه داده 
                گسترده‌ای از بیماری‌ها، قادر به ارائه تشخیص‌های دقیق و راهنمایی‌های مفید است.
              </p>
              
              <div className="space-y-3">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Button 
                  size="lg"
                  onClick={() => onSectionChange("dashboard")}
                  className="group"
                >
                  مشاهده آمار عملکرد
                  <TrendingUp className="mr-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl blur-3xl" />
              <Card className="relative bg-card/80 backdrop-blur">
                <CardContent className="p-8">
                  <div className="space-y-6">
                    <div className="text-center">
                      <Brain className="w-16 h-16 mx-auto text-primary mb-4" />
                      <h3 className="text-xl font-semibold mb-2">تجربه هوشمند</h3>
                      <p className="text-muted-foreground">
                        سیستم یادگیری ماشین ما با هر تشخیص بهتر می‌شود
                      </p>
                    </div>
                    
                    <div className="border-t pt-6">
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold text-primary">24/7</div>
                          <div className="text-sm text-muted-foreground">دسترسی</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-accent">AI</div>
                          <div className="text-sm text-muted-foreground">پیشرفته</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">آماده برای شروع؟</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            همین الان علائم خود را وارد کنید و از خدمات تشخیص هوشمند ما استفاده کنید
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="text-lg px-8 py-6"
              onClick={() => onSectionChange("chat")}
            >
              شروع تشخیص رایگان
              <ArrowLeft className="mr-2 h-5 w-5" />
            </Button>
            
            <Button 
              variant="outline" 
              size="lg" 
              className="text-lg px-8 py-6"
              onClick={() => onSectionChange("diseases")}
            >
              مطالعه اطلاعات پزشکی
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};