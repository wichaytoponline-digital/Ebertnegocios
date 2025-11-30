import { ServiceItem, TestimonialItem, NavItem } from './types';
import { Scissors, Zap, User, Smile } from 'lucide-react';

export const SERVICES: ServiceItem[] = [
  {
    id: 1,
    title: "Corte Clásico",
    price: "S/25",
    icon: "scissors",
    description: "Estilo tradicional con tijera y máquina."
  },
  {
    id: 2,
    title: "Afeitado",
    price: "S/20",
    icon: "user",
    description: "Toalla caliente y navaja profesional."
  },
  {
    id: 3,
    title: "Fade / Degradado",
    price: "S/30",
    icon: "zap",
    description: "El mejor fade americano de Cusco."
  },
  {
    id: 4,
    title: "Barba + Perfilado",
    price: "S/25",
    icon: "smile",
    description: "Diseño y cuidado para tu barba."
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    name: "Carlos M.",
    text: "El mejor fade de todo Cusco. Atención A1 y el local es súper limpio.",
    rating: 5,
    date: "Hace 2 días"
  },
  {
    id: 2,
    name: "Juan Diego P.",
    text: "Excelente servicio. Fui por un corte y barba, quedé 10/10. Recomendado.",
    rating: 5,
    date: "Hace 1 semana"
  },
  {
    id: 3,
    name: "Luis Fernando",
    text: "Muy profesionales. Me atendieron puntual y el ambiente es genial.",
    rating: 5,
    date: "Ayer"
  }
];

export const NAV_LINKS: NavItem[] = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Testimonios", href: "#testimonios" },
  { label: "Contacto", href: "#contacto" },
];

export const WHATSAPP_NUMBER = "51984000000"; // Placeholder number
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=Hola,%20quisiera%20reservar%20una%20cita.`;
export const MAP_EMBED_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3879.3562386926955!2d-71.97998782414115!3d-13.513904586853683!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x916e7fadd2919d69%3A0x673948704253018c!2sPlaza%20de%20Armas%20de%20Cusco!5e0!3m2!1ses!2spe!4v1715628169999!5m2!1ses!2spe";
