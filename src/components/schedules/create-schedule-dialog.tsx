'use client';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CalendarPlus } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';

export default function CreateScheduleDialog() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>
          <CalendarPlus className="mr-2 h-4 w-4" /> Create Schedule
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>New Schedule</DialogTitle>
          <DialogDescription>Configure a new focus schedule.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          <div className="space-y-2">
            <Label htmlFor="name">Schedule Name</Label>
            <Input id="name" placeholder="e.g. Deep Work" />
          </div>
          <div className="space-y-2">
            <Label>Days</Label>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {days.map((day) => (
                <div key={day} className="flex items-center space-x-2">
                  <Checkbox id={day.toLowerCase()} />
                  <Label htmlFor={day.toLowerCase()} className="font-normal">
                    {day}
                  </Label>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="start-time">Start Time</Label>
              <Input id="start-time" type="time" defaultValue="09:00" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="end-time">End Time</Label>
              <Input id="end-time" type="time" defaultValue="17:00" />
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">Save Schedule</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
