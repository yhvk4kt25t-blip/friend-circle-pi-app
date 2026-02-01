'use client'

import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/app/context/auth-context'
import { useEffect } from 'react'
import { Users } from 'lucide-react'

export default function Home() {
  console.log('[v0] Home page component rendering')
  const router = useRouter()
  const { user, loading, error, loginWithPi } = useAuth()
  console.log('[v0] Auth state:', { user, loading, error })

  useEffect(() => {
    console.log('[v0] useEffect triggered - user changed:', user)
    if (user) {
      console.log('[v0] User exists, redirecting to dashboard')
      router.push('/dashboard')
    }
  }, [user, router])

  const handleLogin = async () => {
    console.log('[v0] handleLogin called')
    try {
      console.log('[v0] Calling loginWithPi...')
      await loginWithPi()
      console.log('[v0] loginWithPi completed')
    } catch (err) {
      console.error('[v0] handleLogin error:', err)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-muted flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="text-center space-y-8">
          {/* Logo/Icon */}
          <div className="flex justify-center">
            <div className="bg-accent/10 p-6 rounded-2xl">
              <Users className="w-16 h-16 text-accent" />
            </div>
          </div>

          {/* Heading */}
          <div className="space-y-3">
            <h1 className="text-4xl font-bold text-foreground tracking-tight">
              Friend Circle
            </h1>
            <p className="text-lg text-muted-foreground">
              Connect with your friends on Pi Network
            </p>
          </div>

          {/* Features */}
          <div className="space-y-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-2 justify-center">
              <div className="w-1.5 h-1.5 bg-accent rounded-full" />
              <span>Secure Pi Network integration</span>
            </div>
            <div className="flex items-center gap-2 justify-center">
              <div className="w-1.5 h-1.5 bg-accent rounded-full" />
              <span>Connect with friends easily</span>
            </div>
            <div className="flex items-center gap-2 justify-center">
              <div className="w-1.5 h-1.5 bg-accent rounded-full" />
              <span>Simple and clean interface</span>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
              <p className="text-sm text-destructive">
                {error}
              </p>
              <p className="text-xs text-destructive/80 mt-2">
                Make sure you have the Pi Browser installed or are accessing this app from pi.app
              </p>
            </div>
          )}

          {/* Login Button */}
          <Button
            onClick={handleLogin}
            disabled={loading}
            size="lg"
            className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold h-12"
          >
            {loading ? 'Logging in...' : 'Login with Pi'}
          </Button>

          {/* Footer */}
          <p className="text-xs text-muted-foreground">
            By logging in, you agree to our terms and conditions
          </p>
        </div>
      </div>
    </main>
  )
}
