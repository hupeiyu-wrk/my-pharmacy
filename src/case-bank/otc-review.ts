import raw from './otc-review-data.json';

export type Verdict = 'preferred' | 'alternative' | 'notfit' | 'unsafe' | 'review';
export interface ReviewProduct {
  id: string; code: string; manifest: string; brand: string; genericName: string; strength: string;
  dosageFormId: string; classification: string; verdict: Verdict; reason: string;
}
export interface ReviewCase {
  id: string; code: string; theme: string; title: string; prompt: string;
  assessment: string; safety: string; counsel: string; sources: string[][]; products: ReviewProduct[];
}
export const reviewCases = raw as ReviewCase[];
export const verdictLabels: Record<Verdict, string> = {
  preferred: '優先選項', alternative: '條件式選項', notfit: '本題不適合', unsafe: '安全性警訊', review: '待核對／不計分',
};
export interface ReviewChecklist { assessment: boolean; safety: boolean; counsel: boolean }
/** Preview rubric only; does not write to student scores or publication indexes. */
export function previewReviewScore(item: ReviewProduct | undefined, checks: ReviewChecklist) {
  if (!item || item.verdict === 'review') return null;
  const selection = item.verdict === 'preferred' ? 50 : item.verdict === 'alternative' ? 25 : 0;
  const assessment = checks.assessment ? 20 : 0;
  const safety = checks.safety && item.verdict !== 'unsafe' ? 20 : 0;
  const counsel = checks.counsel ? 10 : 0;
  const rawTotal = selection + assessment + safety + counsel;
  return { selection, assessment, safety, counsel, total: item.verdict === 'unsafe' ? Math.min(40, rawTotal) : rawTotal };
}
