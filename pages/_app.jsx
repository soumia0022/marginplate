import Consent from '../components/Consent';

export default function App({ Component, pageProps }) {
  return (
    <>
      <Component {...pageProps} />
      <Consent />
    </>
  );
}
