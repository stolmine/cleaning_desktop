import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Star, Clock } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { Chore } from '@/db/schema';

export interface CompletionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  task: Chore;
  onConfirm: (data: {
    qualityRating?: number;
    timeSpent?: number;
    notes?: string;
  }) => void;
  isCompleting?: boolean;
}

export function CompletionModal({
  open,
  onOpenChange,
  task,
  onConfirm,
  isCompleting = false,
}: CompletionModalProps) {
  const [qualityRating, setQualityRating] = useState<number>(0);
  const [timeSpent, setTimeSpent] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [showCelebration, setShowCelebration] = useState(false);

  useEffect(() => {
    if (open) {
      setQualityRating(0);
      setTimeSpent('');
      setNotes('');
      setShowCelebration(false);
    }
  }, [open]);

  const handleConfirm = async () => {
    setShowCelebration(true);

    setTimeout(() => {
      onConfirm({
        qualityRating: qualityRating > 0 ? qualityRating : undefined,
        timeSpent: timeSpent ? parseInt(timeSpent) : undefined,
        notes: notes.trim() || undefined,
      });
    }, 800);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        {showCelebration && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0 flex items-center justify-center bg-background/95 z-50 rounded-lg"
          >
            <div className="text-center">
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 0.6,
                  repeat: Infinity,
                }}
              >
                <Sparkles className="h-16 w-16 text-primary mx-auto mb-4" />
              </motion.div>
              <h3 className="text-2xl font-bold mb-2">Great Job!</h3>
              <p className="text-muted-foreground">+{task.points} points</p>
            </div>
          </motion.div>
        )}

        <DialogHeader>
          <DialogTitle>Complete Task</DialogTitle>
          <DialogDescription>
            Mark "{task.name}" as complete and earn {task.points} points
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div>
            <Label className="text-sm font-medium mb-3 block">
              Quality Rating (optional)
            </Label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((rating) => (
                <button
                  key={rating}
                  type="button"
                  onClick={() => setQualityRating(rating)}
                  className="flex-1 group"
                >
                  <Star
                    className={`h-8 w-8 mx-auto transition-all ${
                      rating <= qualityRating
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-muted-foreground group-hover:text-yellow-400'
                    }`}
                  />
                </button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground text-center mt-2">
              Rate how well you completed this task
            </p>
          </div>

          <div>
            <Label htmlFor="time-spent" className="text-sm font-medium">
              Time Spent (optional)
            </Label>
            <div className="flex items-center gap-2 mt-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <Input
                id="time-spent"
                type="number"
                min="0"
                placeholder="0"
                value={timeSpent}
                onChange={(e) => setTimeSpent(e.target.value)}
                className="w-24"
              />
              <span className="text-sm text-muted-foreground">minutes</span>
            </div>
            {task.estimatedDuration && (
              <p className="text-xs text-muted-foreground mt-1">
                Estimated: {task.estimatedDuration} minutes
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="notes" className="text-sm font-medium">
              Notes (optional)
            </Label>
            <Input
              id="notes"
              placeholder="Add any notes about this completion..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="mt-2"
            />
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isCompleting || showCelebration}
          >
            Cancel
          </Button>
          <Button
            onClick={handleConfirm}
            disabled={isCompleting || showCelebration}
            variant="success"
          >
            {isCompleting ? 'Completing...' : 'Complete Task'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
