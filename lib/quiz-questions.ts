/**
 * ECS EDGE Daily Quiz — question bank.
 *
 * To add a question, append an object to QUESTIONS below.
 * - `answer` is the index (0-based) of the correct option.
 * - Keep 4 options per question. Option order is shuffled on the page, so write them in any order.
 * - `topic` is shown as a small tag above the question.
 *
 * The daily set is picked automatically from this list (see lib/daily-quiz.ts),
 * so adding questions simply widens the pool.
 */

export type QuizQuestion = {
  id: string;
  topic: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

export const QUESTIONS: QuizQuestion[] = [
  {
    id: "ct-angio",
    topic: "Patient selection",
    question:
      "Which pre-operative investigation best assesses suitability for femoral arterial cannulation and retrograde perfusion before endoscopic cardiac surgery?",
    options: [
      "Coronary angiography alone",
      "CT angiography of the aorta and ilio-femoral vessels",
      "Carotid Doppler",
      "Pulmonary function tests",
    ],
    answer: 1,
    explanation:
      "CT angiography shows aorto-iliac atheroma, tortuosity and vessel size, which determine whether retrograde femoral perfusion is safe or whether an alternative (e.g. axillary or direct aortic) cannulation is needed.",
  },
  {
    id: "retro-perf-contra",
    topic: "Perfusion",
    question: "Which finding is the strongest reason to avoid retrograde femoral arterial perfusion?",
    options: [
      "Body mass index of 27",
      "Severe atheroma of the descending aorta and iliac arteries",
      "Mild mitral annular calcification",
      "Sinus rhythm",
    ],
    answer: 1,
    explanation:
      "Retrograde flow through a diseased aorto-iliac tree can dislodge atheroma and cause stroke or retrograde dissection. Antegrade options (axillary or central aortic cannulation) are preferred in these patients.",
  },
  {
    id: "working-port",
    topic: "Access",
    question:
      "For endoscopic mitral surgery via a right mini-thoracotomy, the working port is most commonly placed in which intercostal space?",
    options: ["2nd", "4th", "6th", "8th"],
    answer: 1,
    explanation:
      "The 4th intercostal space (anterior to mid-axillary line) lines up well with the mitral valve through Sondergaard's groove in most patients. CT can help tailor the level.",
  },
  {
    id: "upe-side",
    topic: "Complications",
    question:
      "Unilateral pulmonary oedema after right mini-thoracotomy cardiac surgery typically affects which lung?",
    options: [
      "The left (non-operated) lung",
      "The right (operated, collapsed) lung",
      "Both lungs equally",
      "Only the lower lobes bilaterally",
    ],
    answer: 1,
    explanation:
      "Re-expansion / unilateral pulmonary oedema involves the right lung that was isolated during bypass. Risk rises with longer CPB time; it can be severe and may need ECMO.",
  },
  {
    id: "dlt",
    topic: "Anaesthesia",
    question: "Which airway device is most commonly used for lung isolation during right-sided ECS?",
    options: [
      "Single-lumen tube without isolation",
      "Left-sided double-lumen tube",
      "Laryngeal mask airway",
      "Right-sided double-lumen tube only",
    ],
    answer: 1,
    explanation:
      "A left-sided double-lumen tube is the usual choice: it is easier to position than a right-sided tube (no right upper lobe orifice to align). A bronchial blocker is an alternative.",
  },
  {
    id: "vavd",
    topic: "Perfusion",
    question:
      "Adequate venous drainage through a long, small-calibre femoral venous cannula is usually achieved with:",
    options: [
      "Gravity drainage alone with a low table",
      "Vacuum-assisted venous drainage (VAVD)",
      "Increasing arterial pump flow",
      "Retrograde cardioplegia",
    ],
    answer: 1,
    explanation:
      "VAVD (or kinetic-assisted drainage with a centrifugal pump) compensates for the high resistance of long peripheral venous cannulas.",
  },
  {
    id: "tee-bicaval",
    topic: "TEE",
    question:
      "Which TEE view is most useful to guide the femoral venous cannula tip across the right atrium into the SVC?",
    options: [
      "Transgastric short-axis view",
      "Mid-oesophageal bicaval view",
      "Deep transgastric long-axis view",
      "Upper oesophageal aortic arch view",
    ],
    answer: 1,
    explanation:
      "The bicaval view shows the IVC, right atrium and SVC together, so the guidewire and cannula can be followed into the SVC.",
  },
  {
    id: "endoballoon",
    topic: "Aortic occlusion",
    question:
      "When using an endo-aortic balloon, a sudden drop in right radial artery pressure (compared with the left) suggests:",
    options: [
      "Proximal migration toward the aortic valve",
      "Distal migration of the balloon occluding the innominate artery",
      "Balloon rupture into the left ventricle",
      "Normal balloon position",
    ],
    answer: 1,
    explanation:
      "Bilateral radial pressure monitoring (plus TEE and cerebral oximetry) detects distal balloon migration, which can obstruct the brachiocephalic trunk and cause cerebral malperfusion.",
  },
  {
    id: "chitwood",
    topic: "Aortic occlusion",
    question: "The transthoracic aortic cross-clamp commonly used in ECS is known as the:",
    options: ["Satinsky clamp", "Chitwood clamp", "Cooley clamp", "Fogarty clamp"],
    answer: 1,
    explanation:
      "The Chitwood transthoracic clamp is passed through a separate stab incision (usually the 2nd–3rd ICS, mid-axillary line) to cross-clamp the ascending aorta.",
  },
  {
    id: "phrenic",
    topic: "Anatomy",
    question: "During a right mini-thoracotomy, the pericardium is usually opened:",
    options: [
      "Directly over the phrenic nerve",
      "About 2–3 cm anterior and parallel to the phrenic nerve",
      "Posterior to the phrenic nerve, behind the pulmonary veins",
      "Transversely at the diaphragm",
    ],
    answer: 1,
    explanation:
      "Opening 2–3 cm anterior to the phrenic nerve protects it, and pericardial stay sutures brought out through the chest wall improve exposure.",
  },
  {
    id: "co2",
    topic: "De-airing",
    question: "Why is CO₂ insufflated into the operative field during ECS?",
    options: [
      "To improve haemostasis",
      "To reduce the risk of air embolism",
      "To cool the myocardium",
      "To raise arterial PaCO₂ for cerebral vasodilation",
    ],
    answer: 1,
    explanation:
      "CO₂ displaces air from the chest and is far more soluble in blood than nitrogen, so any bubbles that enter the circulation are absorbed quickly. De-airing is still confirmed with TEE.",
  },
  {
    id: "neochordae",
    topic: "Mitral repair",
    question:
      "The 'respect rather than resect' approach to posterior leaflet prolapse mainly relies on:",
    options: [
      "Quadrangular resection",
      "Artificial chordae (ePTFE neochordae)",
      "Edge-to-edge (Alfieri) repair",
      "Chordal transfer from the anterior leaflet",
    ],
    answer: 1,
    explanation:
      "ePTFE neochordae correct prolapse while preserving leaflet tissue and a large coaptation surface, and suit the endoscopic approach well.",
  },
  {
    id: "sam-risk",
    topic: "Mitral repair",
    question: "Which is a recognised risk factor for systolic anterior motion (SAM) after mitral repair?",
    options: [
      "Coaptation–septal (C-sept) distance under 2.5 cm",
      "Short posterior leaflet height",
      "Large left ventricle with a wide outflow tract",
      "Oversized annuloplasty ring",
    ],
    answer: 0,
    explanation:
      "A short C-sept distance, tall posterior leaflet, bulging septum, small LV and an undersized ring all raise SAM risk. Measure them on pre-bypass TEE.",
  },
  {
    id: "carpentier-2",
    topic: "Mitral valve",
    question: "In Carpentier's functional classification, Type II mitral regurgitation is due to:",
    options: [
      "Normal leaflet motion with annular dilatation",
      "Excessive leaflet motion (prolapse or flail)",
      "Restricted leaflet motion in diastole",
      "Restricted leaflet motion in systole",
    ],
    answer: 1,
    explanation:
      "Type I = normal motion (annular dilatation, perforation); Type II = excess motion (prolapse/flail); Type IIIa = restricted in diastole (rheumatic); Type IIIb = restricted in systole (ischaemic/functional).",
  },
  {
    id: "carpentier-3b",
    topic: "Mitral valve",
    question: "Ischaemic functional mitral regurgitation is classically which Carpentier type?",
    options: ["Type I", "Type II", "Type IIIa", "Type IIIb"],
    answer: 3,
    explanation:
      "Type IIIb: leaflet motion is restricted in systole by papillary muscle displacement and leaflet tethering from LV remodelling.",
  },
  {
    id: "p2",
    topic: "Mitral valve",
    question: "In degenerative mitral regurgitation, which segment prolapses most often?",
    options: ["A1", "A3", "P2", "P1"],
    answer: 2,
    explanation:
      "Isolated P2 prolapse (often with chordal rupture) is the most common lesion in fibroelastic deficiency, and has the highest repair rates.",
  },
  {
    id: "ring-size",
    topic: "Mitral repair",
    question: "In degenerative mitral repair, the annuloplasty ring is typically sized to the:",
    options: [
      "Posterior leaflet height",
      "Anterior leaflet surface area / intertrigonal distance",
      "Left atrial diameter",
      "LV end-diastolic diameter",
    ],
    answer: 1,
    explanation:
      "Sizing to the anterior leaflet area and intertrigonal distance gives a ring that supports coaptation without causing stenosis or SAM.",
  },
  {
    id: "sondergaard",
    topic: "Access",
    question: "In endoscopic mitral surgery, the left atrium is usually opened through:",
    options: [
      "The right atrial appendage",
      "Sondergaard's (Waterston's) interatrial groove",
      "The left atrial appendage",
      "The roof of the left atrium between aorta and SVC",
    ],
    answer: 1,
    explanation:
      "Developing the interatrial groove and opening the left atrium just anterior to the right pulmonary veins gives direct access to the mitral valve from the right chest.",
  },
  {
    id: "tecab-lad",
    topic: "TECAB",
    question: "The most common graft in totally endoscopic coronary artery bypass (TECAB) is:",
    options: [
      "Radial artery to the right coronary artery",
      "Left internal mammary artery (LIMA) to the LAD",
      "Saphenous vein to the obtuse marginal",
      "Gastroepiploic artery to the PDA",
    ],
    answer: 1,
    explanation:
      "LIMA–LAD is the cornerstone of TECAB and of hybrid revascularisation, where PCI treats the other territories.",
  },
  {
    id: "lima-lung",
    topic: "TECAB",
    question: "For endoscopic LIMA harvest, which lung is isolated (deflated)?",
    options: ["Right lung", "Left lung", "Neither — both are ventilated", "Both lungs intermittently"],
    answer: 1,
    explanation:
      "Ports go in the left chest; left lung isolation plus CO₂ insufflation creates working space along the left internal thoracic artery.",
  },
  {
    id: "rat-avr",
    topic: "Aortic valve",
    question:
      "A right anterior mini-thoracotomy for aortic valve replacement is usually performed through which intercostal space?",
    options: ["2nd", "5th", "6th", "7th"],
    answer: 0,
    explanation:
      "The 2nd (sometimes 3rd) intercostal space gives the best access to the ascending aorta and aortic root. CT helps check that the aorta lies to the right of the sternum.",
  },
  {
    id: "sutureless",
    topic: "Aortic valve",
    question: "The main advantage of sutureless / rapid-deployment valves in minimally invasive AVR is:",
    options: [
      "No need for cardiopulmonary bypass",
      "Shorter cross-clamp and bypass times",
      "Lower rates of pacemaker implantation",
      "No need to excise the native valve",
    ],
    answer: 1,
    explanation:
      "Fewer annular sutures and knots shortens ischaemic and bypass time, which helps through small incisions. Pacemaker rates can actually be higher with some designs.",
  },
  {
    id: "htk",
    topic: "Myocardial protection",
    question:
      "Which cardioplegia is a single-dose crystalloid solution often chosen in ECS because it protects for about 2–3 hours?",
    options: ["Warm blood cardioplegia", "Custodiol (HTK)", "Plain cold saline", "Potassium-only bolus"],
    answer: 1,
    explanation:
      "HTK (Custodiol) and del Nido allow long intervals without re-dosing, which avoids interrupting the operation through a small access.",
  },
  {
    id: "ar-concern",
    topic: "Patient selection",
    question: "Why is significant aortic regurgitation a concern in ECS mitral surgery?",
    options: [
      "It prevents femoral cannulation",
      "It causes LV distension and makes antegrade root cardioplegia ineffective",
      "It increases the risk of phrenic nerve injury",
      "It makes TEE impossible",
    ],
    answer: 1,
    explanation:
      "With AR, root cardioplegia leaks into the LV instead of the coronaries, and the LV can distend on bypass. Venting and selective ostial or retrograde delivery may be needed, or a different approach.",
  },
  {
    id: "ij-cannula",
    topic: "Perfusion",
    question:
      "For procedures that open the right atrium (e.g. ASD closure, tricuspid repair), why is a second venous cannula added via the internal jugular vein?",
    options: [
      "To give cardioplegia",
      "To allow bicaval drainage so the cavae can be snared",
      "To measure central venous pressure",
      "To vent the left ventricle",
    ],
    answer: 1,
    explanation:
      "With separate SVC and IVC drainage the cavae can be snared, so air is not entrained and the field stays dry when the right atrium is open.",
  },
  {
    id: "limb-ischaemia",
    topic: "Complications",
    question:
      "Leg ischaemia during long femoral arterial cannulation is best monitored and prevented with:",
    options: [
      "Leg elevation",
      "Near-infrared spectroscopy (NIRS) of the leg and a distal perfusion cannula if needed",
      "Systemic heparin top-up",
      "Changing to pulsatile flow",
    ],
    answer: 1,
    explanation:
      "Leg NIRS can show falling saturation early. A distal perfusion cannula, a side-graft, or a smaller cannula protects the limb.",
  },
  {
    id: "sapb",
    topic: "Anaesthesia",
    question: "Which regional block is commonly used for analgesia after a right mini-thoracotomy?",
    options: [
      "Interscalene block",
      "Serratus anterior plane block",
      "Femoral nerve block",
      "Transversus abdominis plane block",
    ],
    answer: 1,
    explanation:
      "Serratus anterior plane, erector spinae plane and paravertebral blocks all cover the lateral chest wall and support early extubation and ERAS.",
  },
  {
    id: "dissection-tee",
    topic: "Complications",
    question:
      "Retrograde aortic dissection after starting femoral arterial perfusion is best detected early by:",
    options: [
      "Chest X-ray",
      "TEE showing an intimal flap in the descending aorta",
      "A rise in central venous pressure",
      "ECG ST changes",
    ],
    answer: 1,
    explanation:
      "Look at the descending aorta on TEE when bypass starts. Sudden high line pressure or a falling cerebral oximetry reading are further warning signs.",
  },
  {
    id: "eras",
    topic: "ERAS",
    question: "Which is a core goal of ERAS after endoscopic cardiac surgery?",
    options: [
      "Routine 24 hours of mechanical ventilation",
      "Early extubation and early mobilisation",
      "Bed rest for 48 hours",
      "Routine opioid infusions for 3 days",
    ],
    answer: 1,
    explanation:
      "Extubation in theatre or soon after, opioid-sparing multimodal analgesia, and early mobilisation are central to ERAS, and are a key benefit of the endoscopic approach.",
  },
  {
    id: "contra-adhesions",
    topic: "Patient selection",
    question: "Which is a relative contraindication to a right mini-thoracotomy approach?",
    options: [
      "Previous median sternotomy",
      "Dense right pleural adhesions (e.g. previous right thoracotomy or empyema)",
      "Age over 65",
      "Isolated posterior leaflet prolapse",
    ],
    answer: 1,
    explanation:
      "Dense right pleural adhesions make lung isolation and exposure difficult. A previous sternotomy is actually a common reason to choose the right chest, because it avoids redo-sternotomy.",
  },
  {
    id: "femoral-vein-side",
    topic: "Perfusion",
    question: "Which femoral vein is usually preferred for the venous drainage cannula?",
    options: [
      "Left femoral vein",
      "Right femoral vein",
      "Either — the side does not affect cannula course",
      "Neither — the axillary vein is standard",
    ],
    answer: 1,
    explanation:
      "The right femoral and iliac veins run a straighter course into the IVC, which makes it easier to pass a long multistage cannula up to the SVC.",
  },
  {
    id: "redo-advantage",
    topic: "Patient selection",
    question: "Why is the right mini-thoracotomy approach attractive for redo mitral surgery?",
    options: [
      "It avoids re-entry through the sternum and dissection around patent grafts",
      "It needs no cardiopulmonary bypass",
      "It allows easy access to the left main coronary artery",
      "It removes the need for TEE",
    ],
    answer: 0,
    explanation:
      "Avoiding redo-sternotomy lowers the risk of injury to the right ventricle, aorta and patent grafts (e.g. LIMA). Fibrillatory arrest or an endoballoon can avoid dissecting the aorta.",
  },
];
