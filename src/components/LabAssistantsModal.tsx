import { Clock, MessageCircle, UserRound } from 'lucide-react';
import type { LabSettings } from '../types';
import { Dialog } from './Dialog';
import { sanitizePhoneNumber } from '../lib/whatsapp';

export function LabAssistantsModal({ settings, onClose }: { settings: LabSettings; onClose: () => void }) {
  return <Dialog title="Tim laboratorium" onClose={onClose}>
    <div className="scroll stack">
      <div><h3>{settings.lab_name}</h3><p>{settings.department_name}<br />{settings.campus_name}</p></div>
      <div className="info"><UserRound /><div><h3>{settings.admin_name}</h3><p>Pranata Laboratorium Pendidikan</p></div></div>
      <div className="info"><Clock /><div><h3>Jam layanan</h3><p>{settings.operating_hours}</p></div></div>
    </div>
    <footer><a href={'https://wa.me/' + sanitizePhoneNumber(settings.whatsapp_number)} className="primary" target="_blank" rel="noreferrer"><MessageCircle />Hubungi pengelola</a></footer>
  </Dialog>;
}
