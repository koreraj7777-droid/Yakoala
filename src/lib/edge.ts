import { supabase } from '@/lib/supabase';
import { getAppCheckToken } from '@/lib/appCheck';

async function appCheckHeaders(): Promise<Record<string, string>> {
  const token = await getAppCheckToken();
  return token ? { 'x-firebase-appcheck': token } : {};
}

export interface GrammarResult {
  corrected: string;
  errors: { wrong: string; right: string; why: string }[];
}

export async function checkGrammar(text: string, targetLanguage: string): Promise<GrammarResult> {
  const headers = await appCheckHeaders();
  const { data, error } = await supabase.functions.invoke<GrammarResult>('grammar-check', {
    body: { text, targetLanguage },
    headers,
  });
  if (error) throw error;
  if (!data) throw new Error('Empty response from grammar-check');
  return data;
}

export interface ChatTurn {
  role: 'user' | 'model';
  text: string;
}

export async function geminiChat(history: ChatTurn[], message: string, targetLanguage: string) {
  const headers = await appCheckHeaders();
  const { data, error } = await supabase.functions.invoke<{ reply: string }>('gemini-chat', {
    body: { history, message, targetLanguage },
    headers,
  });
  if (error) throw error;
  return data?.reply ?? '';
}
