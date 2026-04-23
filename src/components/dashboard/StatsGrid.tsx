import { User, ArrowUpRight, ArrowDownRight, Users, Ticket, AlertCircle } from "lucide-react";
import { Skeleton } from "@/components/ui/Skeleton";

interface StatItem {
  label: string;
  value: string;
  desc: string;
  trend: "up" | "down" | "neutral";
  trendValue: string;
  icon: any;
  color: string;
}

export function StatsGrid({ loading }: { loading?: boolean }) {
  const stats: StatItem[] = [
    { 
      label: "TOTAL VISITORS", 
      value: "142", 
      desc: "Nestangle renters this month", 
      trend: "up", 
      trendValue: "+12.5%", 
      icon: Users,
      color: "text-blue-600 bg-blue-50"
    },
    { 
      label: "PASSES SCANNED", 
      value: "89", 
      desc: "Successfully verified passes", 
      trend: "up", 
      trendValue: "+18.2%", 
      icon: Ticket,
      color: "text-emerald-600 bg-emerald-50"
    },
    { 
      label: "PENDING TOURS", 
      value: "24", 
      desc: "Awaiting site verification", 
      trend: "down", 
      trendValue: "-4.1%", 
      icon: AlertCircle,
      color: "text-amber-600 bg-amber-50"
    },
  ];

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-[0_2px_15px_rgba(0,0,0,0.02)] flex flex-col gap-5">
            <div className="flex justify-between items-start">
              <Skeleton className="w-10 h-10 rounded-xl" />
              <Skeleton className="w-20 h-10 rounded-lg" />
            </div>
            <div className="space-y-3">
              <div className="flex items-baseline gap-2">
                <Skeleton className="w-16 h-8" />
                <Skeleton className="w-12 h-4" />
              </div>
              <div className="space-y-2">
                <Skeleton className="w-24 h-3" />
                <Skeleton className="w-32 h-3" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {stats.map((stat, i) => (
        <div 
          key={i} 
          className="bg-white p-6 rounded-2xl border border-slate-100 shadow-[0_2px_15px_rgba(0,0,0,0.02)] flex flex-col gap-5 relative overflow-hidden group hover:border-[#312ECB]/20 hover:shadow-md transition-all duration-300"
        >
          <div className="flex justify-between items-start">
            <div className={`p-2.5 rounded-xl ${stat.color} transition-colors group-hover:bg-[#312ECB] group-hover:text-white`}>
              <stat.icon className="w-5 h-5" />
            </div>
            
            {/* Sparkline Mockup */}
            <div className="w-20 h-10 overflow-hidden">
               <svg viewBox="0 0 100 40" className="w-full h-full">
                  <path 
                    d={stat.trend === "up" ? "M0 35 Q 25 10, 50 25 T 100 5" : "M0 5 Q 25 30, 50 15 T 100 35"} 
                    fill="none" 
                    stroke={stat.trend === "up" ? "#10B981" : "#F59E0B"} 
                    strokeWidth="3" 
                    strokeLinecap="round"
                    className="opacity-40 group-hover:opacity-100 transition-opacity"
                  />
               </svg>
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex items-baseline gap-2">
              <p className="text-[32px] font-bold text-secondary leading-none tracking-tight">{stat.value}</p>
              <div className={`flex items-center text-[11px] font-bold ${stat.trend === "up" ? "text-emerald-600" : "text-amber-600"}`}>
                {stat.trend === "up" ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {stat.trendValue}
              </div>
            </div>
            <div className="space-y-0.5">
              <p className="text-[11px] font-black text-slate-400 tracking-[0.05em] uppercase">{stat.label}</p>
              <p className="text-[13px] font-medium text-slate-500">{stat.desc}</p>
            </div>
          </div>
          
          <div className="absolute -right-2 -bottom-2 w-16 h-16 bg-slate-50 rounded-full opacity-0 group-hover:opacity-10 scale-0 group-hover:scale-100 transition-all duration-500" />
        </div>
      ))}
    </div>
  );
}
