"""
Jimmy Sakala — Portfolio backend
=================================
A small Flask app that serves the landing page and dashboard, and stores
contact-form submissions to a local JSON file (messages.json).

Run locally:
    pip install -r requirements.txt
    python app.py

Then open http://127.0.0.1:5000
"""

from flask import Flask, render_template, request, jsonify
from datetime import datetime
import json
import os
import re

app = Flask(__name__)

MESSAGES_FILE = (
    "/tmp/messages.json"
    if os.environ.get("VERCEL")
    else os.path.join(os.path.dirname(__file__), "messages.json")
)
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


@app.route("/")
def index():
    """Landing page."""
    return render_template("index.html")


@app.route("/dashboard")
def dashboard():
    """Main portfolio dashboard: about, skills, projects, education, contact."""
    return render_template("dashboard.html")


@app.route("/api/contact", methods=["POST"])
def contact():
    """
    Accepts a contact-form submission (JSON: name, email, message) and
    appends it to messages.json.

    NOTE: This does not send an actual email. To wire up real email
    delivery, plug in an SMTP call or a service like SendGrid / Mailgun
    here, using environment variables for credentials (never hardcode them).
    """
    data = request.get_json(silent=True) or {}

    name = (data.get("name") or "").strip()
    email = (data.get("email") or "").strip()
    message = (data.get("message") or "").strip()

    if not name or not email or not message:
        return jsonify({"error": "Name, email, and message are all required."}), 400

    if not EMAIL_RE.match(email):
        return jsonify({"error": "That email address doesn't look valid."}), 400

    entry = {
        "name": name,
        "email": email,
        "message": message,
        "received_at": datetime.utcnow().isoformat() + "Z",
    }

    existing = []
    if os.path.exists(MESSAGES_FILE):
        try:
            with open(MESSAGES_FILE, "r", encoding="utf-8") as f:
                existing = json.load(f)
        except (json.JSONDecodeError, OSError):
            existing = []

    existing.append(entry)

    with open(MESSAGES_FILE, "w", encoding="utf-8") as f:
        json.dump(existing, f, indent=2)

    return jsonify({"ok": True}), 200


if __name__ == "__main__":
    # debug=True is fine for local development; turn off before deploying.
    app.run(debug=True)
