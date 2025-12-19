# React Conditional Rendering Assignment

This repository contains solutions for React conditional rendering and useEffect exercises.

## Q1: Conditional Rendering — Status Toggle Component

A component with a button and status state. When clicked:
- If status is false → changes to true and shows ComponentA
- If status is true → changes to false and shows ComponentB

**Features:**
- Status managed using useState
- Conditional rendering using ternary operator (? :)
- ComponentA shows: "Status is TRUE"
- ComponentB shows: "Status is FALSE"

## Q2: Conditional Styling — Change Div Color on Button Click

A component with a div containing text and a button that toggles the div color between Red and Blue.

**Features:**
- Color state managed using useState
- Style changes using conditional inline styling
- Initial color: Red
- After click: Blue
- Next click: Red again (toggles)

## Q3: Iteration + Fetch + Cleanup — Todo List with Unmount Button

A small app that:
- Fetches first 15 todos from https://jsonplaceholder.typicode.com/todos on initial render
- Stores todos in useState
- Renders a list of TodoCard components
- TodoCard accepts userId, title, and completed as props
- Has an "Unmount Todos" button that unmounts the TodosList component
- Shows alert("cleanup worked") in cleanup function

**Features:**
- useEffect with cleanup function
- .slice(0, 15) to get first 15 todos
- .map() to iterate and render TodoCard components
- TodoCard is a separate component
- Cleanup function runs when unmounted and shows alert
