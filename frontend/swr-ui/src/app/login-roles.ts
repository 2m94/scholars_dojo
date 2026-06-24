export interface LoginRole {
  label: string;
  color: string;
}

export const LOGIN_ROLES: LoginRole[] = [
  { label: 'Student Login', color: '#00bfff' },
  { label: 'Teacher Login', color: '#ff00ff' },
  { label: 'Parent Login',  color: '#8a2be2' },
  { label: 'Admin Login',   color: '#ff4500' },
];
