import { useState, useEffect } from 'react';
import DashboardLayout from '../layout/DashboardLayout';
import HeaderCard from '../components/HeaderCard';
import Card from '../components/Card';
import Table from '../components/Table';
import NoticeCard from '../components/NoticeCard';
import useSchoolInfo from '../hooks/useSchoolInfo';

const StudentDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [studentData, setStudentData] = useState(null);
  const { schoolInfo } = useSchoolInfo();

  useEffect(() => {
    const data = {
      name: 'Rahul Kumar',
      rollNo: '2026001',
      class: 'Class 10-A',
      attendance: 92,
      feesPaid: 45000,
      feesTotal: 50000,
      attendanceData: [
        ['January', 'Present: 22', 'Absent: 3', '88%'],
        ['February', 'Present: 20', 'Absent: 1', '95%'],
        ['March', 'Present: 24', 'Absent: 2', '92%'],
      ],
      resultsData: [
        ['Mathematics', '85', '100', '85%'],
        ['Science', '78', '100', '78%'],
        ['English', '92', '100', '92%'],
        ['Hindi', '88', '100', '88%'],
        ['Social Studies', '80', '100', '80%'],
      ],
      notices: [
        {
          id: 1,
          title: 'Annual Sports Day',
          date: '2026-02-15',
          content: 'Annual Sports Day will be held on February 28, 2026. All students must participate.',
        },
        {
          id: 2,
          title: 'Parent-Teacher Meeting',
          date: '2026-02-10',
          content: 'PTM scheduled for February 20, 2026. Parents are requested to attend.',
        },
      ],
    };
    setStudentData(data);
  }, []);

  if (!studentData) return <div>Loading...</div>;

  const renderDashboard = () => (
    <div>
      <h2 style={styles.pageTitle}>Welcome, {studentData.name}!</h2>
      <div style={styles.cardGrid}>
        <HeaderCard
          title="Attendance"
          value={studentData.attendance + '%'}
          icon="??"
          color="#28a745"
        />
        <HeaderCard
          title="Fees Paid"
          value={'?' + studentData.feesPaid}
          icon="??"
          color="#17a2b8"
        />
        <HeaderCard
          title="Fees Remaining"
          value={'?' + (studentData.feesTotal - studentData.feesPaid)}
          icon="??"
          color="#ffc107"
        />
      </div>
      <Card title="Quick Summary">
        <p>Roll Number: {studentData.rollNo}</p>
        <p>Class: {studentData.class}</p>
        <p>Overall Attendance: {studentData.attendance}%</p>
        <p>Fee Status: ?{studentData.feesPaid} paid out of ?{studentData.feesTotal}</p>
      </Card>
      <Card title="School Information">
        <p style={styles.infoText}>School Name: {schoolInfo.schoolName}</p>
        <p style={styles.infoText}>Academic Year: {schoolInfo.academicYear}</p>
        <p style={styles.infoText}>Working Days: {schoolInfo.workingDays}</p>
        <p style={styles.infoText}>Timings: {schoolInfo.timings}</p>
      </Card>
    </div>
  );

  const renderAttendance = () => (
    <div>
      <h2 style={styles.pageTitle}>Attendance Record</h2>
      <Card title="Monthly Attendance">
        <Table
          columns={['Month', 'Present', 'Absent', 'Percentage']}
          data={studentData.attendanceData}
        />
      </Card>
    </div>
  );

  const renderFees = () => (
    <div>
      <h2 style={styles.pageTitle}>Fee Details</h2>
      <div style={styles.cardGrid}>
        <HeaderCard title="Total Fees" value={'?' + studentData.feesTotal} icon="??" color="#17a2b8" />
        <HeaderCard title="Paid Amount" value={'?' + studentData.feesPaid} icon="?" color="#28a745" />
        <HeaderCard
          title="Remaining"
          value={'?' + (studentData.feesTotal - studentData.feesPaid)}
          icon="?"
          color="#ffc107"
        />
      </div>
      <Card title="Payment Details">
        <p style={styles.infoText}>Total Fee Amount: ?{studentData.feesTotal}</p>
        <p style={styles.infoText}>Amount Paid: ?{studentData.feesPaid}</p>
        <p style={styles.infoText}>Balance Due: ?{studentData.feesTotal - studentData.feesPaid}</p>
        <p style={styles.infoText}>Due Date: March 15, 2026</p>
        <p style={styles.warningText}>
          {studentData.feesTotal - studentData.feesPaid > 0
            ? 'Please clear your pending dues before the due date.'
            : 'All fees paid. Thank you!'}
        </p>
      </Card>
    </div>
  );

  const renderResults = () => {
    const totalMarks = studentData.resultsData.reduce((sum, row) => sum + parseInt(row[1]), 0);
    const maxMarks = studentData.resultsData.length * 100;
    const percentage = ((totalMarks / maxMarks) * 100).toFixed(2);

    return (
      <div>
        <h2 style={styles.pageTitle}>Examination Results</h2>
        <Card title="Overall Performance">
          <p style={styles.infoText}>Total Marks Obtained: {totalMarks}</p>
          <p style={styles.infoText}>Total Maximum Marks: {maxMarks}</p>
          <p style={styles.infoText}>Overall Percentage: {percentage}%</p>
        </Card>
        <Card title="Subject-wise Marks">
          <Table
            columns={['Subject', 'Marks Obtained', 'Maximum Marks', 'Percentage']}
            data={studentData.resultsData}
          />
        </Card>
      </div>
    );
  };

  const renderNotices = () => (
    <div>
      <h2 style={styles.pageTitle}>School Notices</h2>
      <Card title="Latest Announcements">
        {studentData.notices.map((notice) => (
          <NoticeCard
            key={notice.id}
            title={notice.title}
            date={notice.date}
            content={notice.content}
          />
        ))}
      </Card>
    </div>
  );

  const renderProfile = () => (
    <div>
      <h2 style={styles.pageTitle}>Student Profile</h2>
      <Card title="Personal Information">
        <div style={styles.profileGrid}>
          <div style={styles.profileItem}>
            <strong>Name:</strong> {studentData.name}
          </div>
          <div style={styles.profileItem}>
            <strong>Roll Number:</strong> {studentData.rollNo}
          </div>
          <div style={styles.profileItem}>
            <strong>Class:</strong> {studentData.class}
          </div>
          <div style={styles.profileItem}>
            <strong>Email:</strong> {localStorage.getItem('userEmail')}
          </div>
          <div style={styles.profileItem}>
            <strong>Contact:</strong> +91 9876543210
          </div>
          <div style={styles.profileItem}>
            <strong>Address:</strong> Noneya Mahto Tola, East Champaran, Bihar
          </div>
          <div style={styles.profileItem}>
            <strong>Father's Name:</strong> Mr. Rajesh Kumar
          </div>
          <div style={styles.profileItem}>
            <strong>Mother's Name:</strong> Mrs. Sita Devi
          </div>
        </div>
      </Card>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return renderDashboard();
      case 'attendance':
        return renderAttendance();
      case 'fees':
        return renderFees();
      case 'results':
        return renderResults();
      case 'notices':
        return renderNotices();
      case 'profile':
        return renderProfile();
      default:
        return renderDashboard();
    }
  };

  return (
    <DashboardLayout userRole="student" activeMenu={activeTab} onMenuSelect={setActiveTab}>
      <div style={styles.tabButtons}>
        <button
          style={activeTab === 'dashboard' ? styles.activeTabBtn : styles.tabBtn}
          onClick={() => setActiveTab('dashboard')}
        >
          Dashboard
        </button>
        <button
          style={activeTab === 'attendance' ? styles.activeTabBtn : styles.tabBtn}
          onClick={() => setActiveTab('attendance')}
        >
          Attendance
        </button>
        <button
          style={activeTab === 'fees' ? styles.activeTabBtn : styles.tabBtn}
          onClick={() => setActiveTab('fees')}
        >
          Fees
        </button>
        <button
          style={activeTab === 'results' ? styles.activeTabBtn : styles.tabBtn}
          onClick={() => setActiveTab('results')}
        >
          Results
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
  warningText: {
    fontSize: '14px',
    color: '#dc3545',
    fontWeight: '600',
    marginTop: '15px',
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

export default StudentDashboard;

