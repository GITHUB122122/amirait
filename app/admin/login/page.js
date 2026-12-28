import Image from 'next/image';
import { redirect } from 'next/navigation';
import { getSession } from '../../../lib/auth/session';
import LoginForm from '../_ui/LoginForm';

export const metadata = { title: 'Sign in' };

export default async function Login() {
  if (await getSession()) redirect('/admin');
  return (
    <main className="adm-login">
      <div className="adm-login-sheet">
        <i className="crop c1" /><i className="crop c2" /><i className="crop c3" /><i className="crop c4" />
        <Image src="/brand/amirait-logo.png" width={640} height={170} alt="Amirait" priority />
        <h1>Sign in to the admin</h1>
        <LoginForm />
        <a className="text-link" href="/">Back to the website</a>
      </div>
    </main>
  );
}
