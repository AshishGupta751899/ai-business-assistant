from openai import OpenAI

client = OpenAI()

def ask_ai(prompt):
    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {"role": "user", "content": prompt}
        ]
    )
    return response.choices[0].message.content

    import requests

def ask_ai(prompt):
    system_prompt = """
    You are a professional business assistant.
    Your job is to help with:
    - writing professional emails
    - handling client queries
    - business communication

    Always give clear, professional, and relevant answers.
    """

    full_prompt = system_prompt + "\nUser: " + prompt

    response = requests.post(
        "http://localhost:11434/api/generate",
        json={
            # "model": "llama3",
           "model": "phi",
            "prompt": full_prompt,
            "stream": False
        }
    )

    return response.json()["response"]