import { NextResponse, type NextRequest } from 'next/server'
import { z } from 'zod'
import { createServerClient, type CookieOptions } from '@supabase/ssr'

const credentialsSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(6).max(200),
})

export async function POST(request: NextRequest) {
  const parsed = credentialsSchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) {
    return NextResponse.json({ error: 'Enter a valid email and password.' }, { status: 400 })
  }

  const response = NextResponse.json({ ok: true })
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll(cookiesToSet: { name: string; value: string; options: CookieOptions }[]) {
          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set(name, value, options)
          })
        },
      },
    }
  )
  const { data, error } = await supabase.auth.signInWithPassword(parsed.data)

  if (error) {
    const message = error.message.includes('Invalid login credentials')
      ? 'Incorrect email or password. Please try again.'
      : error.message.includes('Email not confirmed')
        ? 'Please confirm your email before signing in.'
        : error.message
    return NextResponse.json({ error: message }, { status: error.status ?? 400 })
  }

  if (!data.user || !data.session) {
    return NextResponse.json({ error: 'The session could not be created.' }, { status: 500 })
  }

  return response
}
