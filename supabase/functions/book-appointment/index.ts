
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.0.0"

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
    const { customer_name, customer_phone, barber_id, service_id, isoDate } = await req.json()
    
    // 1. Initialize Supabase (Service Role required for checking all appts)
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    // 2. Validation
    if (!isoDate || !barber_id || !service_id) {
      throw new Error('Missing required fields')
    }

    // 3. Get Service Duration
    const { data: service, error: serviceError } = await supabaseClient
      .from('services')
      .select('duration')
      .eq('id', service_id)
      .single()
    
    if (serviceError || !service) throw new Error('Service not found')
    
    const startTime = new Date(isoDate)
    const endTime = new Date(startTime.getTime() + service.duration * 60000)

    // 4. Check Conflicts
    // Select appointments for this barber that overlap
    const { data: conflicts, error: conflictError } = await supabaseClient
      .from('appointments')
      .select('id')
      .eq('barber_id', barber_id)
      .eq('status', 'approved') // Only check against approved? Or pending too? Safest is both.
      .filter('status', 'in', '("approved","pending")')
      .or(`and(start_time.lte.${endTime.toISOString()},end_time.gte.${startTime.toISOString()})`)

    if (conflictError) throw conflictError
    
    if (conflicts && conflicts.length > 0) {
      return new Response(
        JSON.stringify({ error: 'Time slot is not available' }),
        { status: 409, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    // 5. Insert Appointment (as service role, or you can rely on RLS if user is anon)
    // Since we used Service Role client, we bypass RLS for this insert
    const { data: newApt, error: insertError } = await supabaseClient
      .from('appointments')
      .insert({
        customer_name,
        customer_phone,
        barber_id,
        service_id,
        start_time: startTime.toISOString(),
        end_time: endTime.toISOString(),
        status: 'pending'
      })
      .select()
      .single()

    if (insertError) throw insertError

    return new Response(
      JSON.stringify({ success: true, appointment: newApt }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})