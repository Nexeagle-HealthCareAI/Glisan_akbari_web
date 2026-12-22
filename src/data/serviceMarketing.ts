// Patient decisions and practical next steps. Keep existing SEO targets and
// medically detailed priority-page copy in config/priorityUrology unchanged.
type ServiceMarketing = {
  heading: string;
  concern: string;
  consultation: string;
  related: string[];
  note?: string;
};

export const SERVICE_MARKETING: Record<string, ServiceMarketing> = {
  'srv-1': {
    heading: 'Worried about a stone or your scan report?',
    concern: 'Pain, repeat episodes or an unexpected scan result can leave you unsure what to do next. Bring your reports so you can discuss the stone and the options that fit your situation.',
    consultation: 'Ask whether monitoring, medicines or a procedure may be appropriate, what each option involves and what follow-up you will need.',
    related: ['srv-3', 'srv-5', 'srv-6'],
  },
  'srv-2': {
    heading: 'Is your urine flow affecting everyday life?',
    concern: 'A weak stream, repeated night-time visits or difficulty emptying your bladder deserves a conversation. You do not need to decide on surgery before seeing a urologist.',
    consultation: 'Explain how your symptoms affect sleep and daily life. Ask about assessment, medicine options and when a procedure might be considered.',
    related: ['srv-6', 'srv-3', 'srv-10'],
  },
  'srv-3': {
    heading: 'Burning, repeated infections or blood in urine?',
    concern: 'These concerns can be uncomfortable to discuss. Tell your doctor when they began, whether they have happened before and which medicines you have already taken.',
    consultation: 'Bring previous urine tests and prescriptions. Ask what needs checking, whether further tests are appropriate and how your follow-up will work.',
    related: ['srv-1', 'srv-6', 'srv-12'],
  },
  'srv-4': {
    heading: 'Trying for a pregnancy and unsure what comes next?',
    concern: 'Fertility concerns can put pressure on both partners. A consultation gives you a place to explain your history, review existing reports and ask questions without blame.',
    consultation: 'Bring any semen analysis or earlier fertility reports. Ask which findings matter, whether more assessment is needed and what realistic next steps look like.',
    related: ['srv-7', 'srv-13', 'srv-3'],
  },
  'srv-5': {
    heading: 'Been advised to consider keyhole surgery?',
    concern: 'Before agreeing to a procedure, understand why it is being suggested and whether other options fit your diagnosis. Bring your scans and the recommendation you have received.',
    consultation: 'Ask about the surgical approach, alternatives, possible risks, expected recovery and where the proposed procedure can be arranged. Confirm robotic equipment availability with the team.',
    related: ['srv-1', 'srv-11', 'srv-13'],
    note: 'The size of an incision does not determine your whole recovery. Ask about individual risks, hospital stay and follow-up before deciding.',
  },
  'srv-6': {
    heading: 'Planning your day around the nearest toilet?',
    concern: 'Leakage and sudden urgency can affect work, sleep and confidence. You can start by describing what happens, how often and what you have already tried.',
    consultation: 'Ask about the possible causes, a bladder diary and the options appropriate for you. Discuss how progress will be reviewed rather than expecting one solution to suit everyone.',
    related: ['srv-2', 'srv-3', 'srv-13'],
    note: 'You do not need to feel embarrassed about asking for help. Improvement and treatment choices vary with the cause and your individual needs.',
  },
  'srv-7': {
    heading: 'Finding it difficult to talk about erection concerns?',
    concern: 'You do not need to arrive with a diagnosis or choose a treatment yourself. Begin with what has changed, how long it has been happening and the questions on your mind.',
    consultation: 'Ask about possible contributing factors, assessment and suitable options. Bring a list of medicines and discuss your expectations and any concerns about treatment.',
    related: ['srv-4', 'srv-2', 'srv-3'],
  },
  'srv-8': {
    heading: 'Need clarity before or after a kidney transplant?',
    concern: 'Transplant care can involve several teams and many reports. Bring your transplant records, medicine list and the advice from your treating nephrologist.',
    consultation: 'Ask which urological issues need review and how care can be coordinated with your transplant team. Confirm the location and availability of any proposed transplant service.',
    related: ['srv-9', 'srv-3', 'srv-5'],
    note: 'Keep following your transplant team’s instructions. A website enquiry or routine consultation does not replace your established transplant follow-up.',
  },
  'srv-9': {
    heading: 'Has your kidney team advised dialysis access planning?',
    concern: 'Knowing when and where to arrange access can be confusing. Bring your nephrologist’s recommendation and details of any existing dialysis access.',
    consultation: 'Ask about suitability, timing, recovery, access checks and follow-up with your dialysis team. Confirm the procedure location and fees before travelling.',
    related: ['srv-8', 'srv-5', 'srv-3'],
    note: 'Ask how the access will be checked and which changes need urgent review. Continue your dialysis team’s instructions while a new access is being planned.',
  },
  'srv-10': {
    heading: 'Concerned about a PSA result or a treatment recommendation?',
    concern: 'A test result can raise difficult questions. Bring the actual reports so you can discuss what they mean and which decisions, if any, need to be made next.',
    consultation: 'Ask about your individual risk, further assessment, alternatives and the possible effects of treatment on daily life. You can also discuss a second opinion.',
    related: ['srv-2', 'srv-11', 'srv-12'],
    note: 'Screening is an individual decision. Ask about its possible benefits and limitations, and how any proposed treatment could affect urinary and sexual function.',
  },
  'srv-11': {
    heading: 'Has a scan shown a kidney mass?',
    concern: 'It is understandable to want clear answers before deciding on treatment. Bring the scan images as well as the written report and any earlier kidney tests.',
    consultation: 'Ask what the findings mean, whether more assessment is needed and which options could suit you. Discuss kidney function, recovery and follow-up before choosing a plan.',
    related: ['srv-5', 'srv-10', 'srv-12'],
    note: 'Ask how each option may affect kidney function and what follow-up is needed. Outcomes depend on the diagnosis and individual circumstances.',
  },
  'srv-12': {
    heading: 'Worried about a bladder finding or a testicular change?',
    concern: 'Uncertainty can make it hard to know where to begin. Tell the doctor what you have noticed and bring any urine tests, scans or biopsy reports you already have.',
    consultation: 'Ask which assessment is appropriate and, if a diagnosis is confirmed, how treatment and follow-up will be coordinated. Do not wait for an online booking if symptoms are severe or sudden.',
    related: ['srv-3', 'srv-10', 'srv-11'],
    note: 'Seek prompt medical assessment for visible blood in urine or a new testicular lump. Sudden severe testicular pain needs urgent medical attention.',
  },
  'srv-13': {
    heading: 'Have questions about your child’s urinary health?',
    concern: 'Parents often need help understanding a scan finding or a suggested operation. Bring earlier reports and explain your child’s symptoms, previous care and your main worries.',
    consultation: 'Ask whether observation or further assessment is appropriate, when to review and what any proposed treatment involves. Confirm age suitability and paediatric facilities with the team.',
    related: ['srv-1', 'srv-3', 'srv-5'],
    note: 'Ask what can be monitored, what may need treatment and when to seek help sooner. Decisions should be based on an individual assessment of your child.',
  },
};
