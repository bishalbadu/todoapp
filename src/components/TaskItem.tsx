// with STAR 

// "use client"

// import { useState } from "react"
// import { Star } from "lucide-react"

// interface Task {
//   _id: string
//   title: string
//   completed: boolean
//   user: string
//   tag?: string
//   category?: string
//   dueDate?: string
//   createdAt: string
//   updatedAt: string
// }

// interface TaskItemProps {
//   task: Task
//   onToggleComplete: (id: string) => void
//   onDelete: (id: string) => void
//   onEdit: (task: Task) => void
// }

// export default function TaskItem({ task, onToggleComplete, onDelete, onEdit }: TaskItemProps) {
//   const [isHovered, setIsHovered] = useState(false)

//   const getIcon = () => {
//     switch (task.tag) {
//       case "Important": return "⭐"
//       case "Personal": return "👤"
//       case "Work": return "💼"
//       default: return "📝"
//     }
//   }

//   const formatDate = (dateString?: string) => {
//     if (!dateString) return null
//     const date = new Date(dateString)
//     return date.toLocaleDateString("en-US", {
//       weekday: "short",
//       month: "short",
//       day: "numeric",
//     })
//   }

//   const tagColor = (tag?: string) => {
//     switch (tag) {
//       case "Important": return "bg-yellow-100 text-yellow-700"
//       case "Personal": return "bg-green-100 text-green-700"
//       case "Work": return "bg-blue-100 text-blue-700"
//       default: return "bg-gray-100 text-gray-600"
//     }
//   }

//   return (
//     <div
//       className="flex items-start justify-between px-4 py-3 rounded-md hover:bg-gray-50 transition group"
//       onMouseEnter={() => setIsHovered(true)}
//       onMouseLeave={() => setIsHovered(false)}
//     >
//       {/* Left section */}
//       <div className="flex items-start gap-4">
//         {/* Checkbox */}
//         <button
//           onClick={() => onToggleComplete(task._id)}
//           className={`w-5 h-5 mt-1 rounded-full border-2 flex items-center justify-center ${task.completed ? "bg-blue-500 border-blue-500" : "border-gray-300"
//             }`}
//         >
//           {task.completed && (
//             <svg className="w-3 h-3 text-white" viewBox="0 0 20 20" fill="currentColor">
//               <path
//                 fillRule="evenodd"
//                 d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
//                 clipRule="evenodd"
//               />
//             </svg>
//           )}
//         </button>

//         {/* Task Text */}
//         <div>
//           <div className={`text-base font-medium ${task.completed ? "line-through text-gray-400" : "text-gray-900"}`}>
//             {getIcon()} {task.title}
//           </div>

//           {/* Metadata: Category • Tag • Date */}
//           <div className="flex flex-wrap gap-2 mt-1 text-sm text-gray-500">
//             {task.category && <span>{task.category}</span>}
//             {task.tag && (
//               <span className={`px-2 py-0.5 rounded text-xs font-medium ${tagColor(task.tag)}`}>
//                 {task.tag}
//               </span>
//             )}
//             {task.dueDate && (
//               <span className="text-blue-500 font-medium">{formatDate(task.dueDate)}</span>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Right section */}
//       <div className="flex items-center space-x-2">
//         <button className="text-gray-300 hover:text-yellow-400">
//           <Star className="w-4 h-4" />
//         </button>
//         {/* Buttons instead of icons */}
//         <div className={`flex items-center gap-2 transition-opacity ${isHovered ? "opacity-100" : "opacity-0"}`}>
//           <button
//             onClick={() => onEdit(task)}
//             className="text-blue-600 hover:underline text-sm font-medium"
//             type="button"
//           >
//             Edit
//           </button>
//           <button
//             onClick={() => onDelete(task._id)}
//             className="text-red-600 hover:underline text-sm font-medium"
//             type="button"
//           >
//             Delete
//           </button>
//         </div>
//       </div>
//     </div>
//   )
// }



// With CHECKBOX

// "use client"

// import { useState } from "react"

// interface Task {
//   _id: string
//   title: string
//   completed: boolean
//   user: string
//   tag?: string
//   category?: string
//   dueDate?: string
//   createdAt: string
//   updatedAt: string
// }

// interface TaskItemProps {
//   task: Task
//   onToggleComplete: (id: string) => void
//   onDelete: (id: string) => void
//   onEdit: (task: Task) => void
// }

