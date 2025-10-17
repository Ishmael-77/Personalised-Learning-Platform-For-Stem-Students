from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np
import pandas as pd
from tensorflow.keras.models import load_model
from googleapiclient.discovery import build
from bs4 import BeautifulSoup
import requests
from curated_links import curated_resources

app = Flask(__name__)
CORS(app)

# Load AI model and preprocessing tools
model = load_model("ai_model.keras")
scaler = joblib.load("scaler.pkl")
mlb = joblib.load("mlb.pkl")


features = [
    "Math", "Physics", "Chemistry", "Biology", "Coding", "Engineering",
    "Curiosity_about_how_nature_works",
    "Love_for_working_with_computers",
    "Passion_for_building_or_fixing_things", "Interest_in_analyzing_data_or_patterns",
    "Curiosity_about_human_body_and_health", "Excitement_about_future_technologies",
    "Love_for_experiments_and_hands_on_projects", "Motivation_to_create_social_or_environmental_impact",
    "Creativity_Level", "Frustration_Tolerance",
    "Enjoys_Challenges", "Adaptability"
]

def get_curated_or_scraped_links(topic):
    if topic in curated_resources:
        return {
            "youtube_links": curated_resources[topic].get("YouTube", []),
            "course_links": (
                curated_resources[topic].get("Udemy", []) +
                curated_resources[topic].get("Coursera", [])
            )
        }
    else:
        return {
            "youtube_links": search_youtube_videos(topic),
            "course_links": search_course_links(topic)
        }

def search_youtube_videos(topic, max_results=3):
    youtube = build("youtube", "v3", developerKey=YOUTUBE_API_KEY)
    request = youtube.search().list(
        q=f"{topic} course for beginners",
        part="snippet",
        type="video",
        maxResults=max_results
    )
    response = request.execute()
    return [f"https://www.youtube.com/watch?v={item['id']['videoId']}" for item in response['items']]

def search_course_links(topic, max_results=3):
    headers = {"User-Agent": "Mozilla/5.0"}
    query = f"{topic} site:coursera.org OR site:udemy.com"
    url = f"https://www.google.com/search?q={query}"
    response = requests.get(url, headers=headers)
    soup = BeautifulSoup(response.text, "html.parser")
    links = []
    for result in soup.select('a'):
        href = result.get('href')
        if href and ("udemy.com" in href or "coursera.org" in href):
            href = href.split("&")[0].replace("/url?q=", "")
            if href not in links:
                links.append(href)
            if len(links) >= max_results:
                break
    return links

@app.route("/recommend", methods=["POST"])
def recommend():
    data = request.json
    print("Received quiz answers:", data)

    try:
        input_df = pd.DataFrame([[data[feat] for feat in features]], columns=features)
    except KeyError as e:
        return jsonify({"error": f"Missing input feature: {e}"}), 400

    user_scaled = scaler.transform(input_df)

    average_score = input_df.mean(axis=1).values[0]
    high_scores = (input_df.values[0] >= 4).sum()
    low_scores = (input_df.values[0] <= 2).sum()
    unique_values = set(input_df.values[0])

    if len(unique_values) == 1:
        single_value = list(unique_values)[0]
        basic_topics = {
            1: ["Basic Programming", "General Engineering", "Intro to Science"],
            2: ["Digital Skills", "Science Basics", "Creative Thinking"],
            3: ["Innovation", "Environmental Science", "Tech & Society"],
            4: ["Data Science", "AI", "Electronics"],
            5: ["Advanced AI", "Robotics", "Biomedical Engineering"]
        }
        general_topics = basic_topics.get(single_value, [])
        recommendations = []
        for topic in general_topics:
            links = get_curated_or_scraped_links(topic)
            recommendations.append({
                "field": topic,
                "youtube_links": links["youtube_links"],
                "course_links": links["course_links"]
            })
        return jsonify({
            "type": "general",
            "recommendations": recommendations,
            "note": "Your answers were uniform, so we've suggested general areas to explore."
        })

    pred_prob = model.predict(user_scaled)
    pred_binary = (pred_prob > 0.3).astype(int)
    predicted_path = mlb.inverse_transform(pred_binary)[0]

    if not predicted_path:
        return jsonify({
            "type": "none",
            "message": "No specific path detected. Try answering more strongly."
        })

    results = []
    for topic in predicted_path:
        links = get_curated_or_scraped_links(topic)
        results.append({
            "field": topic,
            "youtube_links": links["youtube_links"],
            "course_links": links["course_links"]
        })

    return jsonify({
        "type": "ai",
        "reasoning": "Based on your traits and interests, we’ve matched you with these fields.",
        "recommendations": results
    })

@app.route("/resources", methods=["POST"])
def get_resources():
    data = request.json
    topics = data.get("topics", [])

    enriched = []
    for topic in topics:
        links = get_curated_or_scraped_links(topic)
        enriched.append({
            "field": topic,
            "youtube_links": links["youtube_links"],
            "course_links": links["course_links"]
        })

    return jsonify({"resources": enriched})

if __name__ == "__main__":
    app.run(debug=True)
