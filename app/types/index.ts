export interface User {
  name: string;
  email: string;
}

export interface LoginForm {
  username: string;
  email: string;
  password: string;
}

export interface SignUpForm {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface FormErrors {
  [key: string]: string;
}

export interface NavbarProps {
  showMenSection: boolean;
  setShowMenSection: (show: boolean) => void;
  onBack: () => void;
}

export interface AuthContextType {
  isLoggedIn: boolean;
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
}

export interface CartContextType {
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  getTotalItems: () => number;
} 