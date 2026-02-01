
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { AppState, Student, Fee, Attendance, Homework, HwAssignment, Notification, Message } from './types';

interface StoreContextType extends AppState {
  loginAdmin: (username: string) => boolean;
  loginStudent: (name: string, phone: string) => void;
  logout: () => void;
  addStudent: (name: string, phone: string) => void;
  deleteStudent: (id: string) => void;
  updateStudent: (id: string, name: string, phone: string) => void;
  toggleFee: (studentId: string) => void;
  saveAttendance: (batch: Attendance[]) => void;
  createHomework: (title: string, desc: string, studentIds: string[]) => void;
  sendMessage: (studentId: string | null, content: string, fromAdmin: boolean, isGroup: boolean) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem('nermarai_db');
    if (saved) return JSON.parse(saved);
    return {
      currentUser: null,
      students: [],
      fees: [],
      attendance: [],
      homework: [],
      hwAssignments: [],
      notifications: [],
      messages: []
    };
  });

  useEffect(() => {
    localStorage.setItem('nermarai_db', JSON.stringify(state));
  }, [state]);

  const loginAdmin = useCallback((username: string) => {
    // UPDATED ACCESS CODE: 12341234
    if (username === '12341234') {
      setState(prev => ({ ...prev, currentUser: { type: 'admin', id: 'admin', name: 'Admin' } }));
      return true;
    }
    return false;
  }, []);

  const loginStudent = useCallback((name: string, phone: string) => {
    setState(prev => {
      let student = prev.students.find(s => s.phone === phone);
      let updatedStudents = [...prev.students];
      let updatedFees = [...prev.fees];
      let updatedNotifications = [...prev.notifications];

      if (!student) {
        const newId = Math.random().toString(36).substr(2, 9);
        student = { id: newId, name, phone };
        updatedStudents.push(student);
        updatedFees.push({ studentId: newId, status: 'pending', updatedAt: new Date().toISOString() });
        updatedNotifications.unshift({
          id: Math.random().toString(36).substr(2, 9),
          studentId: newId,
          type: 'system',
          message: `Welcome to Nermarai Tuition, ${name}! You are now a registered member.`,
          createdAt: new Date().toISOString()
        });
      } else {
        updatedStudents = prev.students.map(s => s.id === student!.id ? { ...s, name } : s);
        student = { ...student, name };
      }

      return {
        ...prev,
        students: updatedStudents,
        fees: updatedFees,
        notifications: updatedNotifications,
        currentUser: { type: 'student', id: student.id, name: student.name }
      };
    });
  }, []);

  const logout = useCallback(() => {
    setState(prev => ({ ...prev, currentUser: null }));
  }, []);

  const addStudent = useCallback((name: string, phone: string) => {
    const id = Math.random().toString(36).substr(2, 9);
    const newStudent: Student = { id, name, phone };
    setState(prev => ({
      ...prev,
      students: [...prev.students, newStudent],
      fees: [...prev.fees, { studentId: id, status: 'pending', updatedAt: new Date().toISOString() }]
    }));
  }, []);

  const deleteStudent = useCallback((id: string) => {
    setState(prev => ({
      ...prev,
      students: prev.students.filter(s => s.id !== id),
      fees: prev.fees.filter(f => f.studentId !== id),
      attendance: prev.attendance.filter(a => a.studentId !== id),
      hwAssignments: prev.hwAssignments.filter(a => a.studentId !== id),
      notifications: prev.notifications.filter(n => n.studentId !== id),
      messages: prev.messages.filter(m => m.studentId !== id),
      currentUser: prev.currentUser?.id === id ? null : prev.currentUser
    }));
  }, []);

  const updateStudent = useCallback((id: string, name: string, phone: string) => {
    setState(prev => ({
      ...prev,
      students: prev.students.map(s => s.id === id ? { ...s, name, phone } : s)
    }));
  }, []);

  const toggleFee = useCallback((studentId: string) => {
    setState(prev => {
      const current = prev.fees.find(f => f.studentId === studentId);
      const newStatus = current?.status === 'paid' ? 'pending' : 'paid';
      const notification: Notification = {
        id: Math.random().toString(36).substr(2, 9),
        studentId,
        type: 'fee',
        message: `Your fee status has been updated to: ${newStatus.toUpperCase()}`,
        createdAt: new Date().toISOString()
      };
      return {
        ...prev,
        fees: prev.fees.map(f => f.studentId === studentId ? { ...f, status: newStatus as 'paid' | 'pending', updatedAt: new Date().toISOString() } : f),
        notifications: [notification, ...prev.notifications]
      };
    });
  }, []);

  const saveAttendance = useCallback((batch: Attendance[]) => {
    setState(prev => {
      const dates = Array.from(new Set(batch.map(b => b.date)));
      const filtered = prev.attendance.filter(a => !dates.includes(a.date));
      return { ...prev, attendance: [...filtered, ...batch] };
    });
  }, []);

  const createHomework = useCallback((title: string, desc: string, studentIds: string[]) => {
    const hwId = Math.random().toString(36).substr(2, 9);
    const newHw: Homework = { id: hwId, title, desc, createdAt: new Date().toISOString() };
    const assignments: HwAssignment[] = studentIds.map(sid => ({ homeworkId: hwId, studentId: sid }));
    const notifications: Notification[] = studentIds.map(sid => ({
      id: Math.random().toString(36).substr(2, 9),
      studentId: sid,
      type: 'homework',
      message: `New Homework: ${title}`,
      createdAt: new Date().toISOString()
    }));
    setState(prev => ({
      ...prev,
      homework: [newHw, ...prev.homework],
      hwAssignments: [...prev.hwAssignments, ...assignments],
      notifications: [...notifications, ...prev.notifications]
    }));
  }, []);

  const sendMessage = useCallback((studentId: string | null, content: string, fromAdmin: boolean, isGroup: boolean) => {
    setState(prev => {
      const msg: Message = {
        id: Math.random().toString(36).substr(2, 9),
        studentId,
        fromAdmin,
        isGroup,
        senderName: prev.currentUser?.name || 'Unknown',
        content,
        createdAt: new Date().toISOString()
      };
      return { ...prev, messages: [...prev.messages, msg] };
    });
  }, []);

  return (
    <StoreContext.Provider value={{
      ...state,
      loginAdmin,
      loginStudent,
      logout,
      addStudent,
      deleteStudent,
      updateStudent,
      toggleFee,
      saveAttendance,
      createHomework,
      sendMessage
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within a StoreProvider");
  return context;
};
