from flask import Flask, jsonify, render_template, request
from urllib.parse import urlparse

app = Flask(__name__)


def validate_profile(data):
    if not isinstance(data, dict):
        return None, "Send profile details as a JSON object."

    name = data.get("name")
    bio = data.get("bio")
    image_url = data.get("image_url")

    if not isinstance(name, str) or not name.strip():
        return None, "Name is required."
    if not isinstance(bio, str) or not bio.strip():
        return None, "Bio is required."
    if not isinstance(image_url, str) or not image_url.strip():
        return None, "Image URL is required."

    name, bio, image_url = name.strip(), bio.strip(), image_url.strip()
    if len(name) > 80:
        return None, "Name must be 80 characters or fewer."
    if len(bio) > 300:
        return None, "Bio must be 300 characters or fewer."

    parsed = urlparse(image_url)
    if not image_url.startswith("https://") or not parsed.netloc:
        return None, "Image URL must be a valid URL that starts with https://."

    return {"name": name, "bio": bio, "image_url": image_url}, None


@app.get("/")
def home():
    return render_template("index.html")


@app.post("/profile")
def create_profile():
    profile, error = validate_profile(request.get_json(silent=True))
    if error:
        return jsonify({"error": error}), 400
    return jsonify({"message": "Profile created successfully.", "profile": profile}), 200


@app.errorhandler(404)
def not_found(_error):
    return jsonify({"error": "The requested resource was not found."}), 404


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
