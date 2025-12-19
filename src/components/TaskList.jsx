function TaskList({ tasks, groupIndex, onTaskToggle }) {
  return (
    <ul className="tasks" role="list">
      {tasks.map((task, taskIndex) => {
        const taskId = `group-${groupIndex}-task-${taskIndex}`
        return (
          <li key={taskIndex} className="task">
            <input
              type="checkbox"
              id={taskId}
              className="task__checkbox"
              checked={task.checked}
              onChange={() => onTaskToggle(groupIndex, taskIndex)}
              aria-describedby={`${taskId}-value`}
            />
            <label htmlFor={taskId} className="task__description">
              {task.description}
            </label>
            <span id={`${taskId}-value`} className="task__value" aria-hidden="true">
              {task.value}
            </span>
          </li>
        )
      })}
    </ul>
  )
}

export default TaskList
