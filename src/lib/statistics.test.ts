import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { BUILTIN_DATASETS } from './datasets';
import { convertRowsToIdr, detectDatasetCurrency, getRateToIdr } from './currency';
import { formatBudgetK, formatCurrencyFull, formatSalaryK } from './format';
import {
  extractCleanedRecords,
  leveneTest,
  parseNumericValue,
  predictCandidateOffer,
  runFullAnalysis,
  runPolicySimulation,
  shapiroWilkTest,
  stratifiedSubsample,
} from './statistics';

const EMPTY_FILTERS = { departments: [], groups: [] };

test('Glassdoor built-in dataset has 1,000 rows and expected statistical diagnosis', () => {
  const ds = BUILTIN_DATASETS.glassdoor;
  assert.equal(ds.rows.length, 1000);

  const analysis = runFullAnalysis(ds.rows, ds.defaultMapping, EMPTY_FILTERS);
  assert.equal(analysis.kpi.validRows, 1000);
  assert.equal(analysis.kpi.droppedRows, 0);

  // Mean should be around $70k–$76k and above median (right-skewed)
  assert.ok(analysis.kpi.meanSalary > 66000 && analysis.kpi.meanSalary < 80000);
  assert.ok(analysis.kpi.meanSalary > analysis.kpi.medianSalary);

  // Raw Shapiro-Wilk fails normality (p < 0.05) while Log-transform restores normality (p >= 0.05)
  assert.equal(analysis.normalityRaw.isNormal, false, `Expected raw p < 0.05, got ${analysis.normalityRaw.pValue}`);
  assert.equal(analysis.normalityLog.isNormal, true, `Expected log p >= 0.05, got ${analysis.normalityLog.pValue}`);

  // Raw Levene's Test detects heterogeneous gender variance (p < 0.05)
  assert.equal(
    analysis.homogeneity.isHomogeneous,
    false,
    `Expected Levene p < 0.05, got F=${analysis.homogeneity.fStatistic}, p=${analysis.homogeneity.pValue}`
  );

  // Linearity has clear positive slope and strong R^2
  assert.ok(analysis.linearity.slope > 0);
  assert.ok(analysis.linearity.rSquaredLinear > 0.35);
});

test('Employee Salary built-in dataset has 375 rows and runs full analysis cleanly', () => {
  const ds = BUILTIN_DATASETS.employee_salary;
  assert.equal(ds.rows.length, 375);
  const analysis = runFullAnalysis(ds.rows, ds.defaultMapping, EMPTY_FILTERS);
  assert.equal(analysis.kpi.validRows, 375);
  assert.equal(analysis.departments.length, 3);
  assert.ok(analysis.linearity.rSquaredQuadratic >= analysis.linearity.rSquaredLinear);
});

test('Policy simulator preserves original data immutably and transitions failing tests to passing', () => {
  const ds = BUILTIN_DATASETS.glassdoor;
  const origFirstSalary = ds.rows[0].BasePay;

  // Baseline (0%, 0%) matches raw failing state
  const baseSim = runPolicySimulation(ds.rows, ds.defaultMapping, EMPTY_FILTERS, 0, 0);
  assert.equal(baseSim.normalityPassed, false);
  assert.equal(baseSim.homogeneityPassed, false);
  assert.equal(baseSim.additionalBudget, 0);

  // Strong equity policy (20% subsidy, 9% loyalty) passes both statistical assumptions & narrows gap
  const strongSim = runPolicySimulation(ds.rows, ds.defaultMapping, EMPTY_FILTERS, 20, 9);
  assert.equal(strongSim.normalityPassed, true, `Expected simulated Shapiro p >= 0.05, got ${strongSim.after.shapiroP}`);
  assert.equal(strongSim.homogeneityPassed, true, `Expected simulated Levene p >= 0.05, got ${strongSim.after.leveneP}`);
  assert.equal(strongSim.gapPassed, true, `Expected simulated gap <= 5%, got ${strongSim.after.gapPct}`);
  assert.ok(strongSim.after.gapPct < strongSim.before.gapPct, 'Expected group gap to decrease');
  assert.ok(strongSim.before.rSquaredLinear > 0);
  assert.ok(strongSim.after.rSquaredLinear > 0);
  assert.equal(typeof strongSim.linearityPassed, 'boolean');
  assert.ok(strongSim.additionalBudget > 0);
  assert.equal(strongSim.simulatedSalaries?.length, ds.rows.length);
  const sumPositiveDeltas = (strongSim.simulatedSalaries ?? []).reduce((acc, simVal, idx) => {
    const orig = Number(ds.rows[idx].BasePay);
    return acc + (simVal > orig ? simVal - orig : 0);
  }, 0);
  assert.equal(sumPositiveDeltas, strongSim.additionalBudget);

  // Employee Salary dataset also passes all 3 thresholds on Seimbang (14%, 9%) and Progresif (22%, 12%)
  const empDs = BUILTIN_DATASETS.employee_salary;
  const empBalanced = runPolicySimulation(empDs.rows, empDs.defaultMapping, EMPTY_FILTERS, 14, 9);
  const empProgressive = runPolicySimulation(empDs.rows, empDs.defaultMapping, EMPTY_FILTERS, 22, 12);
  assert.equal(empBalanced.normalityPassed, true, `Expected emp Shapiro p >= 0.05, got ${empBalanced.after.shapiroP}`);
  assert.equal(empBalanced.homogeneityPassed, true, `Expected emp Levene p >= 0.05, got ${empBalanced.after.leveneP}`);
  assert.equal(empBalanced.gapPassed, true, `Expected emp gap <= 5%, got ${empBalanced.after.gapPct}`);
  assert.equal(empProgressive.gapPassed, true, `Expected progressive emp gap <= 5%, got ${empProgressive.after.gapPct}`);

  // Original data never mutated (PRD Section 6.3)
  assert.equal(ds.rows[0].BasePay, origFirstSalary);
});

