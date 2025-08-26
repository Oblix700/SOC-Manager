'use server';

export interface CheckResult {
  success: boolean;
  message: string;
}

const checkFirebaseConfig = async (): Promise<CheckResult> => {
  const requiredVars = [
    'NEXT_PUBLIC_FIREBASE_API_KEY',
    'NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN',
    'NEXT_PUBLIC_FIREBASE_PROJECT_ID',
  ];
  const missingVars = requiredVars.filter(v => !process.env[v]);

  if (missingVars.length > 0) {
    return {
      success: false,
      message: `The following required environment variables are missing in your .env file: ${missingVars.join(', ')}. Please ensure they are set correctly.`,
    };
  }
  return {
    success: true,
    message: `Firebase config variables found for project: ${process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID}`,
  };
};

const checkFunctions: Record<string, () => Promise<CheckResult>> = {
  firebaseConfig: checkFirebaseConfig,
};

export type CheckId = keyof typeof checkFunctions;

export async function performSystemCheck(checkId: CheckId): Promise<CheckResult> {
    const checkToRun = checkFunctions[checkId];
    if (checkToRun) {
        return await checkToRun();
    }
    return {
        success: false,
        message: `Unknown check ID: ${checkId}`
    };
}
