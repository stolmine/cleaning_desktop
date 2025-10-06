import { useState, useEffect } from 'react';
import { Plus, Check } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { categoryApi } from '@/lib/api';
import type { Category } from '@/db/schema';

export interface CategoryPickerProps {
  value: string;
  onChange: (category: string) => void;
}

export function CategoryPicker({ value, onChange }: CategoryPickerProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [showNewCategory, setShowNewCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const data = await categoryApi.getAll();
      setCategories(data);
    } catch (error) {
      console.error('Failed to load categories:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddCategory = async () => {
    if (!newCategoryName.trim()) return;

    try {
      onChange(newCategoryName.trim());
      setNewCategoryName('');
      setShowNewCategory(false);
    } catch (error) {
      console.error('Failed to create category:', error);
    }
  };

  const predefinedCategories = [
    'Kitchen',
    'Bathroom',
    'Bedroom',
    'Living Room',
    'Laundry',
    'Outdoor',
    'General',
  ];

  const allCategories = [
    ...categories.map(c => c.name),
    ...predefinedCategories.filter(
      pc => !categories.some(c => c.name === pc)
    ),
  ];

  if (isLoading) {
    return (
      <div className="space-y-2">
        <Label>Category</Label>
        <div className="h-10 bg-muted animate-pulse rounded-md" />
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <Label>Category (optional)</Label>

      <div className="grid grid-cols-2 gap-2">
        {allCategories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => onChange(category === value ? '' : category)}
            className={`
              flex items-center justify-between
              px-3 py-2 rounded-md border-2 transition-all text-sm
              ${
                category === value
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-background border-input hover:bg-accent'
              }
            `}
          >
            <span>{category}</span>
            {category === value && <Check className="h-4 w-4" />}
          </button>
        ))}
      </div>

      {showNewCategory ? (
        <div className="flex gap-2 mt-2">
          <Input
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            placeholder="New category name"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddCategory();
              }
            }}
          />
          <Button
            type="button"
            size="sm"
            onClick={handleAddCategory}
            disabled={!newCategoryName.trim()}
          >
            Add
          </Button>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => {
              setShowNewCategory(false);
              setNewCategoryName('');
            }}
          >
            Cancel
          </Button>
        </div>
      ) : (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setShowNewCategory(true)}
          className="w-full"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add New Category
        </Button>
      )}
    </div>
  );
}
