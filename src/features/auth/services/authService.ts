export type RequestOtpResponse = {
    success: boolean;
    message: string;
}

export type VerifyOtpReponse = {
    success: boolean;
    accessToken: string;
    refreshToken: string;
    user:{
        id:string;
        phone: string;
        name:string
    };
};

const MOCK_OTP = '123456'

const delay = (ms: number) => new Promise<void>(resolve => setTimeout(resolve,ms))

export const requestOtpApi = async (phone: string): Promise<RequestOtpResponse> => {
    await delay(800)

    if(!/^\d(10)$/.test(phone)){
        throw new Error('Please enter a valid 10-digit mobile number. ')
    }

    return {
        success:true,
        message:'OTP sent successfully. Use 123456 for testing.',
    };
}

export const verifyOtpApi = async (
    phone:string,
    otp: string,
): Promise<VerifyOtpReponse> => {
    await delay(800);

  if (!/^\d{10}$/.test(phone)) {
    throw new Error('Invalid mobile number.');
  }

  if (otp !== MOCK_OTP) {
    throw new Error('Invalid OTP. Please try again.');
  }

  return {
    success: true,
    accessToken: 'mock-access-token',
    refreshToken:'mock-refresh-token',
    user:{
        id: `user-${phone}`,
        phone,
        name:'Your Name'
    },   
  };
};