// export default function TaskItem({ task, onToggleComplete, onDelete, onEdit }: TaskItemProps) {
//   const [isHovered, setIsHovered] = useState(false)

//   const getIcon = () => {
//     switch (task.tag) {
//       case "Important": return "⭐"
//       case "Personal": return "👤"
//       case "Work": return "💼"
//       default: return "📝"
//     }
//   }

//   const formatDate = (dateString?: string) => {
//     if (!dateString) return null
//     const date = new Date(dateString)
//     return date.toLocaleDateString("en-US", {
//       weekday: "short",
//       month: "short",
//       day: "numeric",
//     })
//   }

//   const tagColor = (tag?: string) => {
//     switch (tag) {
//       case "Important": return "bg-yellow-100 text-yellow-700"
//       case "Personal": return "bg-green-100 text-green-700"
//       case "Work": return "bg-blue-100 text-blue-700"
//       default: return "bg-gray-100 text-gray-600"
//     }
//   }

//   return (
//     <div
//       className="flex items-start justify-between px-4 py-3 rounded-md hover:bg-gray-50 transition group"
//       onMouseEnter={() => setIsHovered(true)}
//       onMouseLeave={() => setIsHovered(false)}
//     >
//       {/* Left section */}
//       <div className="flex items-start gap-4">
//         {/* Checkbox */}
//         <button
//           onClick={() => onToggleComplete(task._id)}
//           className={`w-5 h-5 mt-1 rounded-full border-2 flex items-center justify-center ${task.completed ? "bg-blue-500 border-blue-500" : "border-gray-300"
//             }`}
//         >
//           {task.completed && (
//             <svg className="w-3 h-3 text-white" viewBox="0 0 20 20" fill="currentColor">
//               <path
//                 fillRule="evenodd"
//                 d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
//                 clipRule="evenodd"
//               />
//             </svg>
//           )}
//         </button>

//         {/* Task Text */}
//         <div>
//           <div className={`text-base font-medium ${task.completed ? "line-through text-gray-400" : "text-gray-900"}`}>
//             {getIcon()} {task.title}
//           </div>

//           {/* Metadata: Category • Tag • Date */}
//           <div className="flex flex-wrap gap-2 mt-1 text-sm text-gray-500">
//             {task.category && <span>{task.category}</span>}
//             {task.tag && (
//               <span className={`px-2 py-0.5 rounded text-xs font-medium ${tagColor(task.tag)}`}>
//                 {task.tag}
//               </span>
//             )}
//             {task.dueDate && (
//               <span className="text-blue-500 font-medium">{formatDate(task.dueDate)}</span>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Right section */}
//       <div className="flex items-center space-x-2">
//         {/* Buttons instead of icons */}
//         <div className={`flex items-center gap-2 transition-opacity ${isHovered ? "opacity-100" : "opacity-0"}`}>
//           <button
//             onClick={() => onEdit(task)}
//             className="text-blue-600 hover:underline text-sm font-medium"
//             type="button"
//           >
//             Edit
//           </button>
//           <button
//             onClick={() => onDelete(task._id)}
//             className="text-red-600 hover:underline text-sm font-medium"
//             type="button"
//           >
//             Delete
//           </button>
//         </div>
//       </div>
//     </div>
//   )
// }


// "use client"

// import { useState } from "react"

// interface Task {
//   _id: string
//   title: string
//   completed: boolean
//   user: string
//   tag?: string
//   category?: string
//   dueDate?: string
//   createdAt: string
//   updatedAt: string
// }

// interface TaskItemProps {
//   task: Task
//   onToggleComplete: (id: string) => void
//   onDelete: (id: string) => void
//   onEdit: (task: Task) => void
// }

// export default function TaskItem({ task, onToggleComplete, onDelete, onEdit }: TaskItemProps) {
//   const [isHovered, setIsHovered] = useState(false)

//   const getIcon = () => {
//     switch (task.tag) {
//       case "Important": return "⭐"
//       case "Personal": return "👤"
//       case "Work": return "💼"
//       default: return "📝"
//     }
//   }

//   const formatDate = (dateString?: string) => {
//     if (!dateString) return null
//     const date = new Date(dateString)
//     return date.toLocaleDateString("en-US", {
//       weekday: "short",
//       month: "short",
//       day: "numeric",
//     })
//   }

