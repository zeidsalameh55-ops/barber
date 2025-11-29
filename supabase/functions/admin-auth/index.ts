
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

declare const Deno: any;

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { pin } = await req.json()
    
    // In production, this PIN should be in Deno.env.get('ADMIN_PIN')
    // Do not hardcode secrets in the codebase.
    const SECRET_PIN = Deno.env.get('ADMIN_PIN') || '1234'

    if (pin === SECRET_PIN) {
      // Generate a simple session token or JWT
      // For this example, we return a simple success flag
      return new Response(
        JSON.stringify({ valid: true, token: 'admin-session-token' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    } else {
      return new Response(
        JSON.stringify({ valid: false, error: 'Invalid PIN' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})