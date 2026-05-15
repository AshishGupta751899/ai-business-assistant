

# from rest_framework.decorators import api_view
# from rest_framework.response import Response
# from .services.ai_service import ask_ai

# @api_view(['POST'])
# def chat(request):
#     prompt = request.data.get("message")

#     if not prompt:
#         return Response({"error": "Message required"}, status=400)

#     result = ask_ai(prompt)

#     try:
#         reply = result["choices"][0]["message"]["content"]
#     except:
#         reply = result

#     return Response({"reply": reply})

from rest_framework.decorators import api_view
from rest_framework.response import Response
from .services.ai_service import ask_ai

@api_view(['POST'])
def chat(request):
    prompt = request.data.get("message")

    result = ask_ai(prompt)

    reply = result.get("choices", [{}])[0].get("message", {}).get("content", "No response")

    # return Response({"reply": reply})
    return Response(result)