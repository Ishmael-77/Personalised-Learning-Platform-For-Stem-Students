# STEP 0: Install Required Libraries (run once if needed)
# pip install pandas scikit-learn tensorflow joblib

import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import MultiLabelBinarizer, StandardScaler
from sklearn.metrics import accuracy_score
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Dense, Dropout
from tensorflow.keras.callbacks import EarlyStopping
import joblib
import ast

# ------------------ STEP 1: Load and Clean Dataset ------------------

# Load your dataset (change the path if needed)
df = pd.read_csv("plpfss\src\backend\dataset.csv")

# Safely parse list-style strings in "Interest" column
def safe_literal_eval(val):
    try:
        return ast.literal_eval(val)
    except (ValueError, SyntaxError):
        return [val]  # Fallback: wrap single string in list

# Apply to target column
df["Recommended_Path"] = df["Recommended_Path"].apply(safe_literal_eval)

# ------------------ STEP 2: Define Features and Target ------------------

# These should match exactly with your prediction input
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

X = df[features]
y = df["Recommended_Path"]

# ------------------ STEP 3: Encode the Target Labels ------------------

mlb = MultiLabelBinarizer()
y_encoded = mlb.fit_transform(y)
joblib.dump(mlb, "mlb.pkl")  # Save the label encoder for later

# ------------------ STEP 4: Scale the Input Features ------------------

scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)
joblib.dump(scaler, "scaler.pkl")  # Save the scaler for reuse in prediction

# ------------------ STEP 5: Train/Test Split ------------------

X_train, X_test, y_train, y_test = train_test_split(
    X_scaled, y_encoded, test_size=0.2, random_state=42
)

# ------------------ STEP 6: Build the Model ------------------

model = Sequential([
    Dense(256, activation='relu', input_shape=(X_train.shape[1],)),
    Dropout(0.4),
    Dense(128, activation='relu'),
    Dropout(0.3),
    Dense(64, activation='relu'),
    Dense(y_encoded.shape[1], activation='sigmoid')  # Multi-label output
])

model.compile(optimizer='adam', loss='binary_crossentropy', metrics=['accuracy'])

# ------------------ STEP 7: Train the Model ------------------

early_stop = EarlyStopping(monitor='val_loss', patience=10, restore_best_weights=True)

model.fit(
    X_train, y_train,
    epochs=2000,
    batch_size=16,
    validation_split=0.1,
    verbose=1
)

# ------------------ STEP 8: Save the Trained Model ------------------

model.save("ai_model.keras")
print("✅ Model saved successfully!")

# ------------------ STEP 9: Evaluate Performance ------------------

y_pred_prob = model.predict(X_test)

best_threshold = 0.3  # You can change this after testing thresholds above


# Use the best threshold to define y_pred
y_pred = (y_pred_prob > best_threshold).astype(int)

# Step 10: Accuracy Metrics
exact_match = np.mean(np.all(y_pred == y_test, axis=1))
print(f"\n✅ Exact Match Accuracy: {exact_match * 100:.2f}%")
print(f"✅ Binary Accuracy Score: {accuracy_score(y_test, y_pred) * 100:.2f}%")

# STEP 11: Predict Sample
sample_index = 0
predicted = mlb.inverse_transform(np.array([y_pred[sample_index]]))[0]
actual = mlb.inverse_transform(np.array([y_test[sample_index]]))[0]

print(f"\n🎯The Predicted Learning Path Is: {predicted}")
print(f"✅ The Actual Learning Path Is: {actual}")