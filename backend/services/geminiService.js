const { GoogleGenAI } = require('@google/genai');
const doctorModel = require('../models/doctorModel');
const appointmentModel = require('../models/appointmentModel');

const VALID_SPECIALITIES = [
  'General physician',
  'Gynecologist',
  'Dermatologist',
  'Pediatricians',
  'Neurologist',
  'Gastroenterologist'
];

const CANDIDATE_MODELS = [
  'gemini-flash-lite-latest',
  'gemini-3.1-flash-lite',
  'gemini-3.8-flash',
  'gemini-flash-latest'
];

const PLATFORM_POLICIES = `
Platform Policies & FAQ:
1. Booking: Appointments can be booked up to 7 days in advance in 30-minute intervals between 10:00 AM and 9:00 PM.
2. Cancellation: Patients can cancel appointments prior to completion. Completed appointments cannot be cancelled. Cancelling frees the booked slot immediately.
3. Rescheduling: Appointments can be rescheduled to any available, non-conflicting slot for the same doctor.
4. Payments: Consultation fees can be paid online via Razorpay or at the clinic counter.
5. Prescriptions: Once the doctor marks an appointment completed, digital prescriptions are generated and downloadable as PDF.
6. Urgent emergencies: For chest pain, severe trauma, or acute breathing difficulty, patients must immediately contact emergency services (e.g. 112 / 108 / 102). CarePoint is for outpatient appointments.
`;

const getGenAIClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
};

const matchSpecialityLocally = (symptoms) => {
  const lower = (symptoms || '').toLowerCase();
  let guessed = 'General physician';
  let reasoning = 'A General Physician is the best starting point to evaluate your general symptoms.';

  if (
    lower.includes('skin') ||
    lower.includes('rash') ||
    lower.includes('acne') ||
    lower.includes('itching') ||
    lower.includes('allergy') ||
    lower.includes('eczema') ||
    lower.includes('hair') ||
    lower.includes('pimple')
  ) {
    guessed = 'Dermatologist';
    reasoning = 'Your symptoms relate to skin, hair, or dermatological health, which are best evaluated by a Dermatologist.';
  } else if (
    lower.includes('child') ||
    lower.includes('baby') ||
    lower.includes('infant') ||
    lower.includes('toddler') ||
    lower.includes('kid') ||
    lower.includes('son') ||
    lower.includes('daughter') ||
    lower.includes('pediatric')
  ) {
    guessed = 'Pediatricians';
    reasoning = 'Symptoms in infants and children require specialized pediatric clinical assessment.';
  } else if (
    lower.includes('stomach') ||
    lower.includes('digestion') ||
    lower.includes('acid') ||
    lower.includes('gut') ||
    lower.includes('gas') ||
    lower.includes('constipation') ||
    lower.includes('diarrhea') ||
    lower.includes('nausea') ||
    lower.includes('vomit') ||
    lower.includes('reflux') ||
    lower.includes('liver') ||
    lower.includes('abdomen')
  ) {
    guessed = 'Gastroenterologist';
    reasoning = 'Gastrointestinal, abdominal, and digestive issues are most appropriately treated by a Gastroenterologist.';
  } else if (
    lower.includes('headache') ||
    lower.includes('nerve') ||
    lower.includes('migraine') ||
    lower.includes('brain') ||
    lower.includes('dizziness') ||
    lower.includes('seizure') ||
    lower.includes('numbness') ||
    lower.includes('tremor') ||
    lower.includes('vertigo')
  ) {
    guessed = 'Neurologist';
    reasoning = 'Migraines, neurological sensations, and dizziness should be clinically evaluated by a Neurologist.';
  } else if (
    lower.includes('pregnancy') ||
    lower.includes('pregnant') ||
    lower.includes('period') ||
    lower.includes('menstrual') ||
    lower.includes('women') ||
    lower.includes('ovary') ||
    lower.includes('cramp') ||
    lower.includes('pelvic')
  ) {
    guessed = 'Gynecologist';
    reasoning = 'Women’s reproductive, pelvic, and maternal health concerns are best guided by a Gynecologist.';
  }

  return {
    success: true,
    speciality: guessed,
    reasoning,
    disclaimer: 'Informational guidance only. Not a clinical diagnosis. Consult a certified medical professional for diagnosis and emergencies.',
    cta: {
      text: `Find ${guessed}s on CarePoint`,
      link: `/doctors/${encodeURIComponent(guessed)}`
    }
  };
};

