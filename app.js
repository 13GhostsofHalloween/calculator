import React, { useState } from 'react';

const InsuranceCalculator = () => {
  const [salary, setSalary] = useState('');
  
  // 2026년 기준 요율 설정 (예시 수치, 매년 변동 가능성 확인 필요)
  const RATES = {
    nationalPension: 0.045, // 국민연금 (근로자 4.5%)
    healthInsurance: 0.03545, // 건강보험 (근로자 3.545%)
    longTermCare: 0.1295, // 장기요양보험 (건강보험료의 12.95%)
    employmentInsurance: 0.009, // 고용보험 (근로자 0.9%)
  };

  const calculate = () => {
    const s = Number(salary);
    if (!s) return null;

    const np = Math.floor(s * RATES.nationalPension / 10) * 10;
    const hi = Math.floor(s * RATES.healthInsurance / 10) * 10;
    const lt = Math.floor((hi * RATES.longTermCare) / 10) * 10;
    const ei = Math.floor(s * RATES.employmentInsurance / 10) * 10;
    const total = np + hi + lt + ei;

    return { np, hi, lt, ei, total, netPay: s - total };
  };

  const result = calculate();

  return (
    <div style={{ padding: '20px', maxWidth: '500px', margin: 'auto', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h2>4대보험 계산기 (2026)</h2>
      <div style={{ marginBottom: '20px' }}>
        <label>월 급여 입력: </label>
        <input 
          type="number" 
          value={salary} 
          onChange={(e) => setSalary(e.target.value)} 
          placeholder="예: 3000000"
          style={{ padding: '8px', width: '100%' }}
        />
      </div>

      {result && (
        <div style={{ background: '#f9f9f9', padding: '15px', borderRadius: '5px' }}>
          <p>국민연금: {result.np.toLocaleString()}원</p>
          <p>건강보험: {result.hi.toLocaleString()}원</p>
          <p>장기요양: {result.lt.toLocaleString()}원</p>
          <p>고용보험: {result.ei.toLocaleString()}원</p>
          <hr />
          <h3 style={{ color: '#d32f2f' }}>공제 합계: {result.total.toLocaleString()}원</h3>
          <h3 style={{ color: '#1976d2' }}>예상 실수령액: {result.netPay.toLocaleString()}원</h3>
        </div>
      )}
    </div>
  );
};

export default InsuranceCalculator;