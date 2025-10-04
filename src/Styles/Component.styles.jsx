import styled from "styled-components";

export const Class = styled.div`
    width: 500px;
    height: 420px;
    padding: 30px 40px;
    background-color: #fff;
    border-radius: 6px;
    box-shadow: 0 6px 4px 0 rgb(0,0,0,0.08);   
`

export const InputClass = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: 20px 0;
    border: 1px dashed #999;
    border-radius: 100px;
`

export const InputStyle = styled.input`
    border: none;
    padding: 10px;
    padding-left: 30px;
    outline: none;
    color: #333;
    font-size: 16px;
    border-radius: 100px;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
`

export const ButtonStyle = styled.button`
    padding: 12px 20px;
    color: #fff;
    font-size: 16px;
    border-radius: 100px;
    border: none;
    background-color: darkcyan;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    cursor: pointer;
    transition: 0.07s ease-in-out;

    &:hover {
        scale: 1.1;
    }

    &:active {
        scale: 0.9;
    }
`

export const Text = styled.h1`
    font-size: 36px;
    color: #222;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    font-weight: 400;
`

export const ListDiv = styled.div`
    padding: 10px 0;
    height: 230px;
    width: 100%;
    overflow-x: hidden;
    overflow-y: auto;

    &::-webkit-scrollbar {width: 6px}
    &::-webkit-scrollbar-thumb {background-color: #eee; border-radius: 5px}
`

export const ToggleDiv = styled.div`
    display: flex;
    align-items: center;
    gap: 18px;
`

export const UL = styled.ul`
    display: flex;
    flex-direction: column;
    justify-content: center;
    row-gap: 20px;
`

export const LI = styled.li`
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: #fff;
    padding: 14px 20px;
    box-shadow: 0 6px 8px 0 rgb(0,0,0,0.05);
    position: relative;
`

export const P = styled.p`
    margin-left: 26px;
    font-size: 18px;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    cursor: pointer;
    text-decoration: ${props => (props.$completed ? 'line-through' : 'none')};
    color: ${props => (props.$completed ? '#aaa' : '#222')};

    &:before {
        content: '';
        position: absolute;
        top: 18px;
        left: 14px;
        height: 16px;
        width: 16px;
        border: 1px solid ${props => (props.$completed ? 'green' : '#555')};
        background: ${props => (props.$completed ? 'green' : 'transparent')};
        border-radius: 100px;
    }
    
    &::after {
        content: ${props => (props.$completed ? '"✔"' : '""')};
        position: absolute;
        top: 18px;
        left: 17px;
        font-size: 14px;
        color: #fff;
    }
`

export const I = styled.i`
    color: #222;
    font-size: 18px;
    cursor: pointer;
    transition: 0.08s ease-in-out;

    &:nth-child(1):hover {scale: 1.1; color: #aaa}
    &:nth-last-child(1):hover {scale: 1.1; color: #f00}
    &:active {scale: 0.9;}
`