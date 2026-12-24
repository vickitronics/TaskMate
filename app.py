from flask import Flask, render_template, request, redirect, url_for, jsonify
import sqlite3

app = Flask(__name__)

# Database connection
def get_db_connection():
    conn = sqlite3.connect("taskmate.db")
    conn.row_factory = sqlite3.Row
    return conn

# Create database and tasks table
def init_db():
    conn = get_db_connection()
    conn.execute("""
        CREATE TABLE IF NOT EXISTS tasks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            completed INTEGER DEFAULT 0,
            due_date TEXT
        )
    """)
    conn.commit()
    conn.close()

# Homepage
@app.route("/")
def home():
    return render_template("index.html")

# Get all tasks
@app.route("/tasks", methods=["GET"])
def get_tasks():
    conn = get_db_connection()
    tasks = conn.execute("SELECT * FROM tasks ORDER BY id DESC").fetchall()
    conn.close()

    return jsonify([dict(task) for task in tasks])


# Dashboard statistics
@app.route("/stats", methods=["GET"])
def get_stats():
    conn = get_db_connection()

    total = conn.execute(
        "SELECT COUNT(*) FROM tasks"
    ).fetchone()[0]

    completed = conn.execute(
        "SELECT COUNT(*) FROM tasks WHERE completed = 1"
    ).fetchone()[0]

    pending = total - completed

    conn.close()

    return jsonify({
        "total": total,
        "pending": pending,
        "completed": completed
    })

# Add a task
@app.route("/tasks", methods=["POST"])
def add_task():
    data = request.get_json()

    if not data or not data.get("title", "").strip():
        return jsonify({"error": "Task title is required"}), 400

    conn = get_db_connection()
    conn.execute(
        "INSERT INTO tasks (title, due_date) VALUES (?, ?)",
        (data["title"].strip(), data.get("due_date"))
    )
    conn.commit()
    conn.close()

    return jsonify({"message": "Task added successfully"}), 201


# Edit an existing task
@app.route("/tasks/<int:task_id>", methods=["PUT"])
def edit_task(task_id):
    data = request.get_json()

    if not data or not data.get("title", "").strip():
        return jsonify({"error": "Task title is required"}), 400

    conn = get_db_connection()

    cursor = conn.execute(
        "UPDATE tasks SET title = ? WHERE id = ?",
        (data["title"].strip(), task_id)
    )

    conn.commit()
    conn.close()

    if cursor.rowcount == 0:
        return jsonify({"error": "Task not found"}), 404

    return jsonify({"message": "Task updated successfully"})

# Delete a task
@app.route("/tasks/<int:task_id>", methods=["DELETE"])
def delete_task(task_id):
    conn = get_db_connection()
    cursor = conn.execute(
        "DELETE FROM tasks WHERE id = ?", (task_id,)
    )
    conn.commit()
    conn.close()

    if cursor.rowcount == 0:
        return jsonify({"error": "Task not found"}), 404

    return jsonify({"message": "Task deleted successfully"})

# Mark task as completed or incomplete
@app.route("/tasks/<int:task_id>/toggle", methods=["POST"])
def toggle_task(task_id):
    conn = get_db_connection()

    task = conn.execute(
        "SELECT completed FROM tasks WHERE id = ?", (task_id,)
    ).fetchone()

    if task is None:
        conn.close()
        return jsonify({"error": "Task not found"}), 404

    new_status = 0 if task["completed"] else 1

    conn.execute(
        "UPDATE tasks SET completed = ? WHERE id = ?",
        (new_status, task_id)
    )

    conn.commit()
    conn.close()

    return jsonify({"completed": new_status})

# Initialize database whenever the application loads
init_db()

if __name__ == "__main__":
    app.run(debug=True)
