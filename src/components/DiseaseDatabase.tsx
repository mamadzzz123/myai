import { useState } from "react";
import { Search, Filter, Eye, AlertCircle, Clock, Thermometer } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface Disease {
  id: string;
  name: string;
  category: string;
  severity: "low" | "medium" | "high" | "critical";
  symptoms: string[];
  description: string;
  causes: string[];
  treatments: string[];
  prevention: string[];
  duration: string;
  contagious: boolean;
}

const diseases: Disease[] = [
  {
    id: "1",
    name: "سرماخوردگی عادی",
    category: "تنفسی",
    severity: "low",
    symptoms: ["آبریزش بینی", "عطسه", "گلودرد خفیف", "خستگی", "سرفه خشک"],
    description: "عفونت ویروسی خفیف دستگاه تنفسی فوقانی که معمولاً خود به خود بهبود می‌یابد.",
    causes: ["ویروس ریینو", "ویروس کرونا", "آدنوویروس"],
    treatments: ["استراحت", "مصرف مایعات", "داروهای ضد درد", "شستشوی بینی با آب نمک"],
    prevention: ["شستن مرتب دست‌ها", "اجتناب از تماس با افراد بیمار", "تقویت سیستم ایمنی"],
    duration: "۷-۱۰ روز",
    contagious: true
  },
  {
    id: "2",
    name: "آنفولانزا",
    category: "تنفسی",
    severity: "medium",
    symptoms: ["تب بالا", "لرز", "درد عضلات", "سردرد شدید", "خستگی مفرط", "سرفه خشک"],
    description: "عفونت ویروسی حاد که می‌تواند منجر به عوارض جدی شود.",
    causes: ["ویروس آنفولانزا A", "ویروس آنفولانزا B", "ویروس آنفولانزا C"],
    treatments: ["داروهای ضد ویروس", "استراحت کامل", "مایعات فراوان", "داروهای ضد تب"],
    prevention: ["واکسیناسیون سالانه", "رعایت بهداشت فردی", "اجتناب از اجتماعات"],
    duration: "۱-۲ هفته",
    contagious: true
  },
  {
    id: "3",
    name: "میگرن",
    category: "عصبی",
    severity: "medium",
    symptoms: ["سردرد یک طرفه", "تهوع", "استفراغ", "حساسیت به نور", "حساسیت به صدا"],
    description: "نوعی سردرد مزمن که با حملات تکراری همراه است.",
    causes: ["تغییرات هورمونی", "استرس", "تغییر الگوی خواب", "برخی غذاها"],
    treatments: ["داروهای مخصوص میگرن", "استراحت در تاریکی", "کمپرس سرد", "تکنیک‌های آرامش"],
    prevention: ["شناسایی و اجتناب از محرک‌ها", "ورزش منظم", "خواب کافی", "مدیریت استرس"],
    duration: "۴-۷۲ ساعت",
    contagious: false
  },
  {
    id: "4",
    name: "آسم",
    category: "تنفسی",
    severity: "high",
    symptoms: ["تنگی نفس", "خس خس سینه", "سرفه مداوم", "فشردگی قفسه سینه"],
    description: "بیماری مزمن تنفسی که راه‌های هوایی را تحت تأثیر قرار می‌دهد.",
    causes: ["آلرژن‌ها", "ورزش", "هوای سرد", "استرس", "عفونت‌های تنفسی"],
    treatments: ["اسپری‌های برونش‌گشا", "داروهای ضد التهاب", "اجتناب از محرک‌ها"],
    prevention: ["شناسایی محرک‌ها", "مصرف منظم دارو", "واکسیناسیون", "هوای تمیز"],
    duration: "مزمن",
    contagious: false
  },
  {
    id: "5",
    name: "فشار خون بالا",
    category: "قلبی عروقی",
    severity: "high",
    symptoms: ["سردرد", "تاری دید", "درد قفسه سینه", "تنگی نفس", "خونریزی بینی"],
    description: "وضعیتی که فشار خون در عروق بالاتر از حد طبیعی است.",
    causes: ["رژیم غذایی نامناسب", "کم تحرکی", "استرس", "چاقی", "سیگار"],
    treatments: ["تغییر سبک زندگی", "داروهای کاهش فشار خون", "رژیم غذایی", "ورزش"],
    prevention: ["رژیم غذایی سالم", "ورزش منظم", "کاهش وزن", "مدیریت استرس"],
    duration: "مزمن",
    contagious: false
  }
];

const severityConfig = {
  low: { label: "خفیف", color: "bg-success", textColor: "text-success" },
  medium: { label: "متوسط", color: "bg-warning", textColor: "text-warning" },
  high: { label: "شدید", color: "bg-destructive", textColor: "text-destructive" },
  critical: { label: "بحرانی", color: "bg-destructive", textColor: "text-destructive" }
};

