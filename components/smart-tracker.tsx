"use client"

import { Sun, Utensils, Moon, TrendingUp, Activity, Zap } from "lucide-react"
import { Card } from "@/components/ui/card"
import type { SiteConfig } from "@/lib/site-config"

const protocols = [
  {
    time: "Matin",
    icon: Sun,
    title: "Énergie & Focus",
    product: "Complexe Vitalité+",
    stat: "+20%",
    statLabel: "vigilance",
    color: "bg-accent/20",
    iconColor: "text-accent",
    chartData: [30, 45, 60, 75, 90, 85, 80],
  },
  {
    time: "Midi",
    icon: Utensils,
    title: "Digestion & Métabolisme",
    product: "Flora Balance",
    stat: "98%",
    statLabel: "équilibre microbiote",
    color: "bg-primary/20",
    iconColor: "text-primary",
    chartData: [50, 55, 60, 65, 70, 75, 80],
  },
  {
    time: "Soir",
    icon: Moon,
    title: "Sommeil Profond",
    product: "Nuit Sereine",
    stat: "+45min",
    statLabel: "sommeil profond",
    color: "bg-secondary",
    iconColor: "text-primary",
    chartData: [80, 70, 50, 30, 20, 25, 30],
  },
]

function MiniChart({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min
  const points = data
    .map((value, index) => {
      const x = (index / (data.length - 1)) * 100
      const y = 100 - ((value - min) / range) * 100
      return `${x},${y}`
    })
    .join(" ")
  return (
    <svg className="h-12 w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
      <polyline
        points={points}
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={color}
      />
    </svg>
  )
}

interface SmartTrackerProps {
  config: SiteConfig;
}

export function SmartTracker({ config }: SmartTrackerProps) {
  return (
    <section id="solutions" className="bg-background py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2">
            <Activity className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">{config.tracker_badge}</span>
          </div>
          <h2 className="font-serif text-3xl font-semibold text-primary sm:text-4xl lg:text-5xl text-balance">
            {config.tracker_title}
          </h2>
          <p className="mt-4 text-lg text-foreground/70 text-pretty">
            {config.tracker_subtitle}
          </p>
        </div>

        {/* Protocol Cards */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {protocols.map((protocol, index) => (
            <Card
              key={protocol.time}
              className="group relative overflow-hidden border-0 bg-card p-6 shadow-[0_10px_30px_rgba(0,0,0,0.05)] transition-all duration-300 hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`inline-flex items-center gap-2 rounded-full ${protocol.color} px-3 py-1.5`}>
                <protocol.icon className={`h-4 w-4 ${protocol.iconColor}`} />
                <span className={`text-sm font-medium ${protocol.iconColor}`}>{protocol.time}</span>
              </div>
              <div className="mt-6">
                <h3 className="font-serif text-xl font-semibold text-foreground">{protocol.title}</h3>
                <p className="mt-1 text-sm text-foreground/60">{protocol.product}</p>
              </div>
              <div className="mt-6 flex items-end justify-between">
                <div>
                  <div className="flex items-center gap-1">
                    <TrendingUp className={`h-4 w-4 ${protocol.iconColor}`} />
                    <span className="text-2xl font-bold text-foreground">{protocol.stat}</span>
                  </div>
                  <p className="text-xs text-foreground/50">{protocol.statLabel}</p>
                </div>
                <div className="w-24">
                  <MiniChart data={protocol.chartData} color={protocol.iconColor} />
                </div>
              </div>
              <div className="absolute -bottom-20 -right-20 h-40 w-40 rounded-full bg-gradient-to-br from-secondary/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 text-sm text-foreground/60">
            <Zap className="h-4 w-4 text-accent" />
            <span>{config.tracker_results}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
