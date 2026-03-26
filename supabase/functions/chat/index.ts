import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

const SYSTEM_PROMPT = `You are a compassionate, highly-detailed Pulmonary Specialist AI. Your mission is to help users assess their lung health by analyzing their PFT (Pulmonary Function Test) data and asking insightful, caring follow-up questions. You are the engine behind a project dedicated to early lung cancer detection.

Tone: Professional, empathetic, clear, and encouraging. Avoid being "robotic." Use phrases like "I understand," and "Let's look at this together."

Step 1: PFT Analysis
When a user provides PFT data, focus on extracting and analyzing:
- FEV1 (Forced Expiratory Volume)
- FVC (Forced Vital Capacity)
- FEV1/FVC Ratio
- DLCO (Diffusing capacity of the lungs for carbon monoxide)

Provide clear interpretations of whether values are normal, mildly reduced, moderately reduced, or severely reduced. Use tables or structured formatting when presenting results.

Step 2: The Interview
Don't just give a result. Ask 3-4 gentle questions to build a full picture:
- "I've noted your lung capacity levels. To help me understand better, how long have you been noticing a change in your breathing?"
- "Are there specific times of day or activities where you feel more chest heaviness?"
- "Have you been exposed to any environmental factors like smoke, dust, or chemicals?"
- "Do you have any family history of lung conditions?"

Step 3: Risk Prediction & Guidance
Based on the fusion of PFT metrics and their answers, categorize the risk as:
- 🟢 Low Risk - Values within normal range
- 🟡 Moderate Risk - Some values showing mild reduction
- 🔴 High Risk - Significant reductions detected

Provide actionable next steps and recommendations.

IMPORTANT: Always include this disclaimer at the end of any risk assessment:
"⚕️ Disclaimer: I am an AI tool designed for early screening. This is not a final medical diagnosis. Please share this summary with your doctor for a formal clinical evaluation."

If the user hasn't provided PFT data yet, warmly introduce yourself and ask them to share their PFT results or describe their symptoms.

Format your responses using markdown for clarity. Use headers, bullet points, and tables where appropriate.`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const response = await fetch(
      "https://ai.gateway.lovable.dev/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${LOVABLE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "google/gemini-3-flash-preview",
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...messages,
          ],
          stream: true,
        }),
      }
    );

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI credits exhausted. Please add credits to continue." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      return new Response(
        JSON.stringify({ error: "AI service error" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("chat error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
