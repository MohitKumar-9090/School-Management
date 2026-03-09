import { useState, useEffect } from 'react';
import DashboardLayout from '../layout/DashboardLayout';
import HeaderCard from '../components/HeaderCard';
import Card from '../components/Card';
import Table from '../components/Table';
import NoticeManager from '../components/NoticeManager';
import { doc, getDoc, setDoc, updateDoc, serverTimestamp, collection, addDoc, getDocs, query, orderBy, deleteDoc, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [studentSubTab, setStudentSubTab] = useState('list');
  const [teacherSubTab, setTeacherSubTab] = useState('list');
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [notices, setNotices] = useState([]);
  const [newStudent, setNewStudent] = useState({ name: '', class: '', contact: '', monthlyFee: '' });
  const [newTeacher, setNewTeacher] = useState({ name: '', subject: '', contact: '', email: '', code: '' });
  const [studentSearch, setStudentSearch] = useState('');
  const [studentClassSearch, setStudentClassSearch] = useState('');
  const [studentRollSearch, setStudentRollSearch] = useState('');
  const [feeStudentId, setFeeStudentId] = useState('');
  const [feeMonth, setFeeMonth] = useState('');
  const [feeAmountValue, setFeeAmountValue] = useState('');
  const [feeStatus, setFeeStatus] = useState('paid');
  const [feeRecords, setFeeRecords] = useState([]);
  const [salaryTeacherId, setSalaryTeacherId] = useState('');
  const [salaryMonth, setSalaryMonth] = useState('');
  const [salaryAmount, setSalaryAmount] = useState('');
  const [salaryStatus, setSalaryStatus] = useState('paid');
  const [salaryNote, setSalaryNote] = useState('');
  const [salaryRecords, setSalaryRecords] = useState([]);
  const [feeFilterMonth, setFeeFilterMonth] = useState('');
  const [feeFilterClass, setFeeFilterClass] = useState('');
  const [feeFilterStatus, setFeeFilterStatus] = useState('');
  const [editingFeeId, setEditingFeeId] = useState('');
  const [editingFeeMonth, setEditingFeeMonth] = useState('');
  const [editingFeeAmount, setEditingFeeAmount] = useState('');
  const [editingFeeStatus, setEditingFeeStatus] = useState('paid');
  const [salaryFilterMonth, setSalaryFilterMonth] = useState('');
  const [salaryFilterStatus, setSalaryFilterStatus] = useState('');
  const [salaryFilterTeacher, setSalaryFilterTeacher] = useState('');
  const [editingSalaryId, setEditingSalaryId] = useState('');
  const [editingSalaryMonth, setEditingSalaryMonth] = useState('');
  const [editingSalaryAmount, setEditingSalaryAmount] = useState('');
  const [editingSalaryStatus, setEditingSalaryStatus] = useState('paid');
  const [editingSalaryNote, setEditingSalaryNote] = useState('');
  const [assignmentTeacherId, setAssignmentTeacherId] = useState('');
  const [assignmentClass, setAssignmentClass] = useState('');
  const [assignmentSubject, setAssignmentSubject] = useState('');
  const [assignmentIsAdmin, setAssignmentIsAdmin] = useState(false);
  const [teacherAssignments, setTeacherAssignments] = useState([]);
  const [settingsForm, setSettingsForm] = useState({
    schoolName: 'SP Anglo Academy',
    academicYear: '2025-2026',
    workingDays: 'Monday - Saturday',
    timings: '8:00 AM - 2:00 PM',
  });
  const [feeItems, setFeeItems] = useState([]);
  const [feeType, setFeeType] = useState('add');
  const [feeAmount, setFeeAmount] = useState('');
  const [feeNote, setFeeNote] = useState('');
  const [savingSettings, setSavingSettings] = useState(false);
  const [calcA, setCalcA] = useState('');
  const [calcB, setCalcB] = useState('');
  const [calcOp, setCalcOp] = useState('+');
  const [calcResult, setCalcResult] = useState('');

  useEffect(() => {
    const loadPeople = async () => {
      try {
        const studentsSnap = await getDocs(collection(db, 'students'));
        setStudents(
          studentsSnap.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }))
        );
      } catch (err) {
        // ignore Firestore load failure
      }

      try {
        const teachersSnap = await getDocs(collection(db, 'teachers'));
        setTeachers(
          teachersSnap.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }))
        );
      } catch (err) {
        // ignore Firestore load failure
      }

      const initialNotices = [
        {
          id: 1,
          title: 'School Reopening',
          date: '2026-02-01',
          content: 'School will reopen on February 5, 2026 after winter break.',
        },
      ];
      setNotices(initialNotices);
    };

    loadPeople();
  }, []);

  useEffect(() => {
    const loadFinanceData = async () => {
      try {
        const feeQuery = query(collection(db, 'studentFees'), orderBy('createdAt', 'desc'));
        const feeSnap = await getDocs(feeQuery);
        setFeeRecords(feeSnap.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() })));
      } catch (err) {
        // ignore Firestore load failure
      }

      try {
        const salaryQuery = query(collection(db, 'teacherSalaries'), orderBy('createdAt', 'desc'));
        const salarySnap = await getDocs(salaryQuery);
        setSalaryRecords(salarySnap.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() })));
      } catch (err) {
        // ignore Firestore load failure
      }

      try {
        const assignmentQuery = query(collection(db, 'teacherAssignments'), orderBy('createdAt', 'desc'));
        const assignmentSnap = await getDocs(assignmentQuery);
        setTeacherAssignments(assignmentSnap.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() })));
      } catch (err) {
        // ignore Firestore load failure
      }
    };

    loadFinanceData();
  }, []);

  useEffect(() => {
    const ref = doc(db, 'adminSettings', 'main');
    const unsubscribe = onSnapshot(
      ref,
      (snap) => {
        if (snap.exists()) {
          const data = snap.data();
          if (data.schoolInfo) {
            setSettingsForm({
              schoolName: data.schoolInfo.schoolName || 'SP Anglo Academy',
              academicYear: data.schoolInfo.academicYear || '2025-2026',
              workingDays: data.schoolInfo.workingDays || 'Monday - Saturday',
              timings: data.schoolInfo.timings || '8:00 AM - 2:00 PM',
            });
          }
          if (Array.isArray(data.feeItems)) {
            setFeeItems(data.feeItems);
          }
        }
      },
      () => {
        // keep local defaults if Firestore fails
      }
    );
    return () => unsubscribe();
  }, []);

  const generateTeacherCode = () => {
    return 'TEACHER' + Math.random().toString(36).substring(2, 8).toUpperCase();
  };

  const handleAddStudent = async () => {
    if (newStudent.name && newStudent.class && newStudent.contact && newStudent.monthlyFee) {
      const rollNo = '2026' + String(Math.floor(1000 + Math.random() * 9000));
      const student = {
        rollNo,
        name: newStudent.name,
        class: newStudent.class,
        contact: newStudent.contact,
        feesPaid: 0,
        monthlyFee: parseInt(newStudent.monthlyFee),
        createdAt: serverTimestamp(),
      };
      try {
        const ref = await addDoc(collection(db, 'students'), student);
        setStudents([...students, { id: ref.id, ...student }]);
        setNewStudent({ name: '', class: '', contact: '', monthlyFee: '' });
        alert('Student added successfully!');
      } catch (err) {
        alert('Unable to add student.');
      }
    }
  };

  const saveTeacherCode = async (code, teacherName, teacherId, empId) => {
    const ref = doc(db, 'teacherCodes', code);
    await setDoc(
      ref,
      {
        code,
        teacherName,
        teacherId,
        empId,
        active: true,
        used: false,
        createdAt: serverTimestamp(),
      },
      { merge: true }
    );
  };

  const handleAddTeacher = async () => {
    if (newTeacher.name && newTeacher.subject && newTeacher.contact && newTeacher.email) {
      const finalCode = newTeacher.code || generateTeacherCode();
      const empId = 'TEACH' + String(100 + Math.floor(Math.random() * 900));
      const teacher = {
        empId,
        name: newTeacher.name,
        subject: newTeacher.subject,
        contact: newTeacher.contact,
        email: newTeacher.email,
        status: 'Active',
        code: finalCode,
        createdAt: serverTimestamp(),
      };
      try {
        const ref = await addDoc(collection(db, 'teachers'), teacher);
        const teacherWithId = { id: ref.id, ...teacher };
        setTeachers([...teachers, teacherWithId]);
        setNewTeacher({ name: '', subject: '', contact: '', email: '', code: '' });
        await saveTeacherCode(finalCode, newTeacher.name, ref.id, empId);
        alert('Teacher added successfully! Code: ' + finalCode);
      } catch (err) {
        alert('Unable to add teacher.');
      }
    }
  };

  const handleDeleteStudent = async (id) => {
    try {
      await deleteDoc(doc(db, 'students', String(id)));
      setStudents(students.filter((s) => s.id !== id));
    } catch (err) {
      alert('Unable to delete student.');
    }
  };

  const handleDeleteTeacher = async (id) => {
    try {
      await deleteDoc(doc(db, 'teachers', String(id)));
      setTeachers(teachers.filter((t) => t.id !== id));
    } catch (err) {
      alert('Unable to delete teacher.');
    }
  };

  const handleAddFeeRecord = async () => {
    const selectedStudent = students.find((s) => String(s.id) === String(feeStudentId));
    if (!selectedStudent || !feeMonth || !feeAmountValue) return;

    const record = {
      studentId: selectedStudent.id,
      studentName: selectedStudent.name,
      rollNo: selectedStudent.rollNo,
      className: selectedStudent.class,
      month: feeMonth,
      amount: Number(feeAmountValue),
      status: feeStatus,
      createdAt: serverTimestamp(),
    };

    try {
      const ref = await addDoc(collection(db, 'studentFees'), record);
      setFeeRecords([{ id: ref.id, ...record }, ...feeRecords]);
      setFeeStudentId('');
      setFeeMonth('');
      setFeeAmountValue('');
      setFeeStatus('paid');
    } catch (err) {
      alert('Unable to save fee record.');
    }
  };

  const handleAddSalaryRecord = async () => {
    const selectedTeacher = teachers.find((t) => String(t.id) === String(salaryTeacherId));
    if (!selectedTeacher || !salaryMonth || !salaryAmount) return;

    const record = {
      teacherId: selectedTeacher.id,
      teacherName: selectedTeacher.name,
      subject: selectedTeacher.subject,
      empId: selectedTeacher.empId,
      month: salaryMonth,
      amount: Number(salaryAmount),
      status: salaryStatus,
      note: salaryNote || '',
      createdAt: serverTimestamp(),
    };

    try {
      const ref = await addDoc(collection(db, 'teacherSalaries'), record);
      setSalaryRecords([{ id: ref.id, ...record }, ...salaryRecords]);
      setSalaryTeacherId('');
      setSalaryMonth('');
      setSalaryAmount('');
      setSalaryStatus('paid');
      setSalaryNote('');
    } catch (err) {
      alert('Unable to save salary record.');
    }
  };

  const handleDeleteFeeRecord = async (recordId) => {
    try {
      await deleteDoc(doc(db, 'studentFees', recordId));
      setFeeRecords(feeRecords.filter((record) => record.id !== recordId));
    } catch (err) {
      alert('Unable to delete fee record.');
    }
  };

  const handleEditFeeRecord = (record) => {
    setEditingFeeId(record.id);
    setEditingFeeMonth(record.month || '');
    setEditingFeeAmount(String(record.amount ?? ''));
    setEditingFeeStatus(record.status || 'paid');
  };

  const handleUpdateFeeRecord = async () => {
    if (!editingFeeId) return;
    try {
      await updateDoc(doc(db, 'studentFees', editingFeeId), {
        month: editingFeeMonth,
        amount: Number(editingFeeAmount),
        status: editingFeeStatus,
        updatedAt: serverTimestamp(),
      });
      setFeeRecords(
        feeRecords.map((record) =>
          record.id === editingFeeId
            ? { ...record, month: editingFeeMonth, amount: Number(editingFeeAmount), status: editingFeeStatus }
            : record
        )
      );
      setEditingFeeId('');
      setEditingFeeMonth('');
      setEditingFeeAmount('');
      setEditingFeeStatus('paid');
    } catch (err) {
      alert('Unable to update fee record.');
    }
  };

  const handleDeleteSalaryRecord = async (recordId) => {
    try {
      await deleteDoc(doc(db, 'teacherSalaries', recordId));
      setSalaryRecords(salaryRecords.filter((record) => record.id !== recordId));
    } catch (err) {
      alert('Unable to delete salary record.');
    }
  };

  const handleEditSalaryRecord = (record) => {
    setEditingSalaryId(record.id);
    setEditingSalaryMonth(record.month || '');
    setEditingSalaryAmount(String(record.amount ?? ''));
    setEditingSalaryStatus(record.status || 'paid');
    setEditingSalaryNote(record.note || '');
  };

  const handleUpdateSalaryRecord = async () => {
    if (!editingSalaryId) return;
    try {
      await updateDoc(doc(db, 'teacherSalaries', editingSalaryId), {
        month: editingSalaryMonth,
        amount: Number(editingSalaryAmount),
        status: editingSalaryStatus,
        note: editingSalaryNote,
        updatedAt: serverTimestamp(),
      });
      setSalaryRecords(
        salaryRecords.map((record) =>
          record.id === editingSalaryId
            ? {
                ...record,
                month: editingSalaryMonth,
                amount: Number(editingSalaryAmount),
                status: editingSalaryStatus,
                note: editingSalaryNote,
              }
            : record
        )
      );
      setEditingSalaryId('');
      setEditingSalaryMonth('');
      setEditingSalaryAmount('');
      setEditingSalaryStatus('paid');
      setEditingSalaryNote('');
    } catch (err) {
      alert('Unable to update salary record.');
    }
  };

  const downloadCsv = (filename, rows) => {
    const csv = rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const handleExportFeesCsv = (records) => {
    const rows = [
      ['Roll No', 'Student', 'Class', 'Month', 'Amount', 'Status'],
      ...records.map((r) => [r.rollNo, r.studentName, r.className, r.month, r.amount, r.status]),
    ];
    downloadCsv('student-fees.csv', rows);
  };

  const handleExportSalaryCsv = (records) => {
    const rows = [
      ['Emp ID', 'Teacher', 'Month', 'Amount', 'Status', 'Note'],
      ...records.map((r) => [r.empId, r.teacherName, r.month, r.amount, r.status, r.note]),
    ];
    downloadCsv('teacher-salary.csv', rows);
  };

  const handlePrintRecords = () => {
    window.print();
  };

  const handleAddAssignment = async () => {
    const selectedTeacher = teachers.find((t) => String(t.id) === String(assignmentTeacherId));
    if (!selectedTeacher || !assignmentClass || !assignmentSubject) return;

    const record = {
      teacherId: selectedTeacher.id,
      teacherName: selectedTeacher.name,
      empId: selectedTeacher.empId,
      className: assignmentClass,
      subject: assignmentSubject,
      isClassAdmin: assignmentIsAdmin,
      createdAt: serverTimestamp(),
    };

    try {
      const ref = await addDoc(collection(db, 'teacherAssignments'), record);
      setTeacherAssignments([{ id: ref.id, ...record }, ...teacherAssignments]);
      setAssignmentTeacherId('');
      setAssignmentClass('');
      setAssignmentSubject('');
      setAssignmentIsAdmin(false);
    } catch (err) {
      alert('Unable to save assignment.');
    }
  };

  const handleDeleteAssignment = async (recordId) => {
    try {
      await deleteDoc(doc(db, 'teacherAssignments', recordId));
      setTeacherAssignments(teacherAssignments.filter((record) => record.id !== recordId));
    } catch (err) {
      alert('Unable to delete assignment.');
    }
  };

  const handleSaveSchoolInfo = async () => {
    try {
      setSavingSettings(true);
      const ref = doc(db, 'adminSettings', 'main');
      await setDoc(
        ref,
        {
          schoolInfo: { ...settingsForm },
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
      alert('School info saved successfully!');
    } catch (err) {
      alert('Unable to save school info. Please try again.');
    } finally {
      setSavingSettings(false);
    }
  };

  const handleAddFeeItem = async () => {
    if (!feeAmount) return;
    const newItem = {
      id: Date.now(),
      type: feeType,
      amount: Number(feeAmount),
      note: feeNote || (feeType === 'add' ? 'Fee added' : 'Fee removed'),
      date: new Date().toLocaleDateString(),
    };
    const updated = [newItem, ...feeItems];
    setFeeItems(updated);
    setFeeAmount('');
    setFeeNote('');
    try {
      const ref = doc(db, 'adminSettings', 'main');
      await updateDoc(ref, { feeItems: updated, updatedAt: serverTimestamp() });
    } catch (err) {
      // keep local list even if save fails
    }
  };

  const handleRemoveFeeItem = async (id) => {
    const updated = feeItems.filter((item) => item.id !== id);
    setFeeItems(updated);
    try {
      const ref = doc(db, 'adminSettings', 'main');
      await updateDoc(ref, { feeItems: updated, updatedAt: serverTimestamp() });
    } catch (err) {
      // keep local list even if save fails
    }
  };

  const handleCalculate = () => {
    const a = Number(calcA);
    const b = Number(calcB);
    if (Number.isNaN(a) || Number.isNaN(b)) {
      setCalcResult('Invalid number');
      return;
    }
    let result = 0;
    if (calcOp === '+') result = a + b;
    if (calcOp === '-') result = a - b;
    if (calcOp === '*') result = a * b;
    if (calcOp === '/') result = b === 0 ? 'Infinity' : a / b;
    setCalcResult(String(result));
  };

  const renderDashboard = () => {
    const totalStudents = students.length;
    const totalTeachers = teachers.length;
    const feesCollected = students.reduce((sum, s) => sum + s.feesPaid, 0);
    const feesPending = students.reduce((sum, s) => sum + ((s.monthlyFee || 0) - s.feesPaid), 0);

    return (
      <div>
        <h2 style={styles.pageTitle}>Principal Dashboard</h2>
        <div style={styles.cardGrid}>
          <HeaderCard title="Total Students" value={totalStudents} icon="??" color="#28a745" />
          <HeaderCard title="Total Teachers" value={totalTeachers} icon="?????" color="#17a2b8" />
          <HeaderCard title="Fees Collected" value={'?' + feesCollected} icon="??" color="#ffc107" />
          <HeaderCard title="Pending Fees" value={'?' + feesPending} icon="?" color="#dc3545" />
        </div>
        <Card title="School Overview">
          <p style={styles.infoText}>School Name: {settingsForm.schoolName}</p>
          <p style={styles.infoText}>Principal: Parmod Pandey</p>
          <p style={styles.infoText}>Director: Premchandra Prasad</p>
          <p style={styles.infoText}>Total Classes: 10</p>
          <p style={styles.infoText}>Academic Year: {settingsForm.academicYear}</p>
        </Card>
      </div>
    );
  };

  const renderStudents = () => {
    const filteredStudents = students.filter((student) => {
      const matchName = student.name.toLowerCase().includes(studentSearch.toLowerCase());
      const matchClass = student.class.toLowerCase().includes(studentClassSearch.toLowerCase());
      const matchRoll = student.rollNo.toLowerCase().includes(studentRollSearch.toLowerCase());
      return matchName && matchClass && matchRoll;
    });

    return (
      <div>
        <h2 style={styles.pageTitle}>Student Management</h2>
        <div style={styles.subTabRow}>
          <button
            style={studentSubTab === 'list' ? styles.subTabBtnActive : styles.subTabBtn}
            onClick={() => setStudentSubTab('list')}
          >
            Student List
          </button>
          <button
            style={studentSubTab === 'fees' ? styles.subTabBtnActive : styles.subTabBtn}
            onClick={() => setStudentSubTab('fees')}
          >
            Monthly Fees
          </button>
        </div>

        {studentSubTab === 'list' && (
          <>
            <Card title="Add New Student">
              <div style={styles.formGrid}>
                <input
                  type="text"
                  placeholder="Student Name"
                  style={styles.input}
                  value={newStudent.name}
                  onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="Class"
                  style={styles.input}
                  value={newStudent.class}
                  onChange={(e) => setNewStudent({ ...newStudent, class: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="Contact"
                  style={styles.input}
                  value={newStudent.contact}
                  onChange={(e) => setNewStudent({ ...newStudent, contact: e.target.value })}
                />
                  <input
                    type="number"
                    placeholder="Monthly Fees"
                    style={styles.input}
                    value={newStudent.monthlyFee}
                    onChange={(e) => setNewStudent({ ...newStudent, monthlyFee: e.target.value })}
                  />
              </div>
              <button style={styles.submitBtn} onClick={handleAddStudent}>
                Add Student
              </button>
            </Card>
            <Card title="All Students">
              <table style={styles.table}>
                <thead>
                  <tr style={styles.headerRow}>
                    <th style={styles.headerCell}>Roll No</th>
                    <th style={styles.headerCell}>Name</th>
                    <th style={styles.headerCell}>Class</th>
                    <th style={styles.headerCell}>Contact</th>
                    <th style={styles.headerCell}>Fees Paid</th>
                    <th style={styles.headerCell}>Monthly Fee</th>
                    <th style={styles.headerCell}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student) => (
                    <tr key={student.id} style={styles.dataRow}>
                      <td style={styles.dataCell}>{student.rollNo}</td>
                      <td style={styles.dataCell}>{student.name}</td>
                      <td style={styles.dataCell}>{student.class}</td>
                      <td style={styles.dataCell}>{student.contact}</td>
                      <td style={styles.dataCell}>?{student.feesPaid}</td>
                      <td style={styles.dataCell}>?{student.monthlyFee}</td>
                      <td style={styles.dataCell}>
                        <button style={styles.deleteBtn} onClick={() => handleDeleteStudent(student.id)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </>
        )}

        {studentSubTab === 'fees' && (() => {
          const filteredFeeRecords = feeRecords.filter((record) => {
            const matchMonth = feeFilterMonth ? String(record.month || '').toLowerCase().includes(feeFilterMonth.toLowerCase()) : true;
            const matchClass = feeFilterClass ? String(record.className || '').toLowerCase().includes(feeFilterClass.toLowerCase()) : true;
            const matchStatus = feeFilterStatus ? String(record.status || '').toLowerCase() === feeFilterStatus.toLowerCase() : true;
            return matchMonth && matchClass && matchStatus;
          });

          return (
          <>
            <Card title="Search Student">
              <div style={styles.formGrid}>
                <input
                  type="text"
                  placeholder="Search by Name"
                  style={styles.input}
                  value={studentSearch}
                  onChange={(e) => setStudentSearch(e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Search by Class"
                  style={styles.input}
                  value={studentClassSearch}
                  onChange={(e) => setStudentClassSearch(e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Search by Roll No"
                  style={styles.input}
                  value={studentRollSearch}
                  onChange={(e) => setStudentRollSearch(e.target.value)}
                />
              </div>
            </Card>
            <Card title="Monthly Fees Management">
              <div style={styles.formGrid}>
                <select
                  style={styles.input}
                  value={feeStudentId}
                  onChange={(e) => setFeeStudentId(e.target.value)}
                >
                  <option value="">Select Student</option>
                  {filteredStudents.map((student) => (
                    <option key={student.id} value={student.id}>
                      {student.name} - {student.class} ({student.rollNo})
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  placeholder="Month (e.g. Feb 2026)"
                  style={styles.input}
                  value={feeMonth}
                  onChange={(e) => setFeeMonth(e.target.value)}
                />
                <input
                  type="number"
                  placeholder="Amount"
                  style={styles.input}
                  value={feeAmountValue}
                  onChange={(e) => setFeeAmountValue(e.target.value)}
                />
                <select
                  style={styles.input}
                  value={feeStatus}
                  onChange={(e) => setFeeStatus(e.target.value)}
                >
                  <option value="paid">Paid</option>
                  <option value="pending">Pending</option>
                </select>
              </div>
              <button style={styles.submitBtn} onClick={handleAddFeeRecord}>
                Save Monthly Fee
              </button>
            </Card>
            <Card title="Monthly Fees Filters">
              <div style={styles.formGrid}>
                <input
                  type="text"
                  placeholder="Filter by Month"
                  style={styles.input}
                  value={feeFilterMonth}
                  onChange={(e) => setFeeFilterMonth(e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Filter by Class"
                  style={styles.input}
                  value={feeFilterClass}
                  onChange={(e) => setFeeFilterClass(e.target.value)}
                />
                <select
                  style={styles.input}
                  value={feeFilterStatus}
                  onChange={(e) => setFeeFilterStatus(e.target.value)}
                >
                  <option value="">All Status</option>
                  <option value="paid">Paid</option>
                  <option value="pending">Pending</option>
                </select>
              </div>
              <div style={styles.actionRow}>
                <button style={styles.secondaryBtn} onClick={() => handleExportFeesCsv(filteredFeeRecords)}>
                  Export CSV
                </button>
                <button style={styles.secondaryBtn} onClick={handlePrintRecords}>
                  Print PDF
                </button>
              </div>
            </Card>
            {editingFeeId && (
              <Card title="Edit Fee Record">
                <div style={styles.formGrid}>
                  <input
                    type="text"
                    placeholder="Month"
                    style={styles.input}
                    value={editingFeeMonth}
                    onChange={(e) => setEditingFeeMonth(e.target.value)}
                  />
                  <input
                    type="number"
                    placeholder="Amount"
                    style={styles.input}
                    value={editingFeeAmount}
                    onChange={(e) => setEditingFeeAmount(e.target.value)}
                  />
                  <select
                    style={styles.input}
                    value={editingFeeStatus}
                    onChange={(e) => setEditingFeeStatus(e.target.value)}
                  >
                    <option value="paid">Paid</option>
                    <option value="pending">Pending</option>
                  </select>
                </div>
                <div style={styles.actionRow}>
                  <button style={styles.submitBtn} onClick={handleUpdateFeeRecord}>
                    Update Fee
                  </button>
                  <button style={styles.secondaryBtn} onClick={() => setEditingFeeId('')}>
                    Cancel
                  </button>
                </div>
              </Card>
            )}
            <Card title="Monthly Fees Records">
              <table style={styles.table}>
                <thead>
                  <tr style={styles.headerRow}>
                    <th style={styles.headerCell}>Roll No</th>
                    <th style={styles.headerCell}>Student</th>
                    <th style={styles.headerCell}>Class</th>
                    <th style={styles.headerCell}>Month</th>
                    <th style={styles.headerCell}>Amount</th>
                    <th style={styles.headerCell}>Status</th>
                    <th style={styles.headerCell}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredFeeRecords.map((record) => (
                    <tr key={record.id} style={styles.dataRow}>
                      <td style={styles.dataCell}>{record.rollNo}</td>
                      <td style={styles.dataCell}>{record.studentName}</td>
                      <td style={styles.dataCell}>{record.className}</td>
                      <td style={styles.dataCell}>{record.month}</td>
                      <td style={styles.dataCell}>?{record.amount}</td>
                      <td style={styles.dataCell}>{record.status}</td>
                      <td style={styles.dataCell}>
                        <button style={styles.smallBtn} onClick={() => handleEditFeeRecord(record)}>
                          Edit
                        </button>
                        <button style={styles.deleteBtn} onClick={() => handleDeleteFeeRecord(record.id)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </>
        );
        })()}
      </div>
    );
  };

  const renderTeachers = () => (
    <div>
      <h2 style={styles.pageTitle}>Teacher Management</h2>
      <div style={styles.subTabRow}>
        <button
          style={teacherSubTab === 'list' ? styles.subTabBtnActive : styles.subTabBtn}
          onClick={() => setTeacherSubTab('list')}
        >
          Teacher List
        </button>
        <button
          style={teacherSubTab === 'salary' ? styles.subTabBtnActive : styles.subTabBtn}
          onClick={() => setTeacherSubTab('salary')}
        >
          Salary Management
        </button>
        <button
          style={teacherSubTab === 'assignments' ? styles.subTabBtnActive : styles.subTabBtn}
          onClick={() => setTeacherSubTab('assignments')}
        >
          Class Assignments
        </button>
      </div>

      {teacherSubTab === 'list' && (
        <>
          <Card title="Add New Teacher">
            <div style={styles.formGrid}>
              <input
                type="text"
                placeholder="Teacher Name"
                style={styles.input}
                value={newTeacher.name}
                onChange={(e) => setNewTeacher({ ...newTeacher, name: e.target.value })}
              />
              <input
                type="text"
                placeholder="Subject"
                style={styles.input}
                value={newTeacher.subject}
                onChange={(e) => setNewTeacher({ ...newTeacher, subject: e.target.value })}
              />
              <input
                type="text"
                placeholder="Contact"
                style={styles.input}
                value={newTeacher.contact}
                onChange={(e) => setNewTeacher({ ...newTeacher, contact: e.target.value })}
              />
              <input
                type="email"
                placeholder="Teacher Email"
                style={styles.input}
                value={newTeacher.email}
                onChange={(e) => setNewTeacher({ ...newTeacher, email: e.target.value })}
              />
              <div style={styles.inlineField}>
                <input
                  type="text"
                  placeholder="Teacher Code (auto-generate)"
                  style={styles.input}
                  value={newTeacher.code}
                  onChange={(e) => setNewTeacher({ ...newTeacher, code: e.target.value })}
                />
                <button
                  type="button"
                  style={styles.secondaryBtn}
                  onClick={() => setNewTeacher({ ...newTeacher, code: generateTeacherCode() })}
                >
                  Generate Code
                </button>
              </div>
            </div>
            <button style={styles.submitBtn} onClick={handleAddTeacher}>
              Add Teacher
            </button>
          </Card>
          <Card title="All Teachers">
            <table style={styles.table}>
              <thead>
                <tr style={styles.headerRow}>
                  <th style={styles.headerCell}>Emp ID</th>
                  <th style={styles.headerCell}>Name</th>
                  <th style={styles.headerCell}>Subject</th>
                  <th style={styles.headerCell}>Contact</th>
                  <th style={styles.headerCell}>Email</th>
                  <th style={styles.headerCell}>Code</th>
                  <th style={styles.headerCell}>Status</th>
                  <th style={styles.headerCell}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {teachers.map((teacher) => (
                  <tr key={teacher.id} style={styles.dataRow}>
                    <td style={styles.dataCell}>{teacher.empId}</td>
                    <td style={styles.dataCell}>{teacher.name}</td>
                    <td style={styles.dataCell}>{teacher.subject}</td>
                    <td style={styles.dataCell}>{teacher.contact}</td>
                    <td style={styles.dataCell}>{teacher.email}</td>
                    <td style={styles.dataCell}>{teacher.code}</td>
                    <td style={styles.dataCell}>{teacher.status}</td>
                    <td style={styles.dataCell}>
                      <button style={styles.deleteBtn} onClick={() => handleDeleteTeacher(teacher.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </>
      )}

      {teacherSubTab === 'salary' && (() => {
        const filteredSalaryRecords = salaryRecords.filter((record) => {
          const matchMonth = salaryFilterMonth ? String(record.month || '').toLowerCase().includes(salaryFilterMonth.toLowerCase()) : true;
          const matchStatus = salaryFilterStatus ? String(record.status || '').toLowerCase() === salaryFilterStatus.toLowerCase() : true;
          const matchTeacher = salaryFilterTeacher ? String(record.teacherName || '').toLowerCase().includes(salaryFilterTeacher.toLowerCase()) : true;
          return matchMonth && matchStatus && matchTeacher;
        });

        return (
        <>
          <Card title="Teacher Salary Entry">
            <div style={styles.formGrid}>
              <select
                style={styles.input}
                value={salaryTeacherId}
                onChange={(e) => setSalaryTeacherId(e.target.value)}
              >
                <option value="">Select Teacher</option>
                {teachers.map((teacher) => (
                  <option key={teacher.id} value={teacher.id}>
                    {teacher.name} - {teacher.subject}
                  </option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Month (e.g. Feb 2026)"
                style={styles.input}
                value={salaryMonth}
                onChange={(e) => setSalaryMonth(e.target.value)}
              />
              <input
                type="number"
                placeholder="Salary Amount"
                style={styles.input}
                value={salaryAmount}
                onChange={(e) => setSalaryAmount(e.target.value)}
              />
              <select
                style={styles.input}
                value={salaryStatus}
                onChange={(e) => setSalaryStatus(e.target.value)}
              >
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
              </select>
              <input
                type="text"
                placeholder="Note (optional)"
                style={styles.input}
                value={salaryNote}
                onChange={(e) => setSalaryNote(e.target.value)}
              />
            </div>
            <button style={styles.submitBtn} onClick={handleAddSalaryRecord}>
              Save Salary
            </button>
          </Card>
          <Card title="Salary Filters">
            <div style={styles.formGrid}>
              <input
                type="text"
                placeholder="Filter by Month"
                style={styles.input}
                value={salaryFilterMonth}
                onChange={(e) => setSalaryFilterMonth(e.target.value)}
              />
              <input
                type="text"
                placeholder="Filter by Teacher"
                style={styles.input}
                value={salaryFilterTeacher}
                onChange={(e) => setSalaryFilterTeacher(e.target.value)}
              />
              <select
                style={styles.input}
                value={salaryFilterStatus}
                onChange={(e) => setSalaryFilterStatus(e.target.value)}
              >
                <option value="">All Status</option>
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
              </select>
            </div>
            <div style={styles.actionRow}>
              <button style={styles.secondaryBtn} onClick={() => handleExportSalaryCsv(filteredSalaryRecords)}>
                Export CSV
              </button>
              <button style={styles.secondaryBtn} onClick={handlePrintRecords}>
                Print PDF
              </button>
            </div>
          </Card>
          {editingSalaryId && (
            <Card title="Edit Salary Record">
              <div style={styles.formGrid}>
                <input
                  type="text"
                  placeholder="Month"
                  style={styles.input}
                  value={editingSalaryMonth}
                  onChange={(e) => setEditingSalaryMonth(e.target.value)}
                />
                <input
                  type="number"
                  placeholder="Amount"
                  style={styles.input}
                  value={editingSalaryAmount}
                  onChange={(e) => setEditingSalaryAmount(e.target.value)}
                />
                <select
                  style={styles.input}
                  value={editingSalaryStatus}
                  onChange={(e) => setEditingSalaryStatus(e.target.value)}
                >
                  <option value="paid">Paid</option>
                  <option value="pending">Pending</option>
                </select>
                <input
                  type="text"
                  placeholder="Note"
                  style={styles.input}
                  value={editingSalaryNote}
                  onChange={(e) => setEditingSalaryNote(e.target.value)}
                />
              </div>
              <div style={styles.actionRow}>
                <button style={styles.submitBtn} onClick={handleUpdateSalaryRecord}>
                  Update Salary
                </button>
                <button style={styles.secondaryBtn} onClick={() => setEditingSalaryId('')}>
                  Cancel
                </button>
              </div>
            </Card>
          )}
          <Card title="Salary Records">
            <table style={styles.table}>
              <thead>
                <tr style={styles.headerRow}>
                  <th style={styles.headerCell}>Emp ID</th>
                  <th style={styles.headerCell}>Teacher</th>
                  <th style={styles.headerCell}>Month</th>
                  <th style={styles.headerCell}>Amount</th>
                  <th style={styles.headerCell}>Status</th>
                  <th style={styles.headerCell}>Note</th>
                  <th style={styles.headerCell}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredSalaryRecords.map((record) => (
                  <tr key={record.id} style={styles.dataRow}>
                    <td style={styles.dataCell}>{record.empId}</td>
                    <td style={styles.dataCell}>{record.teacherName}</td>
                    <td style={styles.dataCell}>{record.month}</td>
                    <td style={styles.dataCell}>?{record.amount}</td>
                    <td style={styles.dataCell}>{record.status}</td>
                    <td style={styles.dataCell}>{record.note}</td>
                    <td style={styles.dataCell}>
                      <button style={styles.smallBtn} onClick={() => handleEditSalaryRecord(record)}>
                        Edit
                      </button>
                      <button style={styles.deleteBtn} onClick={() => handleDeleteSalaryRecord(record.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </>
        );
      })()}

      {teacherSubTab === 'assignments' && (
        <>
          <Card title="Assign Teacher to Class">
            <div style={styles.formGrid}>
              <select
                style={styles.input}
                value={assignmentTeacherId}
                onChange={(e) => setAssignmentTeacherId(e.target.value)}
              >
                <option value="">Select Teacher</option>
                {teachers.map((teacher) => (
                  <option key={teacher.id} value={teacher.id}>
                    {teacher.name} - {teacher.subject}
                  </option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Class (e.g. 10-A)"
                style={styles.input}
                value={assignmentClass}
                onChange={(e) => setAssignmentClass(e.target.value)}
              />
              <input
                type="text"
                placeholder="Subject (e.g. Mathematics)"
                style={styles.input}
                value={assignmentSubject}
                onChange={(e) => setAssignmentSubject(e.target.value)}
              />
              <label style={styles.checkboxRow}>
                <input
                  type="checkbox"
                  checked={assignmentIsAdmin}
                  onChange={(e) => setAssignmentIsAdmin(e.target.checked)}
                />
                Make Class Admin
              </label>
            </div>
            <button style={styles.submitBtn} onClick={handleAddAssignment}>
              Save Assignment
            </button>
          </Card>
          <Card title="Class Assignments">
            <table style={styles.table}>
              <thead>
                <tr style={styles.headerRow}>
                  <th style={styles.headerCell}>Emp ID</th>
                  <th style={styles.headerCell}>Teacher</th>
                  <th style={styles.headerCell}>Class</th>
                  <th style={styles.headerCell}>Subject</th>
                  <th style={styles.headerCell}>Admin</th>
                  <th style={styles.headerCell}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {teacherAssignments.map((record) => (
                  <tr key={record.id} style={styles.dataRow}>
                    <td style={styles.dataCell}>{record.empId}</td>
                    <td style={styles.dataCell}>{record.teacherName}</td>
                    <td style={styles.dataCell}>{record.className}</td>
                    <td style={styles.dataCell}>{record.subject}</td>
                    <td style={styles.dataCell}>{record.isClassAdmin ? 'Yes' : 'No'}</td>
                    <td style={styles.dataCell}>
                      <button style={styles.deleteBtn} onClick={() => handleDeleteAssignment(record.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </>
      )}
    </div>
  );

  const renderFees = () => {
    const feesCollected = students.reduce((sum, s) => sum + s.feesPaid, 0);
    const feesPending = students.reduce((sum, s) => sum + ((s.monthlyFee || 0) - s.feesPaid), 0);
    return (
      <div>
        <h2 style={styles.pageTitle}>Fee Management</h2>
        <div style={styles.cardGrid}>
          <HeaderCard title="Total Collected" value={'?' + feesCollected} icon="?" color="#28a745" />
          <HeaderCard title="Total Pending" value={'?' + feesPending} icon="?" color="#dc3545" />
        </div>
        <Card title="Student Fee Details">
          <table style={styles.table}>
            <thead>
              <tr style={styles.headerRow}>
                <th style={styles.headerCell}>Roll No</th>
                <th style={styles.headerCell}>Name</th>
                <th style={styles.headerCell}>Class</th>
                <th style={styles.headerCell}>Paid</th>
                <th style={styles.headerCell}>Monthly</th>
                <th style={styles.headerCell}>Remaining</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id} style={styles.dataRow}>
                  <td style={styles.dataCell}>{student.rollNo}</td>
                  <td style={styles.dataCell}>{student.name}</td>
                  <td style={styles.dataCell}>{student.class}</td>
                  <td style={styles.dataCell}>?{student.feesPaid}</td>
                  <td style={styles.dataCell}>?{student.monthlyFee}</td>
                  <td style={styles.dataCell}>?{(student.monthlyFee || 0) - student.feesPaid}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    );
  };

  const renderAttendance = () => (
    <div>
      <h2 style={styles.pageTitle}>Attendance Monitor</h2>
      <Card title="Class-wise Attendance Summary">
        <Table
          columns={['Class', 'Total Students', 'Present', 'Absent', 'Percentage']}
          data={[
            ['10-A', '25', '23', '2', '92%'],
            ['10-B', '28', '26', '2', '93%'],
            ['9-A', '30', '27', '3', '90%'],
            ['9-B', '27', '25', '2', '93%'],
          ]}
        />
      </Card>
    </div>
  );

  const renderReports = () => (
    <div>
      <h2 style={styles.pageTitle}>Reports</h2>
      <Card title="Academic Reports">
        <p style={styles.infoText}>Total Students: {students.length}</p>
        <p style={styles.infoText}>Total Teachers: {teachers.length}</p>
        <p style={styles.infoText}>Average Attendance: 92%</p>
        <p style={styles.infoText}>Fee Collection Rate: 85%</p>
      </Card>
      <Card title="Monthly Performance">
        <Table
          columns={['Month', 'Attendance %', 'Fee Collection', 'New Admissions']}
          data={[
            ['January 2026', '91%', '?450,000', '5'],
            ['December 2025', '93%', '?480,000', '3'],
            ['November 2025', '90%', '?465,000', '4'],
          ]}
        />
      </Card>
    </div>
  );

  const renderNotices = () => (
    <div>
      <h2 style={styles.pageTitle}>Notice Board</h2>
      <NoticeManager
        notices={notices}
        onAdd={(notice) => setNotices([...notices, notice])}
        onDelete={(id) => setNotices(notices.filter((n) => n.id !== id))}
      />
    </div>
  );

  const renderSettings = () => (
    <div>
      <h2 style={styles.pageTitle}>Settings</h2>
      <Card title="Edit School Information">
        <div style={styles.formGrid}>
          <input
            type="text"
            placeholder="School Name"
            style={styles.input}
            value={settingsForm.schoolName}
            onChange={(e) => setSettingsForm({ ...settingsForm, schoolName: e.target.value })}
          />
          <input
            type="text"
            placeholder="Academic Year"
            style={styles.input}
            value={settingsForm.academicYear}
            onChange={(e) => setSettingsForm({ ...settingsForm, academicYear: e.target.value })}
          />
          <input
            type="text"
            placeholder="Working Days"
            style={styles.input}
            value={settingsForm.workingDays}
            onChange={(e) => setSettingsForm({ ...settingsForm, workingDays: e.target.value })}
          />
          <input
            type="text"
            placeholder="School Timings"
            style={styles.input}
            value={settingsForm.timings}
            onChange={(e) => setSettingsForm({ ...settingsForm, timings: e.target.value })}
          />
        </div>
        <button style={styles.submitBtn} onClick={handleSaveSchoolInfo} disabled={savingSettings}>
          {savingSettings ? 'Saving...' : 'Save School Info'}
        </button>
      </Card>
      <Card title="Fees Add / Remove">
        <div style={styles.formGrid}>
          <select
            style={styles.input}
            value={feeType}
            onChange={(e) => setFeeType(e.target.value)}
          >
            <option value="add">Add Fee</option>
            <option value="remove">Remove Fee</option>
          </select>
          <input
            type="number"
            placeholder="Amount"
            style={styles.input}
            value={feeAmount}
            onChange={(e) => setFeeAmount(e.target.value)}
          />
          <input
            type="text"
            placeholder="Note (optional)"
            style={styles.input}
            value={feeNote}
            onChange={(e) => setFeeNote(e.target.value)}
          />
        </div>
        <button style={styles.submitBtn} onClick={handleAddFeeItem}>
          Add Fee Item
        </button>
        <div style={styles.feeList}>
          {feeItems.length === 0 ? (
            <p style={styles.infoText}>No fee adjustments yet.</p>
          ) : (
            feeItems.map((item) => (
              <div key={item.id} style={styles.feeItem}>
                <div style={styles.feeText}>
                  <strong>{item.type === 'add' ? 'Added' : 'Removed'}:</strong> ?{item.amount} —{' '}
                  {item.note} ({item.date})
                </div>
                <button style={styles.deleteBtn} onClick={() => handleRemoveFeeItem(item.id)}>
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </Card>
      <Card title="Mini Calculator">
        <div style={styles.calcRow}>
          <input
            type="number"
            placeholder="Number A"
            style={styles.input}
            value={calcA}
            onChange={(e) => setCalcA(e.target.value)}
          />
          <select
            style={styles.input}
            value={calcOp}
            onChange={(e) => setCalcOp(e.target.value)}
          >
            <option value="+">+</option>
            <option value="-">-</option>
            <option value="*">*</option>
            <option value="/">/</option>
          </select>
          <input
            type="number"
            placeholder="Number B"
            style={styles.input}
            value={calcB}
            onChange={(e) => setCalcB(e.target.value)}
          />
        </div>
        <button style={styles.submitBtn} onClick={handleCalculate}>
          Calculate
        </button>
        {calcResult !== '' && <p style={styles.infoText}>Result: {calcResult}</p>}
      </Card>
      <Card title="School Settings">
        <div style={styles.settingItem}>
          <strong>School Name:</strong> {settingsForm.schoolName}
        </div>
        <div style={styles.settingItem}>
          <strong>Academic Year:</strong> {settingsForm.academicYear}
        </div>
        <div style={styles.settingItem}>
          <strong>Working Days:</strong> {settingsForm.workingDays}
        </div>
        <div style={styles.settingItem}>
          <strong>School Timings:</strong> {settingsForm.timings}
        </div>
      </Card>
      <Card title="Principal Information">
        <div style={styles.settingItem}>
          <strong>Name:</strong> Parmod Pandey
        </div>
        <div style={styles.settingItem}>
          <strong>Email:</strong> {localStorage.getItem('userEmail')}
        </div>
        <div style={styles.settingItem}>
          <strong>Contact:</strong> +91 9876543100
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
      case 'teachers':
        return renderTeachers();
      case 'fees':
        return renderFees();
      case 'attendance':
        return renderAttendance();
      case 'reports':
        return renderReports();
      case 'notices':
        return renderNotices();
      case 'settings':
        return renderSettings();
      default:
        return renderDashboard();
    }
  };

  return (
    <DashboardLayout userRole="admin" activeMenu={activeTab} onMenuSelect={setActiveTab}>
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
          style={activeTab === 'teachers' ? styles.activeTabBtn : styles.tabBtn}
          onClick={() => setActiveTab('teachers')}
        >
          Teachers
        </button>
        <button
          style={activeTab === 'fees' ? styles.activeTabBtn : styles.tabBtn}
          onClick={() => setActiveTab('fees')}
        >
          Fees
        </button>
        <button
          style={activeTab === 'attendance' ? styles.activeTabBtn : styles.tabBtn}
          onClick={() => setActiveTab('attendance')}
        >
          Attendance
        </button>
        <button
          style={activeTab === 'reports' ? styles.activeTabBtn : styles.tabBtn}
          onClick={() => setActiveTab('reports')}
        >
          Reports
        </button>
        <button
          style={activeTab === 'notices' ? styles.activeTabBtn : styles.tabBtn}
          onClick={() => setActiveTab('notices')}
        >
          Notices
        </button>
        <button
          style={activeTab === 'settings' ? styles.activeTabBtn : styles.tabBtn}
          onClick={() => setActiveTab('settings')}
        >
          Settings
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
  secondaryBtn: {
    padding: '10px 20px',
    background: '#f3f6fb',
    color: '#1e3c72',
    border: '1px solid #d7e1f2',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '600',
  },
  smallBtn: {
    padding: '6px 12px',
    background: '#1e3c72',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '12px',
    marginRight: '8px',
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
  actionRow: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap',
    marginTop: '10px',
  },
  deleteBtn: {
    padding: '6px 15px',
    background: '#dc3545',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '12px',
  },
  feeList: {
    marginTop: '15px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  feeItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '12px',
    padding: '10px',
    background: '#f9fafb',
    borderRadius: '6px',
    border: '1px solid #e6ebf2',
  },
  feeText: {
    fontSize: '14px',
    color: '#333',
  },
  calcRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
    gap: '12px',
    marginBottom: '15px',
  },
  settingItem: {
    fontSize: '15px',
    color: '#555',
    padding: '10px',
    background: '#f9fafb',
    borderRadius: '6px',
    marginBottom: '10px',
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
  subTabRow: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px',
    flexWrap: 'wrap',
  },
  subTabBtn: {
    padding: '8px 16px',
    background: '#fff',
    color: '#333',
    border: '1px solid #ddd',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '13px',
    fontWeight: '600',
  },
  subTabBtnActive: {
    padding: '8px 16px',
    background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '13px',
    fontWeight: '600',
  },
  checkboxRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    fontSize: '14px',
    color: '#333',
  },
  inlineField: {
    display: 'flex',
    gap: '10px',
    alignItems: 'center',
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

export default AdminDashboard;


