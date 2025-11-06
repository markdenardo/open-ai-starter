from dotenv import load_dotenv
import openai
import os

class OpenAIService:
    def __init__(self, api_key):
        load_dotenv(dotenv_path=".env")
        open_api_key = os.getenv('KEY')
        self.client = openai.OpenAI(api_key=open_api_key)  # Use OpenAI client

    def generate_response(self, user_message):
        if not user_message:
            raise ValueError("User message cannot be empty")

        try:
            # Use self.client.chat.completions.create for the updated API
            response = self.client.chat.completions.create(
                model="gpt-4",
                messages=[{"role": "user", "content": user_message}],
                stream=True  # Enable streaming
            )

            # Yield streaming content chunks
            for chunk in response:
                content = chunk.choices[0].delta.content  # Adjusted to new API format
                if content:
                    yield content
        except Exception as e:
            yield f"Error: {str(e)}"
