import { QuestLearnLogo } from "@/components/questlearn-logo"
import { GamingLoginForm } from "@/components/gaming-login-form"
import { Trophy, Zap, Target, Star } from "lucide-react"

export default function LoginPage() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-card to-background" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(oklch(0.75 0.18 195 / 0.3) 1px, transparent 1px),
                            linear-gradient(90deg, oklch(0.75 0.18 195 / 0.3) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      />

      {/* Floating orbs */}
      <div className="absolute top-20 left-20 w-64 h-64 rounded-full bg-primary/10 blur-3xl float" />
      <div
        className="absolute bottom-20 right-20 w-80 h-80 rounded-full bg-accent/10 blur-3xl float"
        style={{ animationDelay: "-1.5s" }}
      />
      <div
        className="absolute top-1/2 left-1/4 w-40 h-40 rounded-full bg-chart-5/10 blur-2xl float"
        style={{ animationDelay: "-3s" }}
      />

      <div className="relative z-10 w-full max-w-7xl grid lg:grid-cols-2 gap-16 items-center p-6">
        {/* Left side - Branding */}
        <div className="hidden lg:flex flex-col gap-10 smooth-fade-in">
          <QuestLearnLogo size="large" />

          <div className="space-y-6">
            <h1 className="text-5xl font-black leading-tight text-balance">
              <span className="bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
                Transform Learning Into An Epic Adventure
              </span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed text-pretty">
              Embark on knowledge quests, earn XP, unlock achievements, and compete on global leaderboards. Your
              education journey just got legendary.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            <div className="p-5 rounded-xl bg-card/50 border border-border hover:border-primary/50 transition-all group">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center group-hover:neon-glow-cyan transition-all">
                  <Trophy className="w-5 h-5 text-primary" />
                </div>
                <span className="text-3xl font-black text-primary">50+</span>
              </div>
              <p className="text-sm text-muted-foreground">Achievement Badges</p>
            </div>

            <div className="p-5 rounded-xl bg-card/50 border border-border hover:border-accent/50 transition-all group">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center group-hover:neon-glow-pink transition-all">
                  <Zap className="w-5 h-5 text-accent" />
                </div>
                <span className="text-3xl font-black text-accent">AI</span>
              </div>
              <p className="text-sm text-muted-foreground">Powered Assistance</p>
            </div>

            <div className="p-5 rounded-xl bg-card/50 border border-border hover:border-chart-3/50 transition-all group">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-chart-3/20 flex items-center justify-center transition-all">
                  <Target className="w-5 h-5 text-chart-3" />
                </div>
                <span className="text-3xl font-black text-chart-3">3</span>
              </div>
              <p className="text-sm text-muted-foreground">Epic Skill Trees</p>
            </div>

            <div className="p-5 rounded-xl bg-card/50 border border-border hover:border-chart-4/50 transition-all group">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-chart-4/20 flex items-center justify-center transition-all">
                  <Star className="w-5 h-5 text-chart-4" />
                </div>
                <span className="text-3xl font-black text-chart-4">24/7</span>
              </div>
              <p className="text-sm text-muted-foreground">Quest Support</p>
            </div>
          </div>
        </div>

        {/* Right side - Login Form */}
        <div className="flex flex-col items-center gap-8">
          <div className="lg:hidden">
            <QuestLearnLogo size="default" />
          </div>
          <GamingLoginForm />
        </div>
      </div>
    </div>
  )
}
