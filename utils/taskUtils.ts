import { Theme } from '../constants/colors';
import { Priority, TaskStatus } from '../store/appstore';

export function priorityColor(priority: Priority, c: Theme['colors']) {
  switch (priority) {
    case 'High':   return { bg: c.pinkBg,  fg: c.pinkFg };
    case 'Medium': return { bg: c.amberBg, fg: c.amberFg };
    case 'Low':    return { bg: c.mintBg,  fg: c.mintFg };
  }
}

export function statusColor(status: TaskStatus, c: Theme['colors']) {
  switch (status) {
    case 'In Process': return { bg: c.cyanBg,  fg: c.cyanFg };
    case 'Reviewing':  return { bg: c.lavBg,   fg: c.lavFg };
    case 'On Hold':    return { bg: c.amberBg, fg: c.amberFg };
    case 'Complete':   return { bg: c.mintBg,  fg: c.mintFg };
  }
}

export function statusCardColor(status: TaskStatus, c: Theme['colors']) {
  switch (status) {
    case 'In Process': return { bg: c.cyanBg,  fg: c.cyanFg };
    case 'Reviewing':  return { bg: c.lavBg,   fg: c.lavFg };
    case 'On Hold':    return { bg: c.amberBg, fg: c.amberFg };
    case 'Complete':   return { bg: c.mintBg,  fg: c.mintFg };
  }
}

export function dueDaysLabel(dueDate: string): string {
  const diff = Math.ceil((new Date(dueDate).getTime() - Date.now()) / 86400000);
  if (diff < 0) return 'Overdue';
  if (diff === 0) return 'Due today';
  return `${diff} day${diff !== 1 ? 's' : ''}`;
}

export function progressOf(checklist: { completed: boolean }[]): number {
  if (!checklist.length) return 0;
  return Math.round((checklist.filter((c) => c.completed).length / checklist.length) * 100);
}

export const ALL_STATUSES: TaskStatus[] = ['In Process', 'Reviewing', 'On Hold', 'Complete'];
export const ALL_PRIORITIES: Priority[] = ['High', 'Medium', 'Low'];