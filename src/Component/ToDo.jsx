import { Class, ListDiv, UL } from "../Styles/Component.styles";
import Title from "./Title";
import Input from "./Input";
import ListItem from "./List";
import { useEffect, useState } from "react";

function Todo() {
    const savedTodo = JSON.parse(localStorage.getItem('data')) || [];
    const [todo, setTodo] = useState(savedTodo);
    const [editing, setEditing] = useState(null);

    useEffect(() => {
        localStorage.setItem('data', JSON.stringify(todo))
    }, [todo])

    const addtask = (inputText) => {
        let newTask = {
            text: inputText,
            completed: false
        }
        setTodo([...todo, newTask]);
    }

    const deleteItem = (index) => {
        setTodo(todo.filter((_, i) => i !== index));
    }

    const check = (index) => {
        let update = [...todo];
        update[index].completed = !update[index].completed;
        setTodo(update)
    }
    
    const editTask = (index, editedText) => {
        let update = [...todo];
        update[index].text = editedText;
        setTodo(update);
        setEditing(null);
    }

    return (
        <Class>
            <Title>To-Do Application</Title>
            <Input addtask={addtask} />
            <ListDiv>
                <UL>
                    {todo.map((item, index) => (
                        <ListItem 
                            key={index} 
                            index={index} 
                            item={item} 
                            deleteItem={deleteItem} 
                            check={check}
                            editTask={editTask}
                            editing={editing}
                            setEditing={setEditing}
                        ></ListItem>
                    ))}
                </UL>
            </ListDiv>
        </Class>
    )
}

export default Todo;