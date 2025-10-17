import joblib
import numpy as np
import pandas as pd
from tensorflow.keras.models import load_model

# Load model and preprocessors
model = load_model("ai_model.keras")
scaler = joblib.load("scaler.pkl")
mlb = joblib.load("mlb.pkl")

# Define full feature list (these MUST match training data)
features = [
    "Math", "Physics", "Chemistry", "Biology", "Coding", "Engineering",
    "Curiosity_about_how_nature_works",
    "Love_for_working_with_computers",
    "Passion_for_building_or_fixing_things", "Interest_in_analyzing_data_or_patterns",
    "Curiosity_about_human_body_and_health", "Excitement_about_future_technologies",
    "Love_for_experiments_and_hands_on_projects", "Motivation_to_create_social_or_environmental_impact",
    "Creativity_Level", "Frustration_Tolerance",
    "Enjoys_Challenges", "Adaptability",
]

# Function to collect validated input
def get_user_input():
    print("🔍 Please rate the following from 1 (low) to 5 (high):")
    values = []
    for feat in features:
        while True:
            try:
                val = int(input(f" {feat.replace('_', ' ')} (1-5): "))
                if 1 <= val <= 5:
                    values.append(val)
                    break
                else:
                    print("❌ Please enter a number between 1 and 5.")
            except ValueError:
                print("❌ Invalid input. Please enter a number.")
    return pd.DataFrame([values], columns=features)

# STEP 1: Get input from user
user_input = get_user_input()

# STEP 2: Scale the input
user_scaled = scaler.transform(user_input)

# STEP 3: Analyze input strength
average_score = user_input.mean(axis=1).values[0]
high_scores = (user_input.values[0] >= 4).sum()
low_scores = (user_input.values[0] <= 2).sum()

# STEP 4: Handle weak or unclear inputs with fallback logic


    # STEP 6: Personalized Explanation
   # STEP 4: Detect uniform inputs and respond accordingly
unique_values = set(user_input.values[0])

if len(unique_values) == 1:
    single_value = list(unique_values)[0]

    if single_value == 1:
        print("\n⚠️ It seems like you're unsure or not confident in any STEM areas right now.")
        print("🧭 No worries—you're just getting started. We recommend exploring general STEM topics to discover your interests.")
        print("🎯 Suggested Starting Courses:")
        print("➡️ Introduction to Science and Technology")
        print("➡️ Basic Programming Concepts")
        print("➡️ General Engineering Principles")
        print("➡️ We recommend starting with courses that are more about exploration than specialization. No pressure to choose now — just explore and see what sparks your curiosity.")

    elif single_value == 2:
        print("\n📉 You're still figuring things out, and that's okay.")
        print("🔍 You're starting to show slight interest in STEM. Let's help you build confidence.")
        print("🎯 Suggested Courses:")
        print("➡️ Basic Science Courses")
        print("➡️ Digital Skills And Introduction To Programming")
        print("➡️ Engineering And Building Basics")

    elif single_value == 3:
        print("\n📊 You're neutral—not super interested or disinterested.")
        print("🔁 This is a perfect time to explore different paths before you specialize.")
        print("🎯 Try out:")
        print("➡️ Introduction To Innovation And Future Tech")
        print("➡️ Environmental Science And Climate Change")
        print("➡️ Human Body And Health Science")
        print("➡️ Engineering Projects For Beginners")

    elif single_value == 4:
        print("\n🚀 You're showing solid interest and confidence across the board!")
        print("🧠 Let’s help you go deeper and challenge yourself in multiple domains.")
        print("🎯 Suggested Advanced Starters:")
        print("➡️ Datascience With Real Life Datasets, Because Data Is King Now!!")
        print("➡️ Sustainable Development And Technology Into Solving Real World Problems")
        print("➡️ Advanced Artificial Intelligence")
        print("➡️ Human Biology And Medicine")
        print("➡️ Electronics And Robotics Projects")



    elif single_value == 5:
        print("\n🔥 You're highly confident and motivated in every area—superstar mode activated!")
        print("👑 You're likely a top-tier STEM explorer ready for real-world innovation.")
        print("🎯 Recommended Elite Courses:")
        print("➡️ Building Advanced AI Models")
        print("➡️ Advanced Robotics And Automation")
        print("➡️ Biomedical Innovation")
        print("🎯 Advanced Engineering In Solving Real World Problems")
        print("➡️ Your Passion For STEM Is Off The Charts! You’re Ready For Real Challenges And World-Changing Ideas. We Recommend Diving Deep Into Advanced Subjects, Tackling Real-World Problems, And Even Starting Your Own STEM-Based Projects Or Ventures.")

else:
    # If it's not a uniform input, move on to prediction
    # STEP 5: Make Prediction
    pred_prob = model.predict(user_scaled)
    pred_binary = (pred_prob > 0.3).astype(int)
    predicted_path = mlb.inverse_transform(pred_binary)[0]

    # STEP 6: Personalized Explanation
    math_conf = user_input.iloc[0]['Math']
    coding_conf = user_input.iloc[0]['Coding']

    if "Mechanical Engineering" in predicted_path and user_input['Coding'] >= 4 and user_input['Excitement_about_future_technologies'] >= 4:
        predicted_path = ["Artificial Intelligence", "Computer Science"]


    if math_conf >= 4 and coding_conf >= 4:
        reasoning = "Based on your strong skills in Math and interest in Coding/AI,"
    elif math_conf >= 4:
        reasoning = "Based on your strong Math skills,"
    elif coding_conf >= 4:
        reasoning = "Based on your interest in Coding and AI,"
    elif high_scores > 6:
        reasoning = "With your high interest in many STEM traits,"
    else:
        reasoning = "Based on your academic interests and personality traits,"

    # STEP 7: Display Result
    print("\n🎓 Recommended STEM Learning Path for You:")
    print(f"{reasoning} we recommend the following learning path:")
    for topic in predicted_path:
        print(f"➡️ {topic}")
