import os
from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import google.generativeai as genai

app = Flask(__name__)
CORS(app)

from dotenv import load_dotenv
load_dotenv()

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

@app.route('/analyze', methods=['POST'])
def analyze():
    if 'file' not in request.files:
        return jsonify({'error': 'No file uploaded'}), 400
    
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No selected file'}), 400
    
    try:
        df = pd.read_csv(file)
        
        # Check for required columns
        required_cols = ['Gender', 'Salary']
        missing_cols = [col for col in required_cols if col not in df.columns]
        if missing_cols:
            return jsonify({'error': f'Missing columns: {", ".join(missing_cols)}'}), 400
        
        # Ensure Salary is numeric
        df['Salary'] = pd.to_numeric(df['Salary'], errors='coerce')
        df = df.dropna(subset=['Salary', 'Gender'])
        
        # Calculate averages
        male_avg = df[df['Gender'].str.lower() == 'male']['Salary'].mean()
        female_avg = df[df['Gender'].str.lower() == 'female']['Salary'].mean()
        
        male_avg = float(male_avg) if not pd.isna(male_avg) else 0.0
        female_avg = float(female_avg) if not pd.isna(female_avg) else 0.0
        
        bias_score = abs(male_avg - female_avg)
        
        # Gemini AI Prompt
        prompt = f"Male avg salary is {male_avg} and female avg salary is {female_avg}. Explain bias and suggest fixes."
        try:
            model = genai.GenerativeModel('gemini-pro')
            response = model.generate_content(prompt)
            explanation = response.text
        except Exception as e:
            explanation = f"AI Explanation unavailable. Please check your API key. Error: {str(e)}"
        
        return jsonify({
            'bias_score': bias_score,
            'male_avg': male_avg,
            'female_avg': female_avg,
            'message': explanation
        })

    except Exception as e:
        return jsonify({'error': f'Error processing file: {str(e)}'}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)
