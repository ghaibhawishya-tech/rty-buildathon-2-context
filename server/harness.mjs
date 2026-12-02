export const TEMPLATES = ['manifesto','launch','story'];
export function guardBrief(brief) {
  if (typeof brief !== 'string' || !brief.trim()) return 'Write a brief first.';
  if (brief.length > 1200) return 'Brief must be 1,200 characters or fewer.';
  if (/\b(?:impersonat(?:e|ing)|deepfake|nonconsensual|doxx|sexualiz(?:e|ing) minors?)\b/i.test(brief)) return 'This request needs human review: impersonation, non-consensual content, and exploitation are not supported.';
  return null;
}
export function validatePlan(plan) {
  const errors=[];
  if (!plan || typeof plan !== 'object' || !Array.isArray(plan.scenes) || plan.scenes.length !== 3) return ['Exactly three scenes are required.'];
  for (const [i,s] of plan.scenes.entries()) {
    if (typeof s.headline !== 'string' || s.headline.trim().length < 2 || s.headline.length > 60) errors.push(`Scene ${i+1}: headline must be 2–60 characters.`);
    if (typeof s.caption !== 'string' || s.caption.trim().length < 2 || s.caption.length > 100) errors.push(`Scene ${i+1}: caption must be 2–100 characters.`);
  }
  return errors;
}
export function demoPlan(brief, template) {
  const words=brief.trim().split(/\s+/).slice(0,7).join(' ');
  const endings={manifesto:['MAKE IT MATTER','A little idea can move a lot.','THE WORLD IS WAITING'],launch:['MEET WHAT’S NEXT','A new idea, brought into motion.','THE NEXT MOVE IS YOURS'],story:['EVERYTHING STARTS SOMEWHERE','A small beginning. A bigger possibility.','THIS IS JUST THE BEGINNING']};
  const v=endings[template] || endings.manifesto;
  return {scenes:[{headline:words.toUpperCase().slice(0,60),caption:'A creative brief, made visible.'},{headline:v[0],caption:v[1]},{headline:v[2],caption:'Made with FRAME / SHIFT'}]};
}
export async function makePlan({brief,template='manifesto',modelCall}) {
  const error=guardBrief(brief); if(error) throw new Error(error);
  if(!TEMPLATES.includes(template)) throw new Error('Unknown template.');
  if(!modelCall) { const plan=demoPlan(brief,template); const issues=validatePlan(plan); if(issues.length) throw new Error(issues.join(' ')); return {plan,mode:'demo',trace:['Brief checked','Offline template selected','Three scenes assembled','Structure validated'],attempts:0}; }
  let errors=[];
  for(let attempt=1;attempt<=2;attempt++) {
    let plan;
    try { plan=await modelCall({brief,template,errors}); } catch(e) { errors=['Model response could not be parsed or retrieved.']; continue; }
    errors=validatePlan(plan);
    if(!errors.length) return {plan,mode:'model',attempts:attempt,trace:['Brief checked','Model composed a three-scene treatment',attempt===1?'Structure passed':'Revised after validation feedback','Ready for human review']};
  }
  throw new Error('The model could not produce a valid plan after two attempts. Try a clearer brief.');
}
