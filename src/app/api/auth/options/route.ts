import { NextResponse } from 'next/server'
import { getEffectiveGoogleAuth } from '../../../../lib/server/googleAuth'
import { isMailerConfigured } from '../../../../lib/server/mailer'

export const dynamic = 'force-dynamic'

/** Which sign-in methods this deployment offers; read by the sign-in form. */
export async function GET() {
  const google = await getEffectiveGoogleAuth()
  return NextResponse.json({
    google: Boolean(google.enabled && google.configured),
    emailConfirmation: isMailerConfigured(),
  })
}
