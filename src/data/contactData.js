import { FaLinkedin, FaGithub, FaEnvelope, FaInstagram, FaPhone } from 'react-icons/fa';
import { createElement } from 'react';

// The handset facing the other way
const PhoneMirrored = (props) => createElement(FaPhone, { ...props, style: { transform: 'scaleX(-1)' } });

// Shared by the About > Contact tab and the pause menu.
export const CONTACTS = [
    { Icon: FaLinkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/shaunakkarve/' },
    { Icon: FaGithub, label: 'GitHub', href: 'https://github.com/shauncode24' },
    { Icon: FaInstagram, label: 'Instagram', href: 'https://www.instagram.com/shaunak_2005/' },
    { Icon: FaEnvelope, label: 'Email', href: 'mailto:shaunakk05@gmail.com' },
    { Icon: PhoneMirrored, label: 'Phone', href: 'tel:+919152080687' },
];
