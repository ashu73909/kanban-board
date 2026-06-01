# KanBan Board

A simple KanBan Board built using HTML, CSS, and JavaScript that allows users to create tasks and move them across different stages using Drag & Drop.

## Features

- Add tasks dynamically.
- Drag and drop tasks between columns.
- Visual feedback during dragging.
- Scrollable task containers.
- Event delegation for handling button clicks.

## Main JavaScript Logic

### 1. Event Delegation

Instead of attaching a click listener to every button, a single click listener is attached to the document.

**Flow:**
- User clicks `+ Add Task`
- Event bubbles to `document`
- Checks if clicked element contains the `btn` class
- Creates a new task dynamically

### 2. Dynamic Task Creation

When a button is clicked:

- Prompt asks for task text.
- A new task element is created.
- Task text is assigned.
- `draggable="true"` is added.
- Task is appended to the correct column.

### 3. DOM Traversal

Used:

```js
closest(".card")
```

Purpose:

- Finds the nearest parent card of the clicked button.
- Ensures tasks are added to the correct column.

Used:

```js
querySelector(".task-cont")
```

Purpose:

- Finds the task container inside the selected card.

### 4. Drag State Management

A variable stores the currently dragged task.

Purpose:

- Allows the application to know which task is being moved during a drag operation.

### 5. Drag Start

When dragging begins:

- Stores the dragged task.
- Adds a visual dragging effect.

### 6. Drag End

When dragging ends:

- Removes dragging styles.
- Clears the stored task reference.

### 7. Allowing Drop

By default, elements do not accept drops.

Used:

```js
preventDefault()
```

Purpose:

- Enables cards to receive dropped tasks.

### 8. Drag Leave

When the cursor leaves a card:

- Removes drop-zone styling.

### 9. Drop Logic

When a task is dropped:

- Finds the card where the drop occurred.
- Finds that card's task container.
- Moves the dragged task into that container.

Important:

- No new task is created.
- The existing DOM node is moved from one container to another.

## Concepts Practiced

- Event Bubbling
- Event Delegation
- Dynamic DOM Manipulation
- DOM Traversal
- HTML Drag & Drop API
- State Management
- CSS Transitions
- Flexbox Layout
- DOM Node Movement (`appendChild`)
- Data Attributes

## Project Flow

```text
Click Add Task
      ↓
Enter Task Name
      ↓
Create Task Element
      ↓
Append to Correct Column
      ↓
Start Dragging
      ↓
Store Dragged Task
      ↓
Drag Over Another Card
      ↓
Allow Drop
      ↓
Drop Task
      ↓
Move Task to New Column
      ↓
Clear Drag State
```

### Screenshot

## Added Task

![alt text](image.png)

## Dragged Task

![alt text](image-1.png)