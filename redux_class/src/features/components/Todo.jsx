import { useSelector } from "react-redux"
import AddForm from "./AddForm";
import { useDispatch } from "react-redux";
import { deleteTodo, markAsDone } from "../todo/todoSlice";
export default function Todo() {

    const todos = useSelector((state) => state.todos);

    console.log(todos);
    const dispatch = useDispatch();
    const clickHandler = (id) => {
        dispatch(deleteTodo(id));
    }
    const markHandler = (id) => {
        dispatch(markAsDone(id));
    }
    return (
        <>
            <AddForm />
            <h2>Todo List App</h2>
            <ul>
                {todos.map((todo) =>
                    <li key={todo.id} >
                        <span style={todo.isDone ? { textDecorationLine: "line-through" }:{}}>{todo.task}</span>
                        &nbsp;&nbsp;&nbsp;&nbsp;
                        <button onClick={() => clickHandler(todo.id)}>Delete</button>
                        &nbsp;&nbsp;&nbsp;&nbsp;
                        <button onClick={() => markHandler(todo.id)}>Mark Done</button>
                    </li>)}
            </ul>
        </>
    );
}