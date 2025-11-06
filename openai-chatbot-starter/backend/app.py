from dotenv import load_dotenv
import os
from flask import Flask, request, Response
from flask_cors import CORS
from openai_service import OpenAIService  # Import the OpenAIService class

app = Flask(__name__)
CORS(app)
load_dotenv(dotenv_path=".env")
assistant_id = os.getenv('ID')

@app.route('/api/chat-stream', methods=['POST'])
def chat_stream():
    data = request.json
    user_message = data.get("message", "")

    if not user_message:
        return Response("No message provided", status=400)

    # Create an instance of OpenAIService with the fixed assistant_id
    service = OpenAIService(assistant_id)

    def generate_response():
        try:
            response = service.generate_response(user_message)

            if not response:
                yield "Error: No response from service"
                return

            for chunk in response:
                yield chunk
        except Exception as e:
            yield f"Error: {str(e)}"

    return Response(generate_response(), content_type='text/plain', status=200,
                    headers={'Transfer-Encoding': 'chunked'})

if __name__ == '__main__':
    app.run(debug=True)
