import { motion } from "motion/react";

export function OperationalDashboardMinimal() {
  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="rounded-2xl bg-[#F5F5F7] border border-[#0B0B0C]/10 p-12 md:p-16">
        {/* Clean Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { label: "OEE", value: "94.2", unit: "%" },
            { label: "Dostępność", value: "99.8", unit: "%" },
            { label: "Wydajność", value: "847", unit: "units/h" },
          ].map((metric, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="text-center py-8"
            >
              <p className="text-sm text-[#6B6B6B] font-light mb-4 uppercase tracking-wider">
                {metric.label}
              </p>
              <p className="text-6xl md:text-7xl font-extralight text-[#0B0B0C] mb-2">
                {metric.value}
                <span className="text-4xl text-[#6B6B6B]">{metric.unit}</span>
              </p>
              
              {/* Simple trend indicator */}
              <div className="mt-6 flex items-center justify-center gap-2">
                <div className="w-16 h-1 bg-[#2563EB]/20 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-[#2563EB]"
                    initial={{ width: "0%" }}
                    whileInView={{ width: "85%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: idx * 0.1 + 0.3 }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="my-16 border-t border-[#0B0B0C]/10" />

        {/* Timeline Visualization */}
        <div className="space-y-8">
          <p className="text-sm text-[#6B6B6B] font-light uppercase tracking-wider text-center">
            Ostatnie 24h
          </p>
          
          <div className="relative h-24">
            {/* Time axis */}
            <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-[#6B6B6B] font-light">
              <span>00:00</span>
              <span>06:00</span>
              <span>12:00</span>
              <span>18:00</span>
              <span>24:00</span>
            </div>

            {/* Activity bars */}
            <div className="absolute inset-x-0 top-0 bottom-8 flex items-end gap-1">
              {Array.from({ length: 24 }).map((_, idx) => (
                <motion.div
                  key={idx}
                  className="flex-1 bg-[#2563EB]/20 rounded-t"
                  initial={{ height: "0%" }}
                  whileInView={{
                    height: `${Math.random() * 60 + 40}%`,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.8,
                    delay: idx * 0.03,
                    ease: "easeOut",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}