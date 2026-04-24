import sys
import json

def predict_conversion(sales_history):
    # Simple logic to simulate an ML model prediction
    # In a real scenario, this would use scikit-learn or similar
    total_sales = sum(s['amount'] for s in sales_history)
    avg_commission = sum(s['commission'] for s in sales_history) / len(sales_history) if sales_history else 0
    
    prediction = {
        "predicted_next_month_revenue": total_sales * 1.15,
        "growth_confidence": 0.85,
        "recommendation": "Increase outreach to educational niche."
    }
    return prediction

if __name__ == "__main__":
    try:
        input_data = json.loads(sys.stdin.read())
        result = predict_conversion(input_data)
        print(json.dumps(result))
    except Exception as e:
        print(json.dumps({"error": str(e)}))
