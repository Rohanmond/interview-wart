import { useState } from 'react';
import { CitySearch } from './CitySearch';
import { OtpResend } from './OtpResend';

const CITIES = ['Bangalore', 'Banda', 'Bareilly', 'Bhopal', 'Bhubaneswar', 'Chennai', 'Delhi', 'Hyderabad', 'Mumbai', 'Pune'];
// Shorter queries are SLOWER here on purpose, so you can see the race in the browser.
const search = (q: string) =>
  new Promise<string[]>((resolve) =>
    setTimeout(() => resolve(CITIES.filter((c) => c.toLowerCase().startsWith(q.toLowerCase()))), 1200 - q.length * 300),
  );

export default function DebugTwoPage() {
  const [show, setShow] = useState(true);
  return (
    <div>
      <h2>Debug 02 · OTP timer + city search</h2>
      <button type="button" onClick={() => setShow((s) => !s)}>
        {show ? 'Unmount' : 'Mount'} the timer
      </button>
      {show && <OtpResend seconds={10} onResend={() => console.log('resend!')} />}
      <hr />
      <p>Type "b", then quickly "ba", "ban". Shorter queries take longer to answer.</p>
      <CitySearch search={search} />
    </div>
  );
}
