import React, { useState } from 'react';
import mealPlans from './mealPlans';

function App() {
  const [gender, setGender] = useState('male');
  const [age, setAge] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [activityLevel, setActivityLevel] = useState('sedentary');
  const [tdee, setTdee] = useState(null);
  const [mealPlan, setMealPlan] = useState('');

  const findClosestMealPlan = (calculatedTdee) => {
    const availableCalories = Object.keys(mealPlans).map(Number);
    const closestCalorie = availableCalories.reduce((prev, curr) => {
      return (Math.abs(curr - calculatedTdee) < Math.abs(prev - calculatedTdee) ? curr : prev);
    });
    return mealPlans[closestCalorie];
  };

  const calculateTDEE = () => {
    const ageNum = Number(age);
    const heightNum = Number(height);
    const weightNum = Number(weight);

    if (ageNum > 0 && heightNum > 0 && weightNum > 0) {
      let bmr;
      if (gender === 'male') {
        bmr = 10 * weightNum + 6.25 * heightNum - 5 * ageNum + 5;
      } else {
        bmr = 10 * weightNum + 6.25 * heightNum - 5 * ageNum - 161;
      }

      let tdeeValue;
      switch (activityLevel) {
        case 'sedentary':
          tdeeValue = bmr * 1.2;
          break;
        case 'lightlyActive':
          tdeeValue = bmr * 1.375;
          break;
        case 'moderatelyActive':
          tdeeValue = bmr * 1.55;
          break;
        case 'veryActive':
          tdeeValue = bmr * 1.725;
          break;
        case 'extraActive':
          tdeeValue = bmr * 1.9;
          break;
        default:
          tdeeValue = bmr * 1.2;
      }

      setTdee(tdeeValue.toFixed(2));
      const meal = findClosestMealPlan(tdeeValue);
      setMealPlan(meal);
    }
  };

  return (
    <div className="App">
      <h1>あなたの1日の総消費カロリー</h1>
      <div>
        <label>性別:</label>
        <select value={gender} onChange={(e) => setGender(e.target.value)}>
          <option value="male">男性</option>
          <option value="female">女性</option>
        </select>
      </div>
      <div>
        <label>年齢:</label>
        <input type="number" value={age} onChange={(e) => setAge(e.target.value)} />
      </div>
      <div>
        <label>身長 (cm):</label>
        <input type="number" value={height} onChange={(e) => setHeight(e.target.value)} />
      </div>
      <div>
        <label>体重 (kg):</label>
        <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} />
      </div>
      <div>
        <label>運動レベル:</label>
        <select value={activityLevel} onChange={(e) => setActivityLevel(e.target.value)}>
          <option value="sedentary">ほぼ運動しない（デスクワーク）</option>
          <option value="lightlyActive">軽い運動（週1〜3日）</option>
          <option value="moderatelyActive">中程度の運動（週3〜5日）</option>
          <option value="veryActive">活発な運動（週6〜7日）</option>
          <option value="extraActive">非常に活発な運動（1日に2回のトレーニング、肉体労働など）</option>
        </select>
      </div>
      <button onClick={calculateTDEE}>TDEEを計算</button>
      {tdee && (
        <div>
          <h2>あなたのTDEEは: {tdee} カロリー/日</h2>
          {mealPlan && (
            <div>
              <h3>献立例:</h3>
              <pre>{mealPlan}</pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
