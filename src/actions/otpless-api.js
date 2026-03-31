const clientId = 'USOK8R3L3LJTDK64D65ZK53VN58E14QN';
const clientSecret = 'kn0d95iguvseimklo6iapzjb3uk08tvi';

export async function onLogin(phoneNo) {
  try {
    const options = {
      method: 'POST',
      headers: {
        clientId,
        clientSecret,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        channels: ['WHATSAPP', 'SMS'],
        phoneNumber: `+91${phoneNo}`,
        expiry: 60,
        otpLength: 6,
      }),
    };

    const response = await fetch(
      'https://auth.otpless.app/auth/v1/initiate/otp',
      options,
    );

    const data = await response.json();

    if (response.status === 200) {
      return {...data, status: response.status, error: false};
    } else {
      return {
        ...data,
        error: true,
        status: response.status,
      };
    }
  } catch (error) {
    console.log(error);
    return error.response;
  }
}

export async function onVerifyOtp(requestId, otp) {
  try {
    const options = {
      method: 'POST',
      headers: {
        clientId,
        clientSecret,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        requestId: requestId,
        otp: otp,
      }),
    };

    const response = await fetch(
      'https://auth.otpless.app/auth/v1/verify/otp',
      options,
    );

    const data = await response.json();

    if (response.status === 200) {
      return {...data, status: response.status, error: false};
    } else {
      return {
        ...data,
        error: true,
        status: response.status,
      };
    }
  } catch (error) {
    console.log(error);
    return error.response;
  }
}
