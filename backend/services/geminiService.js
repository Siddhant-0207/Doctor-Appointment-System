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

const PLATFORM_POLICIES = `
Platform Policies & FAQ:
1. Booking: Appointments can be booked up to 7 days in advance in 30-minute intervals between 10:00 AM and 9:00 PM.
2. Cancellation: Patients can cancel appointments prior to completion. Completed appointments cannot be cancelled. Cancelling frees the booked slot immediately.
3. Rescheduling: Appointments can be rescheduled to any available, non-conflicting slot for the same doctor.
4. Payments: Consultation fees can be paid online via Razorpay or at the clinic counter.
5. Prescriptions: Once the doctor marks an appointment completed, digital prescriptions are generated and downloadable as PDF.
6. Urgent emergencies: For chest pain, severe trauma, or acute breathing difficulty, patients must immediately contact emergency services (e.g. 911/112). CarePoint is for outpatient appointments.
`;

const getGenAIClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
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
    const lower = symptoms.toLowerCase();
    let guessed = 'General physician';
    if (lower.includes('skin') || lower.includes('rash') || lower.includes('acne') || lower.includes('itching')) {
      guessed = 'Dermatologist';
    } else if (lower.includes('child') || lower.includes('baby') || lower.includes('infant') || lower.includes('toddler')) {
      guessed = 'Pediatricians';
    } else if (lower.includes('stomach') || lower.includes('digestion') || lower.includes('acid') || lower.includes('gut')) {
      guessed = 'Gastroenterologist';
    } else if (lower.includes('headache') || lower.includes('nerve') || lower.includes('migraine') || lower.includes('brain')) {
      guessed = 'Neurologist';
    } else if (lower.includes('pregnancy') || lower.includes('period') || lower.includes('menstrual') || lower.includes('women')) {
      guessed = 'Gynecologist';
    }

    return {
      success: true,
      speciality: guessed,
      reasoning: `Based on your described symptoms (${symptoms.slice(0, 60)}...), a ${guessed} is the most suitable specialist for initial evaluation.`,
      disclaimer: 'Informational only. Not a clinical diagnosis. Consult a certified medical professional for diagnosis and emergencies.',
      cta: {
        text: `Find ${guessed}s on CarePoint`,
        link: `/doctors/${encodeURIComponent(guessed)}`
      }
    };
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
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const parsed = JSON.parse(response.text.trim());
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
    return {
      success: true,
      speciality: 'General physician',
      reasoning: 'A General Physician is the best starting point to evaluate your general symptoms.',
      disclaimer: 'Informational only. Not a medical diagnosis.',
      cta: {
        text: 'View General Physicians',
        link: '/doctors/General%20physician'
      }
    };
  }
};

const smartCareNavigator = async ({ message, history = [], userId }) => {
  if (!message) {
    return { success: false, message: 'Message cannot be empty.' };
  }

  const [doctors, userAppointments] = await Promise.all([
    doctorModel.find({}).select('name speciality fees available location address ratings reviewsCount slots_booked').lean(),
    userId
      ? appointmentModel.find({ userId }).sort({ date: -1 }).limit(5).lean()
      : Promise.resolve([])
  ]);

  const doctorContext = doctors.map(d => ({
    name: d.name,
    speciality: d.speciality,
    fees: d.fees,
    available: d.available,
    location: d.location || 'Central Clinic',
    rating: `${d.ratings} (${d.reviewsCount} reviews)`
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

  const systemContext = `
You are "CarePoint Smart Care Navigator", an intelligent clinical assistant for the CarePoint Doctor Appointment platform.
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
2. If the user asks about doctors, reference their specific names, specialities, fees, or availability.
3. If the user asks about their appointments, refer only to their appointments listed above. If they are not logged in or have none, politely inform them.
4. If asked for medical diagnosis or prescription, give a polite disclaimer that you are an informational assistant and encourage booking an appointment with a specialist.
5. Keep your tone professional, empathetic, concise, and helpful.
`;

  const ai = getGenAIClient();
  if (!ai) {
    const lower = message.toLowerCase();
    let reply = "Hello! I am your CarePoint Care Navigator. You can ask me about available doctors, your appointment status, or booking policies.";
    if (lower.includes('doctor') || lower.includes('specialist')) {
      reply = `We have ${doctors.length} qualified specialists on CarePoint across General Medicine, Neurology, Pediatrics, Dermatology, Gynecology, and Gastroenterology.`;
    } else if (lower.includes('appointment')) {
      if (!userId) {
        reply = "Please log in to view and manage your appointment details.";
      } else if (userAppointments.length === 0) {
        reply = "You currently have no scheduled appointments. You can browse our doctors list to book one!";
      } else {
        const next = userAppointments[0];
        reply = `Your most recent appointment is with ${next.doctorData?.name} on ${next.slotDate} at ${next.slotTime}. Status: ${next.cancelled ? 'Cancelled' : next.isCompleted ? 'Completed' : 'Active'}.`;
      }
    } else if (lower.includes('cancel') || lower.includes('reschedule') || lower.includes('policy')) {
      reply = "CarePoint allows you to cancel or reschedule upcoming appointments through the 'My Appointments' tab prior to completion. Slots are instantly released.";
    }
    return { success: true, reply };
  }

  try {
    const formattedPrompt = `${systemContext}

Recent Conversation History:
${history.map(h => `${h.role === 'user' ? 'Patient' : 'Assistant'}: ${h.content}`).join('\n')}

Patient: ${message}
Assistant:`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: formattedPrompt
    });

    return {
      success: true,
      reply: response.text.trim()
    };
  } catch (error) {
    return {
      success: true,
      reply: "I'm currently assisting multiple patients. Please try asking your question again, or browse doctors directly."
    };
  }
};

module.exports = {
  recommendSpeciality,
  smartCareNavigator
};
