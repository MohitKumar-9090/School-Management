import { useState, useEffect } from 'react';
import { collection, getDocs, doc, getDoc, query, orderBy, addDoc, serverTimestamp } from 'firebase/firestore';
import DashboardLayout from '../layout/DashboardLayout';
import HeaderCard from '../components/HeaderCard';
import Card from '../components/Card';
import StudentTable from '../components/StudentTable';
import AttendanceTable from '../components/AttendanceTable';
import MarksForm from '../components/MarksForm';
import NoticeManager from '../components/NoticeManager';
import { db } from '../firebase';
import useSchoolInfo from '../hooks/useSchoolInfo';

const TeacherDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [studentsData, setStudentsData] = useState([]);
  const [notices, setNotices] = useState([]);
  const [teacherAssignments, setTeacherAssignments] = useState([]);
  const [teacherName, setTeacherName] = useState('');
  const [teacherProfile, setTeacherProfile] = useState(null);
  const [myClassStudents, setMyClassStudents] = useState([]);
  const [isClassAdmin, setIsClassAdmin] = useState(false);
  const [newClassStudent, setNewClassStudent] = useState({ name: '', rollNo: '', className: '', contact: '' });
  const { schoolInfo } = useSchoolInfo();

  useEffect(() => {
    const students = [
      { id: 1, rollNo: '2026001', name: 'Rahul Kumar', class: '10-A', contact: '9876543210' },
      { id: 2, rollNo: '2026002', name: 'Priya Sharma', class: '10-A', contact: '9876543211' },
      { id: 3, rollNo: '2026003', name: 'Amit Singh', class: '10-A', contact: '9876543212' },
      { id: 4, rollNo: '2026004', name: 'Neha Gupta', class: '10-A', contact: '9876543213' },
      { id: 5, rollNo: '2026005', name: 'Vikram Yadav', class: '10-A', contact: '9876543214' },
    ];
    setStudentsData(students);

    const initialNotices = [
      {
        id: 1,
        title: 'Staff Meeting',
        date: '2026-02-10',
        content: 'Monthly staff meeting on February 15, 2026 at 10 AM.',
      },
    ];
    setNotices(initialNotices);
  }, []);

  useEffect(() => {
    const loadAssignments = async () => {
      const email = localStorage.getItem('userEmail') || '';
      let resolvedName = (localStorage.getItem('userName') || '').trim();
      let teacherInfo = null;

      if (!resolvedName && email) {
        try {
          const userSnap = await getDoc(doc(db, 'users', email));
          if (userSnap.exists()) {
            resolvedName = (userSnap.data()?.fullName || '').trim();
          }
        } catch (err) {
          // ignore user lookup failure
        }
      }

      setTeacherName(resolvedName);

      try {
        if (email) {
          const teachersSnap = await getDocs(collection(db, 'teachers'));
          const teacherMatch = teachersSnap.docs
            .map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }))
            .find((t) => String(t.email || '').toLowerCase() === email.toLowerCase());
          if (teacherMatch) {
            teacherInfo = teacherMatch;
          }
        }

        if (!teacherInfo && resolvedName) {
          const teachersSnap = await getDocs(collection(db, 'teachers'));
          const teacherMatch = teachersSnap.docs
            .map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }))
            .find((t) => String(t.name || '').toLowerCase() === resolvedName.toLowerCase());
          if (teacherMatch) {
            teacherInfo = teacherMatch;
          }
        }
        setTeacherProfile(teacherInfo);

        const assignmentQuery = query(collection(db, 'teacherAssignments'), orderBy('createdAt', 'desc'));
        const assignmentSnap = await getDocs(assignmentQuery);
        const allAssignments = assignmentSnap.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
        if (!resolvedName) {
          setTeacherAssignments(allAssignments);
          return;
        }
        const filtered = allAssignments.filter((record) =>
          String(record.teacherName || '').toLowerCase() === resolvedName.toLowerCase()
        );
        setTeacherAssignments(filtered);
        setIsClassAdmin(filtered.some((record) => record.isClassAdmin));
      } catch (err) {
        // ignore Firestore load failure
      }
    };

    loadAssignments();
  }, []);

  useEffect(() => {
    const loadMyStudents = async () => {
      const email = localStorage.getItem('userEmail') || '';
      try {
        const studentsSnap = await getDocs(collection(db, 'students'));
        const allStudents = studentsSnap.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
        if (!email) {
          setMyClassStudents([]);
          return;
        }
        const filtered = allStudents.filter(
          (student) => String(student.createdBy || '').toLowerCase() === email.toLowerCase()
        );
        setMyClassStudents(filtered);
      } catch (err) {
        // ignore Firestore load failure
      }
    };
    loadMyStudents();
  }, []);

  const handleAddClassStudent = async () => {
    const email = localStorage.getItem('userEmail') || '';
    if (!isClassAdmin) return;
    if (!newClassStudent.name || !newClassStudent.rollNo || !newClassStudent.className || !newClassStudent.contact) {
      return;
    }
    const record = {
      name: newClassStudent.name,
      rollNo: newClassStudent.rollNo,
      class: newClassStudent.className,
      contact: newClassStudent.contact,
      createdBy: email,
      createdAt: serverTimestamp(),
    };
    try {
      const ref = await addDoc(collection(db, 'students'), record);
      setMyClassStudents([{ id: ref.id, ...record }, ...myClassStudents]);
      setNewClassStudent({ name: '', rollNo: '', className: '', contact: '' });
    } catch (err) {
      // ignore Firestore save failure
    }
  };

  const handleSaveAttendance = (attendance) => {
    localStorage.setItem('attendance_' + new Date().toDateString(), JSON.stringify(attendance));
  };

  const handleSaveMarks = (marksData) => {
    localStorage.setItem('marks_' + marksData.subject, JSON.stringify(marksData.marks));
  };

  const handleAddNotice = (notice) => {
    setNotices([...notices, notice]);
    localStorage.setItem('teacher_notices', JSON.stringify([...notices, notice]));
  };

  const handleDeleteNotice = (id) => {
    const updatedNotices = notices.filter((n) => n.id !== id);
    setNotices(updatedNotices);
    localStorage.setItem('teacher_notices', JSON.stringify(updatedNotices));
  };

  const renderDashboard = () => {
    const totalStudents = studentsData.length;
    const presentToday = Math.floor(totalStudents * 0.9);
    const absentToday = totalStudents - presentToday;

    return (
      <div>
        <h2 style={styles.pageTitle}>Teacher Dashboard</h2>
        <div style={styles.cardGrid}>
          <HeaderCard title="Total Students" value={totalStudents} icon="👥" color="#28a745" />
          <HeaderCard title="Present Today" value={presentToday} icon="✅" color="#17a2b8" />
          <HeaderCard title="Absent Today" value={absentToday} icon="❌" color="#dc3545" />
        </div>
        <Card title="Class Statistics">
          <p style={styles.infoText}>Class: 10-A</p>
          <p style={styles.infoText}>Total Students: {totalStudents}</p>
          <p style={styles.infoText}>Average Attendance: 90%</p>
          <p style={styles.infoText}>Last Updated: {new Date().toLocaleDateString()}</p>
        </Card>
        <Card title="School Information">
          <p style={styles.infoText}>School Name: {schoolInfo.schoolName}</p>
          <p style={styles.infoText}>Academic Year: {schoolInfo.academicYear}</p>
          <p style={styles.infoText}>Working Days: {schoolInfo.workingDays}</p>
          <p style={styles.infoText}>Timings: {schoolInfo.timings}</p>
        </Card>
      </div>
    );
  };

  const renderStudents = () => (
    <div>
      <h2 style={styles.pageTitle}>Student Management</h2>
      <Card title="All Students">
        <StudentTable students={studentsData} />
      </Card>
    </div>
  );

  const renderAttendance = () => (
    <div>
      <h2 style={styles.pageTitle}>Mark Attendance</h2>
      <Card title="Today's Attendance - Class 10-A">
        <AttendanceTable students={studentsData} onSave={handleSaveAttendance} />
      </Card>
    </div>
  );

  const renderMarks = () => (
    <div>
      <h2 style={styles.pageTitle}>Marks Entry</h2>
      <Card title="Enter Student Marks">
        <MarksForm students={studentsData} onSave={handleSaveMarks} />
      </Card>
    </div>
  );

  const renderClasses = () => (
    <div>
      <h2 style={styles.pageTitle}>Assigned Classes</h2>
      <Card title="Your Class Assignments">
        {teacherAssignments.length === 0 ? (
          <p style={styles.infoText}>
            No class assignments found{teacherName ? ` for ${teacherName}` : ''}.
          </p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr style={styles.headerRow}>
                <th style={styles.headerCell}>Class</th>
                <th style={styles.headerCell}>Subject</th>
                <th style={styles.headerCell}>Emp ID</th>
              </tr>
            </thead>
            <tbody>
              {teacherAssignments.map((record) => (
                <tr key={record.id} style={styles.dataRow}>
                  <td style={styles.dataCell}>{record.className}</td>
                  <td style={styles.dataCell}>{record.subject}</td>
                  <td style={styles.dataCell}>{record.empId}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );

  const renderMyClassStudents = () => (
    <div>
      <h2 style={styles.pageTitle}>My Class Students</h2>
      {!isClassAdmin && (
        <Card title="Access Restricted">
          <p style={styles.infoText}>
            You are not marked as Class Admin. Please contact the Principal for access.
          </p>
        </Card>
      )}
      {isClassAdmin && (
        <Card title="Add Student to My Class">
        <div style={styles.formGrid}>
          <input
            type="text"
            placeholder="Student Name"
            style={styles.input}
            value={newClassStudent.name}
            onChange={(e) => setNewClassStudent({ ...newClassStudent, name: e.target.value })}
          />
          <input
            type="text"
            placeholder="Roll No"
            style={styles.input}
            value={newClassStudent.rollNo}
            onChange={(e) => setNewClassStudent({ ...newClassStudent, rollNo: e.target.value })}
          />
          <input
            type="text"
            placeholder="Class (e.g. 10-A)"
            style={styles.input}
            value={newClassStudent.className}
            onChange={(e) => setNewClassStudent({ ...newClassStudent, className: e.target.value })}
          />
          <input
            type="text"
            placeholder="Contact"
            style={styles.input}
            value={newClassStudent.contact}
            onChange={(e) => setNewClassStudent({ ...newClassStudent, contact: e.target.value })}
          />
        </div>
        <button style={styles.submitBtn} onClick={handleAddClassStudent}>
          Add Student
        </button>
        </Card>
      )}
      <Card title="My Students List">
        {myClassStudents.length === 0 ? (
          <p style={styles.infoText}>No students added yet.</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr style={styles.headerRow}>
                <th style={styles.headerCell}>Roll No</th>
                <th style={styles.headerCell}>Name</th>
                <th style={styles.headerCell}>Class</th>
                <th style={styles.headerCell}>Contact</th>
              </tr>
            </thead>
            <tbody>
              {myClassStudents.map((student) => (
                <tr key={student.id} style={styles.dataRow}>
                  <td style={styles.dataCell}>{student.rollNo}</td>
                  <td style={styles.dataCell}>{student.name}</td>
                  <td style={styles.dataCell}>{student.class}</td>
                  <td style={styles.dataCell}>{student.contact}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );

  const renderNotices = () => (
    <div>
      <h2 style={styles.pageTitle}>Notice Management</h2>
      <NoticeManager notices={notices} onAdd={handleAddNotice} onDelete={handleDeleteNotice} />
    </div>
  );

  const renderProfile = () => (
    <div>
      <h2 style={styles.pageTitle}>Teacher Profile</h2>
      <Card title="Personal Information">
        <div style={styles.profileGrid}>
          <div style={styles.profileItem}>
            <strong>Name:</strong> {teacherProfile?.name || teacherName || '—'}
          </div>
          <div style={styles.profileItem}>
            <strong>Employee ID:</strong> {teacherProfile?.empId || '—'}
          </div>
          <div style={styles.profileItem}>
            <strong>Subject:</strong> {teacherProfile?.subject || '—'}
          </div>
          <div style={styles.profileItem}>
            <strong>Email:</strong> {teacherProfile?.email || localStorage.getItem('userEmail')}
          </div>
          <div style={styles.profileItem}>
            <strong>Contact:</strong> {teacherProfile?.contact || '—'}
          </div>
          <div style={styles.profileItem}>
            <strong>Qualification:</strong> {teacherProfile?.qualification || '—'}
          </div>
          <div style={styles.profileItem}>
            <strong>Experience:</strong> {teacherProfile?.experience || '—'}
          </div>
          <div style={styles.profileItem}>
            <strong>Joining Date:</strong> {teacherProfile?.joiningDate || '—'}
          </div>
        </div>
      </Card>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return renderDashboard();
      case 'students':
        return renderStudents();
      case 'my-students':
        return renderMyClassStudents();
      case 'classes':
        return renderClasses();
      case 'attendance':
        return renderAttendance();
      case 'marks':
        return renderMarks();
      case 'notices':
        return renderNotices();
      case 'profile':
        return renderProfile();
      default:
        return renderDashboard();
    }
  };

  return (
    <DashboardLayout userRole="teacher" activeMenu={activeTab} onMenuSelect={setActiveTab}>
      <div style={styles.tabButtons}>
        <button
          style={activeTab === 'dashboard' ? styles.activeTabBtn : styles.tabBtn}
          onClick={() => setActiveTab('dashboard')}
        >
          Dashboard
        </button>
        <button
          style={activeTab === 'students' ? styles.activeTabBtn : styles.tabBtn}
          onClick={() => setActiveTab('students')}
        >
          Students
        </button>
        <button
          style={activeTab === 'my-students' ? styles.activeTabBtn : styles.tabBtn}
          onClick={() => setActiveTab('my-students')}
        >
          My Class
        </button>
        <button
          style={activeTab === 'classes' ? styles.activeTabBtn : styles.tabBtn}
          onClick={() => setActiveTab('classes')}
        >
          Classes
        </button>
        <button
          style={activeTab === 'attendance' ? styles.activeTabBtn : styles.tabBtn}
          onClick={() => setActiveTab('attendance')}
        >
          Attendance
        </button>
        <button
          style={activeTab === 'marks' ? styles.activeTabBtn : styles.tabBtn}
          onClick={() => setActiveTab('marks')}
        >
          Marks
        </button>
        <button
          style={activeTab === 'notices' ? styles.activeTabBtn : styles.tabBtn}
          onClick={() => setActiveTab('notices')}
        >
          Notices
        </button>
        <button
          style={activeTab === 'profile' ? styles.activeTabBtn : styles.tabBtn}
          onClick={() => setActiveTab('profile')}
        >
          Profile
        </button>
      </div>
      {renderContent()}
    </DashboardLayout>
  );
};

const styles = {
  pageTitle: {
    fontSize: '28px',
    fontWeight: '700',
    color: '#333',
    marginBottom: '25px',
  },
  cardGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '25px',
  },
  infoText: {
    fontSize: '16px',
    color: '#555',
    marginBottom: '10px',
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '15px',
    marginBottom: '20px',
  },
  input: {
    padding: '12px',
    fontSize: '14px',
    border: '1px solid #ddd',
    borderRadius: '5px',
  },
  submitBtn: {
    padding: '12px 30px',
    background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '600',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    background: '#fff',
  },
  headerRow: {
    background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
  },
  headerCell: {
    padding: '12px',
    textAlign: 'left',
    color: '#fff',
    fontWeight: '600',
    fontSize: '14px',
  },
  dataRow: {
    borderBottom: '1px solid #e0e0e0',
  },
  dataCell: {
    padding: '12px',
    fontSize: '14px',
    color: '#555',
  },
  profileGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '15px',
  },
  profileItem: {
    fontSize: '15px',
    color: '#555',
    padding: '10px',
    background: '#f9fafb',
    borderRadius: '6px',
  },
  tabButtons: {
    display: 'flex',
    gap: '10px',
    marginBottom: '25px',
    flexWrap: 'wrap',
  },
  tabBtn: {
    padding: '10px 20px',
    background: '#fff',
    color: '#333',
    border: '1px solid #ddd',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '600',
  },
  activeTabBtn: {
    padding: '10px 20px',
    background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '600',
  },
};

export default TeacherDashboard;

