'use client';
import { AppShell } from '@/components/layout/app-shell';
import { PageHeader } from '@/components/layout/page-header';
import { schedules } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import CreateScheduleDialog from '@/components/schedules/create-schedule-dialog';
import { useState } from 'react';
import type { Schedule } from '@/lib/types';

export default function SchedulesPage() {
  const dayOrder = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const [scheduleList, setScheduleList] = useState<Schedule[]>(schedules);

  const handleToggle = (id: string) => {
    setScheduleList((prevSchedules) =>
      prevSchedules.map((schedule) =>
        schedule.id === id
          ? { ...schedule, enabled: !schedule.enabled }
          : schedule
      )
    );
  };

  return (
    <AppShell>
      <PageHeader
        title="Schedules"
        description="Set up automated focus sessions."
      >
        <CreateScheduleDialog />
      </PageHeader>
      <div className="p-4 sm:p-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {scheduleList.map((schedule) => (
          <Card key={schedule.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>{schedule.name}</CardTitle>
                  <CardDescription>
                    {schedule.startTime} - {schedule.endTime}
                  </CardDescription>
                </div>
                <Switch
                  checked={schedule.enabled}
                  onCheckedChange={() => handleToggle(schedule.id)}
                  aria-label={`Toggle ${schedule.name} schedule`}
                />
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-1.5">
                {dayOrder.map((day) => (
                  <Badge
                    key={day}
                    variant={
                      schedule.days.includes(day as any) ? 'default' : 'outline'
                    }
                    className="w-10 flex justify-center"
                  >
                    {day}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
