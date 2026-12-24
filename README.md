# TaskMate
#### Video Demo: https://youtu.be/tmXpQUbW5dE

#### Description

TaskMate is a web-based task management application designed to help users organize their daily activities, monitor their progress, and stay productive. The application provides a simple personal workspace where users can create tasks, edit existing tasks, mark tasks as completed, delete tasks, and filter their task lists according to their progress.

I developed TaskMate to address a common problem: keeping track of daily responsibilities and knowing which tasks have been completed and which still need attention. Rather than relying on memory or writing tasks down in different places, TaskMate provides a centralized dashboard where users can manage their activities.

### Features

**1. Task Management**

Users can add new tasks through an input form. Each task is saved in an SQLite database, allowing the information to remain available when the application is reopened. Users can also edit task descriptions, delete tasks they no longer need, and mark tasks as completed or incomplete using checkboxes.

**2. Task Filtering**

TaskMate provides three navigation filters: All Tasks, Pending, and Completed. These filters allow users to display tasks according to their current status. The sidebar also displays counters showing the number of tasks in each category.

**3. Dashboard Statistics**

The dashboard displays three statistics: Total Tasks, Pending Tasks, and Completed Tasks. These values are retrieved from the backend through a dedicated statistics endpoint. The statistics update whenever tasks are added, edited, deleted, or marked as completed.

**4. Responsive User Interface**

The application uses a clean green-and-white design. It includes a sidebar, dashboard cards, task management section, and an empty state for situations where no tasks are available. CSS media queries adjust the layout for smaller screens, making the application usable on different screen sizes.

### Technologies Used

- **Python:** Handles the application's backend functionality.
- **Flask:** Provides the web framework and application routes.
- **SQLite:** Stores task information in a local database.
- **HTML:** Defines the structure of the application's interface.
- **CSS:** Handles styling, layout, animations, and responsive design.
- **JavaScript:** Implements interactive functionality and communicates with the Flask backend using the Fetch API.

### Project Files

The project is organized into the following files and directories:

- `app.py`: The main Python application. It initializes Flask, establishes database connections, creates the tasks table, and defines routes for retrieving, adding, editing, deleting, completing, and counting tasks.

- `taskmate.db`: The SQLite database that stores task records. The tasks table contains an ID, title, completion status, and an optional due-date field.

- `templates/index.html`: Contains the main interface, including the sidebar, navigation filters, statistics cards, task form, task list container, and footer.

- `static/style.css`: Contains the application's visual styling, including colours, spacing, typography, dashboard layouts, task components, hover effects, and responsive media queries.

- `static/script.js`: Controls the frontend interactions. It loads tasks from the database through Flask endpoints, renders task elements dynamically, handles task creation and editing, deletes tasks, toggles completion status, applies filters, and updates dashboard statistics.

### Design Decisions

One important design decision was to use SQLite for data storage instead of keeping tasks only in JavaScript variables. This allows task records to persist between application sessions.

I also separated the frontend and backend responsibilities. Flask handles database operations and returns JSON responses, while JavaScript handles user interactions and updates the interface without requiring a full page reload after every operation.

Another design decision was to introduce task filters and dashboard statistics. These features make it easier for users to understand their progress and concentrate on outstanding responsibilities.

### Running the Application

TaskMate can be run in a CS50 Codespace with Python and Flask installed.

1. Open the terminal and navigate to the project directory:

   `cd project`

2. Install Flask if it is not already installed:

   `pip install Flask`

3. Start the application:

   `python app.py`

4. Open the forwarded application port (5000) in the Codespace browser.

The application initializes its SQLite database and creates the tasks table if it does not already exist.

### AI Assistance

During development, I used ChatGPT as a learning and development assistant. I used it to help understand programming concepts, troubleshoot errors, review implementation decisions, and improve parts of the application.

I remained responsible for understanding and evaluating the code used in the project. I also tested the application's functionality and made adjustments during development.

Any substantial AI-generated or AI-assisted code is acknowledged in the relevant source-code comments, in accordance with CS50's final project requirements.

### Future Improvements

There are several improvements I would like to introduce in future versions of TaskMate, including functional due-date management, task priorities, reminders, user accounts, and additional productivity features.

Building TaskMate has helped me gain practical experience connecting a frontend interface to a Python backend, working with databases, designing responsive layouts, and developing interactive web applications.

TaskMate represents an important step in my journey as a software developer.
