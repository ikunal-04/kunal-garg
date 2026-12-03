import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { availability, site } from './data';

// The card shown when the link is pasted into LinkedIn, X, Slack, WhatsApp or email.
export const alt = `${site.name}, AI and backend engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const fontDir = join(
  process.cwd(),
  'node_modules/geist/dist/fonts/geist-sans'
);

export default async function Image() {
  const [regular, semibold] = await Promise.all([
    readFile(join(fontDir, 'Geist-Regular.ttf')),
    readFile(join(fontDir, 'Geist-SemiBold.ttf')),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#000',
          color: '#f2f2f2',
          padding: '88px 96px',
          fontFamily: 'Geist',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              fontSize: 88,
              fontWeight: 600,
              letterSpacing: '-0.03em',
            }}
          >
            {site.name}
          </div>
          <div style={{ fontSize: 40, color: '#8c8c8c', marginTop: 12 }}>
            AI and backend engineer. Production LLM agents.
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid #1e1e1e',
            paddingTop: 40,
            fontSize: 30,
            color: '#8c8c8c',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: 14,
                background: '#3ecf8e',
                marginRight: 18,
              }}
            />
            {availability.headline}
          </div>
          <div style={{ color: '#f2f2f2' }}>kunal-garg.vercel.app</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Geist', data: regular, weight: 400, style: 'normal' },
        { name: 'Geist', data: semibold, weight: 600, style: 'normal' },
      ],
    }
  );
}
