import { useState } from "react";
import { ToggleDiv, LI, P, I } from "../Styles/Component.styles";

function ListItem({ item, index, deleteItem, check, editTask, editing, setEditing }) {
    const [temp, setTemp] = useState(item.text);

    return (
        <LI>
            {editing === index ?
                <input 
                    value={temp}
                    onChange={(e) => setTemp(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') editTask(index, temp);
                        if (e.key === 'Escape') setEditing(null);
                    }}
                /> :
                <P onClick={() => check(index)} $completed={item.completed}>{item.text}</P>
            }
            <ToggleDiv>
            <I 
                className="fa-solid fa-pen-to-square"
                onClick={() => setEditing(index)}
            ></I>
            <I 
                className="fa-solid fa-trash-can"
                onClick={() => deleteItem(index)}
            >
            </I>
            </ToggleDiv>
        </LI>
    )
}

export default ListItem;