const recommendSpeciality = async (symptoms) => {
  if (!symptoms || typeof symptoms !== 'string') {
    return {
      success: false,
      message: 'Please provide symptom details.'
    };
  }

  const ai = getGenAIClient();
  if (!ai) {
    return matchSpecialityLocally(symptoms);
  }

  const prompt = `You are an AI Medical Triage Assistant on the CarePoint doctor appointment platform.
A patient has described their symptoms:
"${symptoms}"

You must map these symptoms to the single most relevant medical specialization from this exact list ONLY:
${JSON.stringify(VALID_SPECIALITIES)}

Respond ONLY in valid JSON format with this exact structure:
{
  "speciality": "One of the 6 specialities above",
  "reasoning": "A concise 1-2 sentence medical explanation of why this specialist is the most appropriate for these symptoms."
}`;

  try {
    let rawText = '';
    for (const model of CANDIDATE_MODELS) {
      try {
        const response = await ai.models.generateContent({
          model,
          contents: prompt,
          config: {
            responseMimeType: 'application/json'
          }
        });
        if (response && response.text) {
          rawText = response.text.trim();
          break;
        }
      } catch (modelErr) {
        // try next candidate
        continue;
      }
    }

    if (!rawText) {
      return matchSpecialityLocally(symptoms);
    }

    const parsed = JSON.parse(rawText);
    const matchedSpec = VALID_SPECIALITIES.includes(parsed.speciality) ? parsed.speciality : 'General physician';

    return {
      success: true,
      speciality: matchedSpec,
      reasoning: parsed.reasoning || `Consult a ${matchedSpec} for optimal assessment.`,
      disclaimer: 'Informational only. Not a medical diagnosis. In case of emergency, contact emergency medical services immediately.',
      cta: {
        text: `View all ${matchedSpec}s`,
        link: `/doctors/${encodeURIComponent(matchedSpec)}`
      }
    };
  } catch (error) {
    return matchSpecialityLocally(symptoms);
  }
};