//   const tagColor = (tag?: string) => {
//     switch (tag) {
//       case "Important": return "bg-yellow-100 text-yellow-700"
//       case "Personal": return "bg-green-100 text-green-700"
//       case "Work": return "bg-blue-100 text-blue-700"
//       default: return "bg-gray-100 text-gray-600"
//     }
//   }

//   return (
//     <div
//       className="flex items-start justify-between px-4 py-3 rounded-md hover:bg-gray-50 transition group"
//       onMouseEnter={() => setIsHovered(true)}
//       onMouseLeave={() => setIsHovered(false)}
//     >
//       {/* Left section without checkbox */}
//       <div className="flex flex-col gap-1">
//         <div className={`text-base font-medium ${task.completed ? "line-through text-gray-400" : "text-gray-900"}`}>
//           {getIcon()} {task.title}
//         </div>

//         {/* Metadata: Category • Tag • Date */}
//         <div className="flex flex-wrap gap-2 mt-1 text-sm text-gray-500">
//           {task.category && <span>{task.category}</span>}
//           {task.tag && (
//             <span className={`px-2 py-0.5 rounded text-xs font-medium ${tagColor(task.tag)}`}>
//               {task.tag}
//             </span>
//           )}
//           {task.dueDate && (
//             <span className="text-blue-500 font-medium">{formatDate(task.dueDate)}</span>
//           )}
//         </div>
//       </div>

//       {/* Right section */}
//       <div className="flex items-center space-x-2">
//         <div className={`flex items-center gap-2 transition-opacity ${isHovered ? "opacity-100" : "opacity-0"}`}>
//           <button
//             onClick={() => onEdit(task)}
//             className="text-blue-600 hover:underline text-sm font-medium"
//             type="button"
//           >
//             Edit
//           </button>
//           <button
//             onClick={() => onDelete(task._id)}
//             className="text-red-600 hover:underline text-sm font-medium"
//             type="button"
//           >
//             Delete
//           </button>
//         </div>
//       </div>
//     </div>
//   )
// }




// import React from "react";

// interface TaskItemProps {
//   task: {
//     _id: string;
//     title: string;
//     tag?: string;
//     dueDate?: string;
//   };
//   onEdit: (task: any) => void;
//   onDelete: (id: string) => void;
// }

// const TaskItem: React.FC<TaskItemProps> = ({ task, onEdit, onDelete }) => {
//   return (
//     <div className="bg-white rounded-xl p-4 shadow flex flex-col md:flex-row md:items-center justify-between mb-3">
//       <div>
//         <h3 className="text-lg font-semibold">{task.title}</h3>
//         {task.tag && <p className="text-sm text-gray-600">Category: {task.tag}</p>}
//         {task.dueDate && (
//           <p className="text-sm text-gray-600">
//             Due: {new Date(task.dueDate).toLocaleDateString()}
//           </p>
//         )}
//       </div>
//       <div className="flex gap-2 mt-3 md:mt-0">
//         <button
//           onClick={() => onEdit(task)}
//           className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
//         >
//           Edit
//         </button>
//         <button
//           onClick={() => onDelete(task._id)}
//           className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
//         >
//           Delete
//         </button>
//       </div>
//     </div>
//   );
// };

// export default TaskItem;


// TaskItem.tsx
"use client"

import { Pencil, Trash } from "lucide-react"

interface TaskItemProps {
  task: {
    _id: string
    title: string
    tag?: string
    dueDate?: string
    completed: boolean
  }
  onEdit: () => void
  onDelete: () => void
}

export default function TaskItem({ task, onEdit, onDelete }: TaskItemProps) {
  return (
    <div className="flex justify-between items-center bg-white border p-4 rounded-xl shadow-sm mb-4">
      <div>
        <h3 className="text-lg font-semibold">{task.title}</h3>
        {task.tag && (
          <p className="text-sm text-gray-500 mt-1">
            Category: <span className="font-medium">{task.tag}</span>
          </p>
        )}
        {task.dueDate && (
          <p className="text-sm text-gray-500">
            Due: <span className="font-medium">{new Date(task.dueDate).toLocaleDateString()}</span>
          </p>
        )}
      </div>
      <div className="flex items-center space-x-2">
        <button onClick={onEdit} className="text-blue-600 hover:text-blue-800">
          <Pencil size={18} />
        </button>
        <button onClick={onDelete} className="text-red-600 hover:text-red-800">
          <Trash size={18} />
        </button>
      </div>
    </div>
  )
}
