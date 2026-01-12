'use client'

import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
interface PlayerListProps {
  players: string[]
  onChange: (players: string[]) => void
}

function SortableItem({ player, rank }: { player: string; rank: number }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: player })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      data-draggable
      className="bg-white border border-gray-200 rounded-lg p-4 mb-3 shadow-sm hover:shadow-md transition-shadow flex items-center gap-3 cursor-grab active:cursor-grabbing"
    >
      <div className="flex items-center gap-3 flex-shrink-0">
        <div className="text-gray-400 flex items-center">
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="10" cy="5" r="1.5" />
            <circle cx="10" cy="10" r="1.5" />
            <circle cx="10" cy="15" r="1.5" />
          </svg>
        </div>
        <div className="w-8 flex justify-center">
          <span className="text-lg font-bold text-gray-600">{rank}</span>
        </div>
      </div>
      <span className="flex-1 text-lg text-gray-800 font-medium">
        {player}
      </span>
    </div>
  )
}

export default function PlayerList({ players, onChange }: PlayerListProps) {
  const sensors = useSensors(
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 200,
        tolerance: 5,
      },
    }),
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event

    if (over && active.id !== over.id) {
      const oldIndex = players.indexOf(active.id as string)
      const newIndex = players.indexOf(over.id as string)
      onChange(arrayMove(players, oldIndex, newIndex))
    }
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={players} strategy={verticalListSortingStrategy}>
        <div className="space-y-2">
          {players.map((player, index) => (
            <SortableItem key={player} player={player} rank={index + 1} />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  )
}
