import sqlite3

conn = sqlite3.connect("chatbot.db")
cursor = conn.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS faq (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    question TEXT NOT NULL,
    answer TEXT NOT NULL
)
""")

cursor.execute("""
INSERT INTO faq (question, answer)
VALUES
('services', 'We provide AI Chatbot Development, Customer Support Automation, Lead Generation and Analytics.')
""")

cursor.execute("""
INSERT INTO faq (question, answer)
VALUES
('pricing', 'Basic Plan: $29/month, Pro Plan: $79/month, Enterprise Plan: Custom Pricing.')
""")

cursor.execute("""
INSERT INTO faq (question, answer)
VALUES
('trial', 'Yes, we offer a 14-day free trial.')
""")

cursor.execute("""
INSERT INTO faq (question, answer)
VALUES
('support', 'We provide 24/7 customer support.')
""")

cursor.execute("""
INSERT INTO faq (question, answer)
VALUES
('contact', 'Contact us at support@chatbotai.com.')
""")

conn.commit()
conn.close()

print("Database created successfully!")