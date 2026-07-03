"""
Student Performance Predictor - Model Training Script
Author: AI Academy Advisor
Description: Generates synthetic student metrics data, trains a Random Forest Regressor,
             and exports 'model.pkl' and 'scaler.pkl' for use in production backends.
"""

import numpy as np
import pandas as pd
import pickle
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, r2_score

def generate_synthetic_data(num_samples=1000):
    np.random.seed(42)
    
    # 1. Feature creation
    genders = np.random.choice([0, 1, 2], size=num_samples) # 0: Male, 1: Female, 2: Other
    ages = np.random.randint(15, 23, size=num_samples)
    study_hours = np.random.uniform(1.0, 10.0, size=num_samples)
    attendance = np.random.uniform(50.0, 100.0, size=num_samples)
    previous_scores = np.random.uniform(40.0, 100.0, size=num_samples)
    assignment_completion = np.random.uniform(30.0, 100.0, size=num_samples)
    internet_access = np.random.choice([0, 1], p=[0.15, 0.85], size=num_samples)
    extracurricular = np.random.choice([0, 1], p=[0.4, 0.6], size=num_samples)
    sleep_hours = np.random.uniform(4.0, 10.0, size=num_samples)
    parent_edu = np.random.choice([0, 1, 2, 3, 4], p=[0.1, 0.3, 0.4, 0.15, 0.05], size=num_samples) 
    # 0: None, 1: High School, 2: Associate, 3: Bachelor's, 4: Graduate (Master's/Doctorate)

    # 2. Formula to calculate a target academic score (representing complex real relationships)
    base_score = 35.0
    
    # Positive correlates
    attendance_contrib = (attendance / 100.0) * 25.0
    study_contrib = study_hours * 2.0
    prev_contrib = (previous_scores / 100.0) * 25.0
    assign_contrib = (assignment_completion / 100.0) * 15.0
    
    # Sleep bell curve: Optimal sleep is 8h
    sleep_deviation = np.abs(sleep_hours - 8.0)
    sleep_contrib = np.maximum(0.0, 8.0 - sleep_deviation * 1.5)
    
    # Categorical/Binary correlates
    internet_contrib = internet_access * 3.0
    extra_contrib = extracurricular * 2.0
    edu_contrib = parent_edu * 1.0
    
    # Compute score with small gaussian noise (standard deviation = 1.5)
    noise = np.random.normal(0, 1.5, size=num_samples)
    
    scores = base_score + attendance_contrib + study_contrib + prev_contrib + assign_contrib + sleep_contrib + internet_contrib + extra_contrib + edu_contrib + noise
    scores = np.clip(scores, 10.0, 100.0) # Clamp score between 10% and 100%
    
    df = pd.DataFrame({
        'gender': genders,
        'age': ages,
        'study_hours': study_hours,
        'attendance': attendance,
        'previous_score': previous_scores,
        'assignment_completion': assignment_completion,
        'internet_access': internet_access,
        'extracurricular': extracurricular,
        'sleep_hours': sleep_hours,
        'parent_education': parent_edu,
        'final_score': scores
    })
    
    return df

def train_and_export():
    print("Generating 10,000 student rows for robust learning...")
    data = generate_synthetic_data(10000)
    
    X = data.drop(columns=['final_score'])
    y = data['final_score']
    
    # Split datasets
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    # Standardize scale
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    # Fit Random Forest Regressor
    print("Fitting Random Forest Regressor model...")
    rf_model = RandomForestRegressor(n_estimators=100, max_depth=12, random_state=42, n_jobs=-1)
    rf_model.fit(X_train_scaled, y_train)
    
    # Evaluate performance
    predictions = rf_model.predict(X_test_scaled)
    mae = mean_absolute_error(y_test, predictions)
    r2 = r2_score(y_test, predictions)
    
    print(f"\n--- Model Performance Report ---")
    print(f"Mean Absolute Error (MAE): {mae:.3f}%")
    print(f"R-squared Score (R2):      {r2:.4f}")
    print(f"--------------------------------\n")
    
    # Export binaries
    print("Serializing and exporting model.pkl and scaler.pkl...")
    with open('model.pkl', 'wb') as f_model:
        pickle.dump(rf_model, f_model)
        
    with open('scaler.pkl', 'wb') as f_scaler:
        pickle.dump(scaler, f_scaler)
        
    print("Done! Model artifacts exported successfully.")

if __name__ == '__main__':
    train_and_export()
