import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { selectVisibleTasks } from "../../redux/selectors";
import { toggleTask } from "../../redux/tasksSlice";
import { deleteTask } from "../../redux/operations";
import { fetchTasks } from "../../redux/operations";

const TaskList = () => {
  const visibleTasks = useSelector(selectVisibleTasks);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  return (
    <div>
      <h3>Tasks:</h3>
      <ul>
        {visibleTasks.map((task) => (
          <li key={task.id}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => dispatch(toggleTask(task.id))}
            />
            <span
              style={{
                textDecoration: task.completed ? "line-through" : "none",
              }}
            >
              {task.text}
            </span>
            <button onClick={() => dispatch(deleteTask(task.id))}>
              Видалити
            </button>
          </li>
        ))}
      </ul>
      {visibleTasks.length === 0 && <p>Задач не найдено.</p>}
    </div>
  );
};

export default TaskList;
