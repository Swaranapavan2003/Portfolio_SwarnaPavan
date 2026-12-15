import { useEffect, useState } from 'react';
import { RESUME_FILENAME, RESUME_PATH } from '../data/portfolioData';

export function useResumeAsset() {
  const [hasPdfFile, setHasPdfFile] = useState<boolean>(true);
  const [checked, setChecked] = useState<boolean>(false);

  useEffect(() => {
    let active = true;

    async function checkResumePdf() {
      try {
        const res = await fetch(RESUME_PATH, { method: 'HEAD' });
        const contentType = res.headers.get('content-type') || '';
        if (active) {
          setHasPdfFile(res.ok && contentType.toLowerCase().includes('pdf'));
        }
      } catch {
        if (active) setHasPdfFile(false);
      } finally {
        if (active) setChecked(true);
      }
    }

    checkResumePdf();
    return () => {
      active = false;
    };
  }, []);

  return {
    hasPdfFile,
    checked,
    resumePath: RESUME_PATH,
    resumeFilename: RESUME_FILENAME,
  };
}
