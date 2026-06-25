from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import sqlite3

app = Flask(__name__)
CORS(app)

# ==========================
# DATABASE INITIALIZATION
# ==========================

def init_db():

    conn = sqlite3.connect("chatbot.db")
    cursor = conn.cursor()

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS faq(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        question TEXT NOT NULL,
        answer TEXT NOT NULL
    )
    """)

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS chat_logs(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        question TEXT
    )
    """)

    conn.commit()
    conn.close()

init_db()

# ==========================
# STATIC FILES
# ==========================

@app.route("/")
def home():
    return send_from_directory(".", "dashboard.html")

@app.route("/dashboard.js")
def dashboard_js():
    return send_from_directory(".", "dashboard.js")

# ==========================
# ADD FAQ
# ==========================

@app.route("/addfaq", methods=["POST"])
def addfaq():

    data = request.json

    print("Received:", data)

    question = data.get("question", "").strip().lower()
    answer = data.get("answer", "").strip()

    if not question or not answer:
        return jsonify({
            "message": "Question and Answer are required"
        }), 400

    conn = sqlite3.connect("chatbot.db")
    cursor = conn.cursor()

    cursor.execute(
        """
        INSERT INTO faq(question, answer)
        VALUES(?, ?)
        """,
        (question, answer)
    )

    conn.commit()
    conn.close()

    return jsonify({
        "message": "FAQ Added Successfully"
    })

# ==========================
# GET ALL FAQS
# ==========================

@app.route("/faqs")
def faqs():

    conn = sqlite3.connect("chatbot.db")
    cursor = conn.cursor()

    cursor.execute(
        "SELECT * FROM faq ORDER BY id DESC"
    )

    rows = cursor.fetchall()

    conn.close()

    return jsonify([
        {
            "id": row[0],
            "question": row[1],
            "answer": row[2]
        }
        for row in rows
    ])

# ==========================
# DELETE FAQ
# ==========================

@app.route("/deletefaq/<int:id>", methods=["DELETE"])
def deletefaq(id):

    conn = sqlite3.connect("chatbot.db")
    cursor = conn.cursor()

    cursor.execute(
        "DELETE FROM faq WHERE id=?",
        (id,)
    )

    conn.commit()
    conn.close()

    return jsonify({
        "message": "FAQ Deleted Successfully"
    })

# ==========================
# CHATBOT
# ==========================

@app.route("/chat", methods=["POST"])
def chat():

    data = request.json

    message = data.get(
        "message",
        ""
    ).strip().lower()

    conn = sqlite3.connect("chatbot.db")
    cursor = conn.cursor()

    # Store question asked
    cursor.execute(
        """
        INSERT INTO chat_logs(question)
        VALUES(?)
        """,
        (message,)
    )

    conn.commit()

    # Search FAQ database
    cursor.execute(
        """
        SELECT answer
        FROM faq
        WHERE LOWER(question)=?
        """,
        (message,)
    )

    result = cursor.fetchone()

    conn.close()

    if result:

        return jsonify({
            "reply": result[0]
        })

    return jsonify({
        "reply":
        "Sorry, I can only answer questions available in our company knowledge base."
    })

# ==========================
# DASHBOARD STATS
# ==========================

@app.route("/stats")
def stats():

    conn = sqlite3.connect("chatbot.db")
    cursor = conn.cursor()

    cursor.execute(
        "SELECT COUNT(*) FROM faq"
    )

    faq_count = cursor.fetchone()[0]

    cursor.execute(
        "SELECT COUNT(*) FROM chat_logs"
    )

    question_count = cursor.fetchone()[0]

    conn.close()

    return jsonify({
        "faq_count": faq_count,
        "question_count": question_count,
        "user_count": 1
    })

# ==========================
# CHECK DATABASE
# ==========================

@app.route("/checkdb")
def checkdb():

    conn = sqlite3.connect("chatbot.db")
    cursor = conn.cursor()

    cursor.execute(
        "SELECT * FROM faq"
    )

    rows = cursor.fetchall()

    conn.close()

    return jsonify(rows)

# ==========================
# RUN APP
# ==========================

if __name__ == "__main__":
    app.run(debug=True)



