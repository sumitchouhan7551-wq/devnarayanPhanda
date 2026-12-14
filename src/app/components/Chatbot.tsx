import { useState, useRef, useEffect } from 'react';
import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { MessageCircle, X, Send, ArrowRight, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { type Bi } from '../data';
import { useAartiSchedule, type AartiItem } from '../useSettings';
import { useUpcomingEvents } from '../useEvents';
import { useLang, type Lang } from '../i18n';

type Action = { label: Bi; id?: string; href?: string };
type Reply = { text: string; actions?: Action[] };
type Msg = { from: 'bot' | 'user'; text: string; actions?: Action[]; lang: Lang };
type Ev = { title: Bi; place: Bi; date: string };

const MAPS = 'https://maps.app.goo.gl/j3Fm6bqbEneb9dia7';
const PHONE = '+91 93998 63108';

const pick = (lang: Lang, hi: string, en: string) => (lang === 'hi' ? hi : en);

function nextEvent(events: Ev[]) {
  const now = Date.now();
  return events
    .map((e) => ({ ...e, ts: new Date(e.date).getTime() }))
    .filter((e) => e.ts > now)
    .sort((a, b) => a.ts - b.ts)[0];
}

type Intent = { keys: string[]; weight?: number; answer: (lang: Lang, events: Ev[], schedule: AartiItem[]) => Reply };

const intents: Intent[] = [
  {
    keys: ['दर्शन', 'खुला', 'बंद', 'समय', 'darshan', 'timing', 'timings', 'time', 'open', 'hours', 'samay'],
    answer: (l) => ({
      text: pick(
        l,
        'दर्शन समय: प्रातः 6:00 बजे से रात्रि 10:00 बजे तक, सभी दिन खुला रहता है। 🙏',
        'Darshan timings: 6:00 AM to 10:00 PM, open all days. 🙏',
      ),
    }),
  },
  {
    keys: ['आरती', 'आरति', 'aarti', 'arti', 'समय', 'time', 'timing', 'timings'],
    answer: (l, _events, schedule) => ({
      text:
        pick(l, 'आरती का समय:\n', 'Aarti timings:\n') +
        schedule.map((a) => `• ${a.name[l]}: ${a.time[l]}`).join('\n'),
      actions: [{ label: { hi: 'आरती पढ़ें', en: 'Read the aarti' }, id: 'aarti' }],
    }),
  },
  {
    keys: ['आरती', 'aarti', 'पाठ', 'पढ़ें', 'lyrics', 'text', 'words', 'read'],
    answer: (l) => ({
      text: pick(
        l,
        'श्री देवनारायण जी की पूरी आरती "आरती" पेज पर उपलब्ध है।',
        'The full Aarti of Shri Devnarayan Ji is available on the Aarti page.',
      ),
      actions: [{ label: { hi: 'आरती खोलें', en: 'Open Aarti' }, id: 'aarti' }],
    }),
  },
  {
    keys: ['पता', 'कहाँ', 'कहां', 'स्थान', 'रास्ता', 'पहुंच', 'पहुँच', 'मैप', 'नक्शा', 'location', 'address', 'map', 'where', 'directions', 'reach', 'pata', 'kahan'],
    answer: (l) => ({
      text: pick(
        l,
        'देवनारायण मंदिर, हरि हर नगर, फंदा कला, भोपाल (म.प्र.)।',
        'Devnarayan Temple, Hari Har Nagar, Phanda Kala, Bhopal (M.P.).',
      ),
      actions: [
        { label: { hi: 'Google Maps खोलें', en: 'Open Google Maps' }, href: MAPS },
        { label: { hi: 'स्थान पेज', en: 'Location page' }, id: 'location' },
      ],
    }),
  },
  {
    keys: ['फोन', 'नंबर', 'संपर्क', 'ईमेल', 'व्हाट्सएप', 'contact', 'phone', 'call', 'email', 'whatsapp', 'number', 'mobile'],
    answer: (l) => ({
      text: pick(
        l,
        `फोन: ${PHONE}, +91 79744 67551\nईमेल और WhatsApp ग्रुप का लिंक "संपर्क" पेज पर है।`,
        `Phone: ${PHONE}, +91 79744 67551\nThe email and WhatsApp group link are on the Contact page.`,
      ),
      actions: [
        { label: { hi: 'अभी कॉल करें', en: 'Call now' }, href: 'tel:+919399863108' },
        { label: { hi: 'संपर्क पेज', en: 'Contact page' }, id: 'contact' },
      ],
    }),
  },
  {
    keys: ['आगामी', 'अगला', 'अगले', 'upcoming', 'next', 'countdown', 'आयोजन', 'कार्यक्रम',
