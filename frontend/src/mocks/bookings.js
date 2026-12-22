export const fixtures = [
  { code: 'DEMO-VALID-01' },
  { code: 'DEMO-LATE-02', status: 'INELIGIBLE' },
  { code: 'DEMO-DONE-03', status: 'ALREADY_COMMITTED' },
  { code: 'DEMO-FP-04', fingerprint: ['MISMATCH', 'MATCH'] },
  { code: 'DEMO-FACE-05', face: ['MISMATCH', 'MATCH'] },
  { code: 'DEMO-PRINT-06', print: ['FAILED', 'SUCCESS'] },
  { code: 'DEMO-TIMEOUT-07', commit: 'UNKNOWN' },
  { code: 'DEMO-CANCEL-08', status: 'CANCELLED' },
  { code: 'DEMO-OFFLINE-09', status: 'UNAVAILABLE' },
  { code: 'DEMO-UNKNOWN-10', status: 'UNCERTAIN' },
  { code: 'DEMO-FP-11', fingerprint: ['MISMATCH', 'MISMATCH', 'MISMATCH'] },
  { code: 'DEMO-FACE-12', face: ['MISMATCH', 'MISMATCH', 'MISMATCH'] },
  { code: 'DEMO-FP-13', fingerprint: ['DEVICE_ERROR'] },
  { code: 'DEMO-FACE-14', face: ['UNAVAILABLE'] },
  { code: 'DEMO-CHANGED-15', recheck: 'INELIGIBLE' },
  { code: 'DEMO-UNCERTAIN-16', recheck: 'UNCERTAIN' },
  { code: 'DEMO-PRINT-17', print: ['FAILED', 'FAILED'] },
  { code: 'DEMO-ISSUE-18', issue: 'ISSUE_FAILED' },
  { code: 'DEMO-PRINT-19', print: ['UNKNOWN'], printCheck: 'UNKNOWN' },
  { code: 'DEMO-PRINT-20', print: ['UNKNOWN', 'SUCCESS'], printCheck: 'FAILED' },
  { code: 'DEMO-PRINT-21', print: ['UNKNOWN'], printCheck: 'SUCCESS' },
]

export const visit = {
  name: 'Ayu Larasati Contoh', queue: 'A-042', clinic: 'Poli Mata',
  doctor: 'dr. Bima Pratama Contoh', date: '21 Desember 2026', time: '10.00–11.00 WIB',
}
