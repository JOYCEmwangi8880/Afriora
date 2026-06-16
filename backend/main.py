from flask import Flask
from flask_cors import CORS
from database import db, init_db

from routes import properties_bp, neighborhoods_bp

app = Flask(__name__)
CORS(app)

init_db(app)

app.register_blueprint(properties_bp, url_prefix="/properties")
app.register_blueprint(neighborhoods_bp, url_prefix="/neighborhoods")

with app.app_context():
    db.create_all()

@app.route("/")
def home():
    return {"message": "Afriora Homes running"}

if __name__ == "__main__":
    app.run(debug=True)