test('Candidate offer calculator scales monotonically with experience years', () => {
  const ds = BUILTIN_DATASETS.glassdoor;
  const analysis = runFullAnalysis(ds.rows, ds.defaultMapping, EMPTY_FILTERS);
  const junior = predictCandidateOffer(analysis.linearity, 2);
  const mid = predictCandidateOffer(analysis.linearity, 5);
  const senior = predictCandidateOffer(analysis.linearity, 10);

  assert.ok(junior.lowerBound < junior.predictedSalary && junior.predictedSalary < junior.upperBound);
  assert.ok(junior.predictedSalary < mid.predictedSalary);
  assert.ok(mid.predictedSalary < senior.predictedSalary);

  const balancedSim = runPolicySimulation(ds.rows, ds.defaultMapping, EMPTY_FILTERS, 12, 8);
  assert.ok(balancedSim.afterLinearity, 'Expected simulation to expose afterLinearity');
  const simMid = predictCandidateOffer(balancedSim.afterLinearity!, 5);
  assert.ok(simMid.lowerBound < simMid.predictedSalary && simMid.predictedSalary < simMid.upperBound);
  assert.notEqual(Math.round(simMid.predictedSalary), Math.round(mid.predictedSalary));
});

test('Missing value cleaner drops NaN/null rows and reports dropped count (PRD Section 6.2)', () => {
  const sample = [
    { BasePay: 50000, Gender: 'Pria', Dept: 'IT', YearsExperience: 2 },
    { BasePay: null, Gender: 'Wanita', Dept: 'IT', YearsExperience: 3 },
    { BasePay: 'invalid', Gender: 'Pria', Dept: 'HR', YearsExperience: 4 },
    { BasePay: 62000, Gender: '', Dept: 'HR', YearsExperience: 5 },
    { BasePay: 71000, Gender: 'Wanita', Dept: 'Sales', YearsExperience: 6 },
  ];
  const { records, totalFilteredRaw, droppedRows } = extractCleanedRecords(
    sample,
    { salaryCol: 'BasePay', groupCol: 'Gender', experienceCol: 'YearsExperience', departmentCol: 'Dept' },
    EMPTY_FILTERS
  );
  assert.equal(totalFilteredRaw, 5);
  assert.equal(records.length, 2);
  assert.equal(droppedRows, 3);
});

test('Stratified subsampling caps sample size at 5,000 rows (PRD Section 6.1)', () => {
  const items = Array.from({ length: 6500 }, (_, i) => ({
    val: i,
    grp: i % 2 === 0 ? 'Pria' : 'Wanita',
  }));
  const sampled = stratifiedSubsample(items, (x) => x.grp, 5000);
  assert.equal(sampled.length, 5000);
});

