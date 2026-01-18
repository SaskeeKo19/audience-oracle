"use client";

import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Target } from "@/components/icons";

interface EngagementChartProps {
  bestDays: string[];
  bestTimes: string[];
  optimalFrequency: number;
}

export function EngagementChart({
  bestDays,
  bestTimes,
  optimalFrequency,
}: EngagementChartProps) {
  // Generate mock engagement data for visualization
  const dayData = [
    { day: "Mon", engagement: bestDays.includes("Monday") ? 85 : 45 + Math.random() * 30 },
    { day: "Tue", engagement: bestDays.includes("Tuesday") ? 82 : 45 + Math.random() * 30 },
    { day: "Wed", engagement: bestDays.includes("Wednesday") ? 78 : 45 + Math.random() * 30 },
    { day: "Thu", engagement: bestDays.includes("Thursday") ? 88 : 45 + Math.random() * 30 },
    { day: "Fri", engagement: bestDays.includes("Friday") ? 75 : 45 + Math.random() * 30 },
    { day: "Sat", engagement: bestDays.includes("Saturday") ? 92 : 45 + Math.random() * 30 },
    { day: "Sun", engagement: bestDays.includes("Sunday") ? 95 : 45 + Math.random() * 30 },
  ];

  const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass rounded-lg px-3 py-2 text-sm">
          <p className="text-white font-medium">{label}</p>
          <p className="text-oracle-accent">
            {Math.round(payload[0].value)}% engagement rate
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <section className="mb-12">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mb-6"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-lg bg-oracle-violet/10">
            <Clock className="w-5 h-5 text-oracle-violet" />
          </div>
          <h2 className="font-display text-2xl font-bold text-white">
            Engagement Patterns
          </h2>
        </div>
        <p className="text-zinc-400">
          When your audience is most active and engaged
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <Card className="lg:col-span-2" delay={0.5}>
          <CardHeader>
            <CardTitle>Weekly Engagement Distribution</CardTitle>
          </CardHeader>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dayData} barCategoryGap="20%">
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#71717a", fontSize: 12 }}
                />
                <YAxis hide />
                <Tooltip content={<CustomTooltip />} cursor={false} />
                <Bar dataKey="engagement" radius={[6, 6, 0, 0]}>
                  {dayData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={
                        entry.engagement > 80
                          ? "#ff6b35"
                          : entry.engagement > 60
                          ? "#8b5cf6"
                          : "#2a2a3a"
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Timing Insights */}
        <Card delay={0.6}>
          <CardHeader>
            <CardTitle>
              <span className="flex items-center gap-2">
                <Target className="w-5 h-5 text-oracle-teal" />
                Optimal Posting
              </span>
            </CardTitle>
          </CardHeader>

          <div className="space-y-6">
            <div>
              <p className="text-xs text-zinc-500 uppercase tracking-wider mb-3">
                Best Days
              </p>
              <div className="flex flex-wrap gap-2">
                {bestDays.map((day) => (
                  <Badge key={day} variant="accent" size="md">
                    {day}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs text-zinc-500 uppercase tracking-wider mb-3">
                Peak Times
              </p>
              <div className="flex flex-wrap gap-2">
                {bestTimes.map((time) => (
                  <Badge key={time} variant="teal" size="md">
                    {time}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs text-zinc-500 uppercase tracking-wider mb-3">
                Recommended Frequency
              </p>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-3xl font-bold text-white">
                  {optimalFrequency}
                </span>
                <span className="text-zinc-400">posts per week</span>
              </div>
              <p className="text-xs text-zinc-500 mt-2">
                Based on your audience&apos;s engagement patterns and content velocity
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
