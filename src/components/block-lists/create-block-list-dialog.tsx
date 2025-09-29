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
import { ListPlus } from 'lucide-react';

export default function CreateBlockListDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>
          <ListPlus className="mr-2 h-4 w-4" /> Create List
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create a new block list</DialogTitle>
          <DialogDescription>
            Give your list a name and add some websites to start.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="name">List Name</Label>
            <Input id="name" placeholder="e.g. Social Media" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Input
              id="description"
              placeholder="What kind of sites are in this list?"
            />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">Create List</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