test('Python stats_engine.py CLI agrees with TypeScript Shapiro-Wilk and Levene tests', () => {
  const ds = BUILTIN_DATASETS.glassdoor;
  const salaries = ds.rows.map((r) => Number(r.BasePay));
  const groups = ds.rows.map((r) => String(r.Gender));

  const tsShapiro = shapiroWilkTest(salaries);
  const pria = ds.rows.filter((r) => r.Gender === 'Pria').map((r) => Number(r.BasePay));
  const wanita = ds.rows.filter((r) => r.Gender === 'Wanita').map((r) => Number(r.BasePay));
  const tsLevene = leveneTest([pria, wanita]);

  const pythonCmd = process.platform === 'win32' ? 'python' : 'python3';
  const pyOut = execFileSync(pythonCmd, ['api/stats_engine.py'], {
    input: JSON.stringify({ action: 'analyze', salaries, groups }),
    encoding: 'utf-8',
  });
  const py = JSON.parse(pyOut);

  assert.ok(Math.abs(py.shapiroRaw.wStatistic - tsShapiro.w) < 1e-4);
  assert.ok(Math.abs(py.shapiroRaw.pValue - tsShapiro.pValue) < 1e-4);
  assert.ok(Math.abs(py.levene.fStatistic - tsLevene.fStatistic) < 1e-4);
  assert.ok(Math.abs(py.levene.pValue - tsLevene.pValue) < 1e-4);
});

test('Multi-currency parser, auto-detection, and formatter handle IDR, EUR, GBP, MYR, and USD', () => {
  assert.equal(parseNumericValue('Rp 8.500.000'), 8500000);
  assert.equal(parseNumericValue('Rp 12.500.000,50'), 12500000.5);
  assert.equal(parseNumericValue('IDR 15.000.000'), 15000000);
  assert.equal(parseNumericValue('€55,000.25'), 55000.25);
  assert.equal(parseNumericValue('£48,200'), 48200);
  assert.equal(parseNumericValue('RM 8,500'), 8500);
  assert.equal(parseNumericValue('4,5'), 4.5);

  const idrRows = [
    { Gaji: 'Rp 8.500.000', Gender: 'Pria' },
    { Gaji: 'Rp 12.000.000', Gender: 'Wanita' },
  ];
  assert.equal(detectDatasetCurrency(idrRows, 'Gaji'), 'IDR');

  const idrPlainRows = [
    { Gaji_Bulanan: 7500000, Gender: 'Pria' },
    { Gaji_Bulanan: 11200000, Gender: 'Wanita' },
  ];
  assert.equal(detectDatasetCurrency(idrPlainRows, 'Gaji_Bulanan'), 'IDR');

  const eurRows = [{ Salary: '€52,000', Gender: 'Pria' }];
  assert.equal(detectDatasetCurrency(eurRows, 'Salary'), 'EUR');

  assert.equal(formatSalaryK(8_500_000, 1, 'IDR'), 'Rp 8,5 jt');
  assert.equal(formatBudgetK(1_250_000_000, 'IDR'), 'Rp 1,3 M');
  assert.equal(formatCurrencyFull(8_500_000, 'IDR'), 'Rp 8.500.000');
  assert.equal(formatSalaryK(72_500, 1, 'EUR'), '€72.5k');
  assert.equal(formatSalaryK(72_500, 1, 'USD'), '$72.5k');

  // Auto-conversion to IDR preserves immutability & statistical invariance while scaling amounts
  const usdRows = [
    { BasePay: 50000, Bonus: 5000, Gender: 'Pria' },
    { BasePay: '$75,000', Bonus: 7500, Gender: 'Wanita' },
  ];
  const converted = convertRowsToIdr(usdRows, 'BasePay', 'USD');
  assert.equal(converted[0].BasePay, 50000 * getRateToIdr('USD'));
  assert.equal(converted[1].BasePay, 75000 * getRateToIdr('USD'));
  assert.equal(usdRows[0].BasePay, 50000);
  // Live override rate is respected when supplied
  assert.equal(getRateToIdr('USD', { USD: 18407.15 }), 18407.15);
  const liveConverted = convertRowsToIdr(usdRows, 'BasePay', 'USD', { USD: 18407.15 });
  assert.equal(liveConverted[0].BasePay, Math.round(50000 * 18407.15));
  // IDR source rows are never double-converted
  const idrUnchanged = convertRowsToIdr(idrPlainRows, 'Gaji_Bulanan', 'IDR');
  assert.equal(idrUnchanged[0].Gaji_Bulanan, 7500000);
});
