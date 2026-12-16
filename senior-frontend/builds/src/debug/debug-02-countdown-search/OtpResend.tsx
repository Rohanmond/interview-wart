import { useEffect, useState } from 'react';

const format = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export function OtpResend({ seconds, onResend }: { seconds: number; onResend: () => void }) {
  const [left, setLeft] = useState(seconds);

  useEffect(() => {
    setInterval(() => {
      setLeft(left - 1);
    }, 1000);
  }, []);

  return (
    <p>
      Didn&apos;t get the code?{' '}
      {left > 0 ? (
        <span>Resend in {format(left)}</span>
      ) : (
        <button
          type="button"
          onClick={() => {
            onResend();
          }}
        >
          Resend code
        </button>
      )}
    </p>
  );
}