const smartCareNavigator = async ({ message, history = [], userId }) => {
  if (!message) {
    return { success: false, message: 'Message cannot be empty.' };
  }

  let doctors = [];
  let userAppointments = [];

  try {
    const [docs, appts] = await Promise.all([
      doctorModel.find({}).select('name speciality fees available location address ratings reviewsCount slots_booked').lean(),
      userId
        ? appointmentModel.find({ userId }).sort({ date: -1 }).limit(5).lean()
        : Promise.resolve([])
    ]);
    doctors = docs || [];
    userAppointments = appts || [];
  } catch (dbErr) {
    // If DB is offline, fall back gracefully
    doctors = [];
    userAppointments = [];
  }

  const doctorContext = doctors.map(d => ({
    name: d.name,
    speciality: d.speciality,
    fees: d.fees,
    available: d.available,
    location: d.location || 'Clinic',
    rating: `${d.ratings || 0} (${d.reviewsCount || 0} reviews)`
  }));

  const appointmentContext = userAppointments.map(a => ({
    id: a._id,
    doctorName: a.doctorData?.name,
    speciality: a.doctorData?.speciality,
    date: a.slotDate,
    time: a.slotTime,
    fee: a.amount,
    status: a.cancelled ? 'Cancelled' : a.isCompleted ? 'Completed' : 'Upcoming',
    paid: a.payment ? 'Yes' : 'No'
  }));

  const generateLocalAnswer = () => {
    const lower = message.toLowerCase();
    if (lower.includes('emergency') || lower.includes('chest pain') || lower.includes('breathing') || lower.includes('bleeding')) {
      return "⚠️ If you are experiencing a medical emergency (chest pain, acute breathlessness, severe trauma), please call 112 / 108 / 102 immediately or visit the nearest emergency room. CarePoint provides scheduled outpatient bookings.";
    }

    if (lower.includes('cancel') || lower.includes('reschedule') || lower.includes('refund')) {
      return "You can easily cancel an upcoming appointment anytime before it is marked completed by navigating to the 'My Appointments' tab. Once cancelled, your slot is immediately freed up.";
    }

    if (lower.includes('policy') || lower.includes('timing') || lower.includes('slot') || lower.includes('hours')) {
      return "CarePoint appointments can be scheduled up to 7 days in advance in 30-minute intervals between 10:00 AM and 9:00 PM. Consultation fees can be paid online via Razorpay or in cash at the clinic.";
    }

    if (lower.includes('appointment') || lower.includes('status') || lower.includes('booking')) {
      if (!userId) {
        return "Please log in to your patient account to view your scheduled appointments and payment statuses in real-time.";
      }
      if (userAppointments.length === 0) {
        return "You currently have no scheduled appointments. Feel free to browse our doctors directory to book a consultation!";
      }
      const next = userAppointments[0];
      return `Your latest appointment is with ${next.doctorData?.name || 'Doctor'} (${next.doctorData?.speciality || 'General'}) on ${next.slotDate} at ${next.slotTime}. Status: ${next.cancelled ? 'Cancelled' : next.isCompleted ? 'Completed' : 'Active/Upcoming'}.`;
    }

    if (lower.includes('doctor') || lower.includes('specialist') || lower.includes('fee') || lower.includes('price') || lower.includes('cost')) {
      if (doctors.length > 0) {
        const docList = doctors.slice(0, 4).map(d => `${d.name} (${d.speciality}, ₹${d.fees} in ${d.location || 'India'})`).join(', ');
        return `We have qualified specialists available across India, such as: ${docList}. Consultation fees range between ₹300 and ₹500.`;
      }
      return "We have expert doctors available across General Medicine, Gynecology, Dermatology, Pediatrics, Neurology, and Gastroenterology with consultation fees between ₹300 and ₹500.";
    }

    return "Hello! I am your CarePoint Care Navigator. I can help you find specialist doctors, check consultation fees, answer clinic policy questions, or track your appointments. How can I help you today?";
  };

  const ai = getGenAIClient();
  if (!ai) {
    return { success: true, reply: generateLocalAnswer() };
  }

  const systemContext = `
You are "CarePoint Smart Care Navigator", an intelligent clinical assistant for the CarePoint Doctor Appointment platform in India.
You answer user questions strictly using the ground truth provided below. Never invent doctors, appointment IDs, or platform rules.

Ground Truth Knowledge:
=== PLATFORM POLICIES ===
${PLATFORM_POLICIES}

=== AVAILABLE DOCTORS CATALOG ===
${JSON.stringify(doctorContext, null, 2)}

=== LOGGED-IN USER APPOINTMENTS ===
${JSON.stringify(appointmentContext, null, 2)}

Instructions:
1. Ground your answers strictly in the data above.
2. If the user asks about doctors, reference their specific names, specialities, fees (in ₹ INR), or Indian locations.
3. If the user asks about their appointments, refer only to their appointments listed above. If they are not logged in or have none, politely inform them.
4. If asked for medical diagnosis or prescription, give a polite disclaimer that you are an informational assistant and encourage booking an appointment with a specialist.
5. Keep your tone professional, empathetic, concise, and helpful.
`;

  try {
    const formattedPrompt = `${systemContext}

Recent Conversation History:
${history.map(h => `${h.role === 'user' ? 'Patient' : 'Assistant'}: ${h.content}`).join('\n')}

Patient: ${message}
Assistant:`;

    let reply = '';
    for (const model of CANDIDATE_MODELS) {
      try {
        const response = await ai.models.generateContent({
          model,
          contents: formattedPrompt
        });
        if (response && response.text) {
          reply = response.text.trim();
          break;
        }
      } catch (modelErr) {
        continue;
      }
    }

    if (!reply) {
      reply = generateLocalAnswer();
    }

    return {
      success: true,
      reply
    };
  } catch (error) {
    return {
      success: true,
      reply: generateLocalAnswer()
    };
  }
};

module.exports = {
  recommendSpeciality,
  smartCareNavigator
};


module.exports = {
  recommendSpeciality,
  smartCareNavigator
};
