'use client';

import { useState } from 'react';

// Many recruiters use webmail, where mailto: links open nothing. Give them a copy button.
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button type='button' className='copy quiet small' onClick={copy}>
      <span aria-live='polite'>{copied ? 'Copied' : 'Copy'}</span>
    </button>
  );
}
