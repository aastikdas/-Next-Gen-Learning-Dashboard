import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { Database } from '@/types/database.types';

function assertEnv(name: string, value: string | undefined) {
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
}

export function createClient() {
  const cookieStore = cookies();

  const url = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  assertEnv('SUPABASE_URL or NEXT_PUBLIC_SUPABASE_URL', url);
  assertEnv('SUPABASE_SERVICE_ROLE_KEY or NEXT_PUBLIC_SUPABASE_ANON_KEY', key);
 return createServerClient<Database>(
    url!, 
    key!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
        },
        set(name: string, value: string, options: CookieOptions) {
          try {
            // RequestCookies.set expects name/value/options
            cookieStore.set({ name, value, ...options });
          } catch (error) {
            // Handled by Next.js runtime; swallow safely
          }
        },
        remove(name: string, options: CookieOptions) {
          try {
            // Prefer delete when available
            if (typeof (cookieStore as any).delete === 'function') {
              // @ts-ignore
              cookieStore.delete(name);
            } else {
              cookieStore.set({ name, value: '', ...options });
            }
          } catch (error) {
            // Handled by Next.js runtime
          }
        },
      },
    }
  );
}