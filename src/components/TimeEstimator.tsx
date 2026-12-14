"use client";

import { useState } from "react";

export function TimeEstimator() {
  const [tasksPerWeek, setTasksPerWeek] = useState(25);
  const [minutesPerTask, setMinutesPerTask] = useState(12);

  const monthlyTasks = Math.round(tasksPerWeek * 4.3);
  const hoursLostPerMonth = ((monthlyTasks * minutesPerTask) / 60).toFixed(1);

  return (
    <section className="relative z-10 border-t border-white/[0.08] bg-[#05070D] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="mb-3 text-xs font-semibold tracking-[0.26em] text-[#1677FF] uppercase">
              Rough Estimator
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F5F8FF] sm:text-4xl">
              How many hours are you losing to manual copy-paste?
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#929CAF]">
              Adjust the sliders to match your weekly order, inventory, or
              follow-up volume. The arithmetic is right there.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0A1020]/60 p-8 lg:col-span-6">
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm">
                  <label htmlFor="tasks-week" className="text-[#929CAF]">
                    Repetitive tasks per week
                  </label>
                  <span className="font-display font-semibold text-[#F5F8FF]">
                    {tasksPerWeek} / week
                  </span>
                </div>
                <input
                  id="tasks-week"
                  type="range"
                  min={5}
                  max={150}
                  step={5}
                  value={tasksPerWeek}
                  onChange={(e) => setTasksPerWeek(Number(e.target.value))}
                  className="mt-3 w-full accent-[#1677FF]"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm">
                  <label htmlFor="mins-task" className="text-[#929CAF]">
                    Average time per task
                  </label>
                  <span className="font-display font-semibold text-[#F5F8FF]">
                    {minutesPerTask} min
                  </span>
                </div>
                <input
                  id="mins-task"
                  type="range"
                  min={2}
                  max={45}
                  step={1}
                  value={minutesPerTask}
                  onChange={(e) => setMinutesPerTask(Number(e.target.value))}
                  className="mt-3 w-full accent-[#1677FF]"
                />
              </div>
            </div>

            <div className="mt-8 border-t border-white/[0.08] pt-6">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-semibold tracking-[0.18em] text-[#929CAF] uppercase">
                  Estimated time lost
                </span>
                <span className="font-display text-4xl font-bold text-[#F5F8FF]">
                  {hoursLostPerMonth} hrs / month
                </span>
              </div>
              <p className="mt-2 text-xs text-[#929CAF]">
                ({tasksPerWeek} tasks/wk × 4.3 wks × {minutesPerTask} min) ÷ 60 ={" "}
                {hoursLostPerMonth} hours
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
