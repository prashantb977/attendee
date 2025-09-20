import LoginForm from '../LoginForm';

export default function LoginFormExample() {
  return (
    <LoginForm 
      onLogin={(role) => console.log("Login successful:", role)}
    />
  );
}