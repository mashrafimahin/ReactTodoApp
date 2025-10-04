import { useState } from "react";
import { InputClass, InputStyle, ButtonStyle } from "../Styles/Component.styles";

function Input({ addtask }) {
    const [inputText, setInputText] = useState('');

    return (
        <InputClass>
            <InputStyle
                type="text"
                placeholder="Add a task..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
            />
            <ButtonStyle type="button" onClick={() => {
                    addtask(inputText)
                    setInputText('')
                }
            }>Add Task</ButtonStyle>
        </InputClass>
    )
}

export default Input;