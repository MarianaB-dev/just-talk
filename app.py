
from flask import Flask, render_template, request, jsonify
from services.ai_service import get_ai_response

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/how-it-works")
def how_it_works():
    return render_template("how_it_works.html")


@app.route("/voice")
def voice():
    return render_template("voice.html")


@app.route("/api/chat", methods=["POST"])
def chat():
    data = request.get_json()

    if not data or not data.get("message"):
        return jsonify({"error": "Please enter a message."}), 400

    user_message = data["message"]

    try:
        ai_response = get_ai_response(user_message)
        return jsonify({"reply": ai_response})

    except Exception:
        app.logger.exception("AI response error")
        return jsonify({"error": "Sorry, something went wrong."}), 500


if __name__ == "__main__":
    app.run(debug=True)
