
export interface Student {
  id: string;
  name: string;
  phone: string;
}

export interface Fee {
  studentId: string;
  status: 'paid' | 'pending';
  updatedAt: string;
}

export interface Attendance {
  studentId: string;
  date: string;
  present: boolean;
}

export interface Homework {
  id: string;
  title: string;
  desc: string;
  createdAt: string;
}

export interface HwAssignment {
  homeworkId: string;
  studentId: string;
}

export interface Notification {
  id: string;
  studentId: string;
  type: 'fee' | 'homework' | 'system';
  message: string;
  createdAt: string;
}

export interface Message {
  id: string;
  studentId: string | null;
  fromAdmin: boolean;
  isGroup: boolean;
  senderName: string;
  content: string;
  createdAt: string;
}

export interface AppState {
  currentUser: { type: 'admin' | 'student'; id: string | null; name: string | null } | null;
  students: Student[];
  fees: Fee[];
  attendance: Attendance[];
  homework: Homework[];
  hwAssignments: HwAssignment[];
  notifications: Notification[];
  messages: Message[];
}