export const DiseaseDatabase = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedSeverity, setSelectedSeverity] = useState("all");

  const categories = Array.from(new Set(diseases.map(d => d.category)));

  const filteredDiseases = diseases.filter(disease => {
    const matchesSearch = disease.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         disease.symptoms.some(symptom => symptom.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === "all" || disease.category === selectedCategory;
    const matchesSeverity = selectedSeverity === "all" || disease.severity === selectedSeverity;
    
    return matchesSearch && matchesCategory && matchesSeverity;
  });

  return (
    <div className="space-y-6 p-6 max-w-7xl mx-auto">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold">فهرست بیماری‌ها</h1>
          <Badge variant="secondary">{filteredDiseases.length} بیماری</Badge>
        </div>
        
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="جستجو در نام بیماری یا علائم..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="دسته‌بندی" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">همه دسته‌ها</SelectItem>
              {categories.map(category => (
                <SelectItem key={category} value={category}>{category}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedSeverity} onValueChange={setSelectedSeverity}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="شدت" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">همه سطوح</SelectItem>
              <SelectItem value="low">خفیف</SelectItem>
              <SelectItem value="medium">متوسط</SelectItem>
              <SelectItem value="high">شدید</SelectItem>
              <SelectItem value="critical">بحرانی</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Disease Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDiseases.map((disease) => (
          <Card key={disease.id} className="hover:shadow-elegant transition-all duration-300">
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle className="text-lg">{disease.name}</CardTitle>
                <div className="flex gap-2">
                  <Badge variant="outline">{disease.category}</Badge>
                  <Badge 
                    variant="secondary" 
                    className={severityConfig[disease.severity].textColor}
                  >
                    {severityConfig[disease.severity].label}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">{disease.description}</p>
              
              <div>
                <h4 className="font-medium text-sm mb-2">علائم اصلی:</h4>
                <div className="flex flex-wrap gap-1">
                  {disease.symptoms.slice(0, 3).map((symptom, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {symptom}
                    </Badge>
                  ))}
                  {disease.symptoms.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{disease.symptoms.length - 3} مورد دیگر
                    </Badge>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {disease.duration}
                  </div>
                  {disease.contagious && (
                    <div className="flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 text-warning" />
                      مسری
                    </div>
                  )}
                </div>
                
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4 mr-1" />
                      جزئیات
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle className="flex items-center gap-2">
                        {disease.name}
                        <Badge 
                          variant="secondary" 
                          className={severityConfig[disease.severity].textColor}
                        >
                          {severityConfig[disease.severity].label}
                        </Badge>
                      </DialogTitle>
                    </DialogHeader>
                    
                    <div className="space-y-6">
                      <div>
                        <h3 className="font-semibold mb-2">توضیحات</h3>
                        <p className="text-sm text-muted-foreground">{disease.description}</p>
                      </div>

                      <div>
                        <h3 className="font-semibold mb-2">علائم</h3>
                        <div className="grid grid-cols-2 gap-2">
                          {disease.symptoms.map((symptom, index) => (
                            <div key={index} className="flex items-center gap-2 text-sm">
                              <div className="w-2 h-2 rounded-full bg-primary" />
                              {symptom}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h3 className="font-semibold mb-2">علل احتمالی</h3>
                        <ul className="space-y-1">
                          {disease.causes.map((cause, index) => (
                            <li key={index} className="text-sm flex items-start gap-2">
                              <span className="text-accent">•</span>
                              {cause}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="font-semibold mb-2">درمان</h3>
                        <ul className="space-y-1">
                          {disease.treatments.map((treatment, index) => (
                            <li key={index} className="text-sm flex items-start gap-2">
                              <span className="text-success">•</span>
                              {treatment}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="font-semibold mb-2">پیشگیری</h3>
                        <ul className="space-y-1">
                          {disease.prevention.map((prevention, index) => (
                            <li key={index} className="text-sm flex items-start gap-2">
                              <span className="text-warning">•</span>
                              {prevention}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                        <div>
                          <span className="font-medium">مدت زمان: </span>
                          <span className="text-muted-foreground">{disease.duration}</span>
                        </div>
                        <div>
                          <span className="font-medium">سرایت: </span>
                          <span className="text-muted-foreground">
                            {disease.contagious ? "مسری" : "غیر مسری"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredDiseases.length === 0 && (
        <Card className="p-8 text-center">
          <div className="flex flex-col items-center gap-4">
            <Search className="w-12 h-12 text-muted-foreground" />
            <div>
              <h3 className="font-semibold">موردی یافت نشد</h3>
              <p className="text-muted-foreground">لطفاً عبارت جستجو یا فیلترها را تغییر دهید</p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};