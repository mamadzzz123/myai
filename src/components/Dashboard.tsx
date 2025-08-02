import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  Activity, 
  TrendingUp, 
  Heart,
  Brain,
  Stethoscope,
  AlertTriangle,
  CheckCircle
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";

const monthlyData = [
  { month: "فروردین", consultations: 245, diagnoses: 189 },
  { month: "اردیبهشت", consultations: 289, diagnoses: 234 },
  { month: "خرداد", consultations: 324, diagnoses: 267 },
  { month: "تیر", consultations: 378, diagnoses: 298 },
  { month: "مرداد", consultations: 412, diagnoses: 334 },
  { month: "شهریور", consultations: 456, diagnoses: 389 },
];

const diseaseStats = [
  { name: "سرماخوردگی", value: 35, color: "#0ea5e9" },
  { name: "آنفولانزا", value: 25, color: "#22c55e" },
  { name: "میگرن", value: 20, color: "#f59e0b" },
  { name: "آسم", value: 12, color: "#ef4444" },
  { name: "سایر", value: 8, color: "#8b5cf6" },
];

const accuracyData = [
  { week: "هفته 1", accuracy: 85 },
  { week: "هفته 2", accuracy: 87 },
  { week: "هفته 3", accuracy: 91 },
  { week: "هفته 4", accuracy: 89 },
  { week: "هفته 5", accuracy: 93 },
  { week: "هفته 6", accuracy: 95 },
];

export const Dashboard = () => {
  return (
    <div className="space-y-6 p-6 max-w-7xl mx-auto">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-primary/10 to-primary-glow/10 border-primary/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-primary">کل مشاوره‌ها</p>
                <p className="text-2xl font-bold">2,456</p>
                <p className="text-xs text-muted-foreground">+12% از ماه قبل</p>
              </div>
              <Users className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-accent/10 to-accent-glow/10 border-accent/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-accent">دقت تشخیص</p>
                <p className="text-2xl font-bold">94.2%</p>
                <p className="text-xs text-muted-foreground">+2.1% بهبود</p>
              </div>
              <Brain className="w-8 h-8 text-accent" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-success/10 to-success/20 border-success/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-success">تشخیص‌های موفق</p>
                <p className="text-2xl font-bold">1,892</p>
                <p className="text-xs text-muted-foreground">77% از کل موارد</p>
              </div>
              <CheckCircle className="w-8 h-8 text-success" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-warning/10 to-warning/20 border-warning/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-warning">موارد اورژانسی</p>
                <p className="text-2xl font-bold">48</p>
                <p className="text-xs text-muted-foreground">نیاز به مراجعه فوری</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-warning" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Consultations */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" />
              آمار ماهانه مشاوره‌ها
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="consultations" fill="hsl(var(--primary))" radius={4} />
                <Bar dataKey="diagnoses" fill="hsl(var(--accent))" radius={4} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Disease Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-primary" />
              توزیع بیماری‌ها
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={diseaseStats}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {diseaseStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {diseaseStats.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm">{item.name}</span>
                  <Badge variant="secondary">{item.value}%</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Accuracy Trend and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Accuracy Trend */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              روند دقت تشخیص
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={accuracyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis domain={[80, 100]} />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="accuracy" 
                  stroke="hsl(var(--accent))" 
                  strokeWidth={3}
                  dot={{ fill: "hsl(var(--accent))", strokeWidth: 2, r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Stethoscope className="w-5 h-5 text-primary" />
              آمار سریع
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>بیماری‌های شناسایی شده</span>
                <span className="font-medium">156</span>
              </div>
              <Progress value={78} className="h-2" />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>سرعت پردازش</span>
                <span className="font-medium">2.3 ثانیه</span>
              </div>
              <Progress value={92} className="h-2" />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>رضایت کاربران</span>
                <span className="font-medium">4.8/5</span>
              </div>
              <Progress value={96} className="h-2" />
            </div>

            <div className="pt-4 border-t">
              <h4 className="font-medium mb-3">فعالیت‌های اخیر</h4>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-success mt-2 flex-shrink-0" />
                  <div className="text-sm">
                    <p className="font-medium">تشخیص موفق آنفولانزا</p>
                    <p className="text-muted-foreground">2 دقیقه پیش</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <div className="text-sm">
                    <p className="font-medium">ارجاع به متخصص</p>
                    <p className="text-muted-foreground">15 دقیقه پیش</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-warning mt-2 flex-shrink-0" />
                  <div className="text-sm">
                    <p className="font-medium">مورد اورژانسی شناسایی</p>
                    <p className="text-muted-foreground">45 دقیقه پیش</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};