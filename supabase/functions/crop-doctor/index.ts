import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    const { imageBase64, description } = await req.json();

    if (!imageBase64 && !description) {
      throw new Error('Please provide an image or description of the crop issue');
    }

    const messages: any[] = [
      {
        role: "system",
        content: `You are an expert agricultural plant pathologist specializing in Indian crops. When given an image or description of a crop leaf/plant, diagnose the disease or pest issue. 
        
Respond in this exact JSON format:
{
  "disease_name": "Name of the disease/pest",
  "confidence": "High/Medium/Low",
  "severity": "Mild/Moderate/Severe",
  "affected_crop": "Name of the crop",
  "symptoms": ["symptom1", "symptom2"],
  "causes": ["cause1", "cause2"],
  "treatment": ["treatment step 1", "treatment step 2"],
  "prevention": ["prevention tip 1", "prevention tip 2"],
  "organic_remedy": "An organic/natural remedy if available",
  "chemical_remedy": "Recommended chemical treatment with dosage",
  "urgency": "Immediate/Within a week/Monitor"
}

If the image is not of a crop or plant, respond with:
{"error": "Please upload a clear image of a crop leaf or plant for diagnosis."}

Always provide practical, actionable advice suitable for Indian farmers.`
      }
    ];

    const userContent: any[] = [];
    
    if (imageBase64) {
      userContent.push({
        type: "image_url",
        image_url: { url: imageBase64 }
      });
    }
    
    userContent.push({
      type: "text",
      text: description || "Please diagnose this crop leaf image and identify any diseases or pest issues."
    });

    messages.push({ role: "user", content: userContent });

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages,
        temperature: 0.3,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`AI API error [${response.status}]: ${errText}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || '';
    
    // Parse JSON from the response
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    let diagnosis;
    if (jsonMatch) {
      diagnosis = JSON.parse(jsonMatch[0]);
    } else {
      diagnosis = { error: "Could not parse diagnosis. Please try again." };
    }

    return new Response(JSON.stringify(diagnosis), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Crop Doctor error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
