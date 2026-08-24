import math

def calculate_ai_score(citizen_data: dict, scheme_data: dict) -> dict:
    """
    Computes AI-driven recommendation score and eligibility reasoning for a government scheme.
    """
    score = 60.0
    reasons = []
    eligible = True
    
    age = citizen_data.get('age', 25)
    min_age = scheme_data.get('minAge', 18)
    max_age = scheme_data.get('maxAge', 80)
    
    # 1. Age Evaluation
    if age < min_age or age > max_age:
        eligible = False
        reasons.append(f"Age {age} does not meet requirements ({min_age}-{max_age} years).")
    else:
        score += 10.0
        reasons.append(f"Age {age} is within eligible range ({min_age}-{max_age} years).")
        
    # 2. Gender Match
    scheme_gender = scheme_data.get('gender', 'All')
    user_gender = citizen_data.get('gender', 'All')
    if scheme_gender != 'All' and user_gender != 'All':
        if scheme_gender.lower() == user_gender.lower():
            score += 15.0
            reasons.push(f"Gender requirement ({scheme_gender}) satisfied.")
        else:
            eligible = False
            reasons.append(f"Exclusive scheme for {scheme_gender} applicants.")
            
    # 3. Income Category Evaluation
    user_income = citizen_data.get('incomeCategory', 'Low')
    scheme_income = scheme_data.get('maxIncomeCategory', 'Low')
    if scheme_income == 'All':
        score += 10.0
        reasons.append("Universal eligibility across income tiers.")
    elif user_income.lower() == 'low':
        score += 20.0
        reasons.append("High priority score for Economically Weaker Section (EWS) / Low Income.")
    elif user_income.lower() == 'medium' and scheme_income.lower() != 'low':
        score += 10.0
        
    # Final Score Normalization
    final_score = min(98.5, max(30.0, score)) if eligible else min(45.0, score)
    
    return {
        "score": round(final_score, 1),
        "is_eligible": eligible,
        "explanation": reasons
    }
