from flask import Flask, request, jsonify
from flask_cors import CORS
import os

app = Flask(__name__)
CORS(app)

@app.route('/api/ai/suggestions', methods=['POST'])
def get_suggestions():
    data = request.json
    user_activity = data.get('activity', 'none')
    
    # Simple logic for internship demo instead of full ML model
    suggestions = [
        "Take a 5-minute break to stretch.",
        "You've been active, consider hydrating!",
        "Great progress! Time to review your goals for tomorrow."
    ]
    
    import random
    suggestion = random.choice(suggestions)
    
    return jsonify({
        "success": True,
        "suggestion": suggestion
    })

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5001))
    app.run(host='0.0.0.0', port=port)
