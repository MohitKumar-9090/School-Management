import { useEffect, useState } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';

const DEFAULT_SCHOOL_INFO = {
  schoolName: 'SP Anglo Academy',
  academicYear: '2025-2026',
  workingDays: 'Monday - Saturday',
  timings: '8:00 AM - 2:00 PM',
  tagline: 'Excellence in Education',
};

const normalizeSchoolInfo = (data) => {
  const info = data?.schoolInfo || {};
  return {
    schoolName: info.schoolName || DEFAULT_SCHOOL_INFO.schoolName,
    academicYear: info.academicYear || DEFAULT_SCHOOL_INFO.academicYear,
    workingDays: info.workingDays || DEFAULT_SCHOOL_INFO.workingDays,
    timings: info.timings || DEFAULT_SCHOOL_INFO.timings,
    tagline: info.tagline || DEFAULT_SCHOOL_INFO.tagline,
  };
};

const useSchoolInfo = () => {
  const [schoolInfo, setSchoolInfo] = useState(DEFAULT_SCHOOL_INFO);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const ref = doc(db, 'adminSettings', 'main');
    const unsubscribe = onSnapshot(
      ref,
      (snap) => {
        if (snap.exists()) {
          setSchoolInfo(normalizeSchoolInfo(snap.data()));
        } else {
          setSchoolInfo(DEFAULT_SCHOOL_INFO);
        }
        setLoading(false);
      },
      () => {
        setSchoolInfo(DEFAULT_SCHOOL_INFO);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  return { schoolInfo, loading };
};

export default useSchoolInfo;
